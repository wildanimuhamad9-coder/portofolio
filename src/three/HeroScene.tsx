import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { MeshReflectorMaterial, useTexture } from '@react-three/drei'
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing'
import { Suspense, useMemo, useRef } from 'react'
import * as THREE from 'three'
import Workspace from './Workspace'
import { GlbModel, useModelAvailable } from './Models'
import { models } from '../data/data'
import { intro } from '../utils/intro'

const COOL = '#dfe5ec' // putih kebiruan tipis
const WARM = '#f2e8de' // putih hangat
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const ease = (x: number) => 1 - Math.pow(1 - x, 3)
const since = () => (performance.now() - intro.start) / 1000

// big monitor (see Workspace): position and facing direction
const MON = new THREE.Vector3(-0.68, 1.245, 0.78)
const MON_N = new THREE.Vector3(Math.sin(0.55), 0, Math.cos(0.55))

/** Camera: swoops in after the loader, drifts with the mouse, and dives into the monitor on scroll. */
function Rig() {
  const { camera, size } = useThree()
  const pos = useRef(new THREE.Vector3())
  const look = useRef(new THREE.Vector3(0, 1.1, 0.4))
  useFrame((s, dt) => {
    const mobile = size.width < 700
    const e = ease(clamp01(since() / 2.8))
    const p = ease(clamp01(window.scrollY / (window.innerHeight * 0.9)))
    const wide = new THREE.Vector3(0.9 + s.pointer.x * 0.35, 1.75 + s.pointer.y * 0.15, mobile ? 6.2 : 4.4)
    const start = new THREE.Vector3(0.2, 3.6, 9)
    const close = MON.clone().addScaledVector(MON_N, 0.62)
    const a = new THREE.Vector3().lerpVectors(start, wide, e).lerp(close, p)
    const lookWide = new THREE.Vector3(0, mobile ? 1.35 : 1.12, 0.4)
    const l = lookWide.lerp(MON, p)
    pos.current.lerp(a, 1 - Math.exp(-dt * 5))
    look.current.lerp(l, 1 - Math.exp(-dt * 6))
    camera.position.copy(pos.current)
    camera.lookAt(look.current)
  })
  return null
}

function glow(color: string) {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const g = c.getContext('2d')!
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128)
  grad.addColorStop(0, color)
  grad.addColorStop(1, 'rgba(0,0,0,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 256, 256)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

/** The Pixar picture, standing behind the desk, lit by the room. */
function PixarCard() {
  const tex = useTexture('avatar.png')
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  const ref = useRef<THREE.Group>(null!)
  const H = 1.95
  const W = H * (896 / 1200)
  useFrame((s, dt) => {
    ref.current.rotation.y = THREE.MathUtils.damp(ref.current.rotation.y, s.pointer.x * 0.12, 3, dt)
    ref.current.position.y = 0.35 + Math.sin(s.clock.elapsedTime * 1.6) * 0.006
  })
  return (
    <group ref={ref} position={[0, 0.35, 0.02]}>
      <mesh position={[0, H / 2, 0]} castShadow>
        <planeGeometry args={[W, H]} />
        <meshStandardMaterial
          map={tex} emissiveMap={tex} emissive="#ffffff" emissiveIntensity={0.55}
          roughness={0.85} transparent alphaTest={0.4} side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  )
}

function Subject() {
  const has = useModelAvailable(models.sitting.url)
  if (has === null) return null
  return (
    <>
      {has ? <GlbModel url={models.sitting.url} height={1.9} rotation={models.sitting.rotation} turn={0.2} /> : <PixarCard />}
      <Workspace chair={!!has} />
    </>
  )
}

/** Cahaya lembut abu-putih di belakang meja (tanpa hiasan lain, supaya bersih). */
function Backdrop() {
  const halo = useMemo(() => glow('rgba(255,255,255,0.22)'), [])
  return (
    <mesh position={[0, 1.5, -1.4]}>
      <planeGeometry args={[6, 6]} />
      <meshBasicMaterial map={halo} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </mesh>
  )
}

export default function HeroScene() {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [0.2, 3.6, 9], fov: 34 }}
      gl={{ antialias: true, alpha: false }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.0
      }}
    >
      <color attach="background" args={['#060607']} />
      <fog attach="fog" args={['#060607', 5.5, 12]} />
      <Rig />

      <ambientLight intensity={0.25} />
      <spotLight position={[2.6, 4, 3.4]} angle={0.5} penumbra={0.8} intensity={60} color="#fff1e6" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} />
      <spotLight position={[-3, 2.6, -1.5]} angle={0.7} penumbra={1} intensity={22} color={COOL} />
      <spotLight position={[3, 2.2, -1.5]} angle={0.7} penumbra={1} intensity={16} color={WARM} />

      <Suspense fallback={null}>
        <Subject />
        <Backdrop />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[30, 30]} />
          <MeshReflectorMaterial
            blur={[400, 120]} resolution={1024} mixBlur={1} mixStrength={8} roughness={0.85}
            depthScale={1.1} minDepthThreshold={0.4} maxDepthThreshold={1.3} color="#0c0c0d" metalness={0.6} mirror={0.5}
          />
        </mesh>
      </Suspense>

      <EffectComposer>
        <Bloom mipmapBlur intensity={0.55} luminanceThreshold={0.8} luminanceSmoothing={0.2} />
        <Vignette eskil={false} offset={0.2} darkness={0.75} />
      </EffectComposer>
    </Canvas>
  )
}
