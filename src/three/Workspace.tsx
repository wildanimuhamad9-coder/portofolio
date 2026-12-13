import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

const MINT = '#dfe3e8' // putih lembut
const SKY = '#e4e6ea'

const CODE = [
  ['const ', 'portfolio', ' = ', 'createWorld', '({'],
  ['  author: ', "'M. Zharfan Naufal W'", ','],
  ['  stack: [', "'React'", ', ', "'Three.js'", ', ', "'GSAP'", '],'],
  ['  mood: ', "'focused'", ','],
  ['})'],
  [''],
  ['function ', 'build', '(idea) {'],
  ['  const ', 'scene', ' = ', 'new ', 'Scene', '()'],
  ['  scene.', 'add', '(idea.', 'toMesh', '())'],
  ['  return ', 'ship', '(scene)'],
  ['}'],
  [''],
  ['while ', '(coffee > ', '0', ') {'],
  ['  build', '(', 'nextIdea', '())'],
  ['}'],
]
const COLORS = ['#b9dcff', '#e6eef8', '#8fe3e8', '#fde68a', '#c7d2fe', '#93c5fd']

/** Monitor screen: code that types itself out, line by line. */
function useCodeScreen(w: number, h: number, scale = 1) {
  return useMemo(() => {
    const c = document.createElement('canvas')
    c.width = w
    c.height = h
    const g = c.getContext('2d')!
    const tex = new THREE.CanvasTexture(c)
    tex.colorSpace = THREE.SRGBColorSpace
    const total = CODE.reduce((n, l) => n + l.join('').length + 1, 0)
    let shown = 0
    const draw = (chars: number) => {
      g.fillStyle = '#0b0b0d'
      g.fillRect(0, 0, w, h)
      // window chrome
      g.fillStyle = '#1b1b1f'
      g.fillRect(0, 0, w, 26 * scale)
      ;['#f87171', '#fbbf24', '#4ade80'].forEach((col, i) => {
        g.fillStyle = col
        g.beginPath()
        g.arc((16 + i * 16) * scale, 13 * scale, 4.5 * scale, 0, Math.PI * 2)
        g.fill()
      })
      g.font = `${15 * scale}px "JetBrains Mono", Consolas, monospace`
      let left = chars
      CODE.forEach((line, li) => {
        let x = 34 * scale
        const y = (50 + li * 21) * scale
        g.fillStyle = '#3b4f6e'
        g.fillText(String(li + 1).padStart(2, ' '), 6 * scale, y)
        line.forEach((tok, ti) => {
          if (left <= 0) return
          const part = tok.slice(0, left)
          left -= part.length
          g.fillStyle = COLORS[(li + ti) % COLORS.length]
          g.fillText(part, x, y)
          x += g.measureText(part).width
        })
        left -= 1
        if (left === 0 || (left < 0 && left > -2)) {
          g.fillStyle = MINT
          g.fillRect(x + 2, y - 13 * scale, 8 * scale, 16 * scale)
        }
      })
      tex.needsUpdate = true
    }
    draw(0)
    return {
      tex,
      step: () => {
        shown = shown >= total + 40 ? 0 : shown + 1
        draw(Math.min(shown, total))
      },
    }
  }, [w, h, scale])
}

export default function Workspace({ chair = true }: { chair?: boolean }) {
  const monitor = useCodeScreen(768, 440, 1.25)
  const laptopGlow = useRef<THREE.PointLight>(null!)
  const steam = useRef<THREE.Group>(null!)
  const acc = useRef(0)

  useFrame((s, dt) => {
    acc.current += dt
    if (acc.current > 0.045) {
      acc.current = 0
      monitor.step()
    }
    const t = s.clock.elapsedTime
    laptopGlow.current.intensity = 0.5 + Math.sin(t * 7) * 0.05
    steam.current.children.forEach((m, i) => {
      const p = (t * 0.35 + i / 3) % 1
      m.position.y = p * 0.22
      m.position.x = Math.sin(t * 2 + i) * 0.015
      ;((m as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = Math.sin(p * Math.PI) * 0.35
      m.scale.setScalar(0.6 + p)
    })
  })

  const metal = <meshStandardMaterial color="#3a3a3e" metalness={0.7} roughness={0.3} />

  return (
    <group>
      {/* desk */}
      <RoundedBox args={[2.1, 0.05, 0.8]} radius={0.02} position={[0, 0.74, 0.62]} castShadow receiveShadow>
        <meshStandardMaterial color="#1b1b1d" roughness={0.55} />
      </RoundedBox>
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z], i) => (
        <mesh key={i} position={[x * 0.98, 0.36, 0.62 + z * 0.33]} castShadow>
          <boxGeometry args={[0.04, 0.72, 0.04]} />
          {metal}
        </mesh>
      ))}
      {/* front panel hides the legs under the desk */}
      <RoundedBox args={[2.0, 0.68, 0.03]} radius={0.01} position={[0, 0.38, 0.96]} castShadow receiveShadow>
        <meshStandardMaterial color="#141416" roughness={0.6} />
      </RoundedBox>
      {/* led strip under the desk edge */}
      <mesh position={[0, 0.71, 1.02]}>
        <boxGeometry args={[2.0, 0.008, 0.008]} />
        <meshBasicMaterial color={MINT} toneMapped={false} />
      </mesh>

      {/* laptop, screen facing the character */}
      <group position={[0, 0.765, 0.45]}>
        <RoundedBox args={[0.42, 0.018, 0.28]} radius={0.006} castShadow>
          <meshStandardMaterial color="#b9bcc6" metalness={0.7} roughness={0.3} />
        </RoundedBox>
        <mesh position={[0, 0.0095, -0.02]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.37, 0.15]} />
          <meshStandardMaterial color="#20212a" roughness={0.6} />
        </mesh>
        <group position={[0, 0.009, 0.14]} rotation={[0.3, 0, 0]}>
          <RoundedBox args={[0.42, 0.27, 0.012]} radius={0.006} position={[0, 0.135, 0]} castShadow>
            <meshStandardMaterial color="#b9bcc6" metalness={0.7} roughness={0.3} />
          </RoundedBox>
          {/* screen (faces the character) */}
          <mesh position={[0, 0.135, -0.0065]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[0.39, 0.24]} />
            <meshBasicMaterial map={monitor.tex} toneMapped={false} />
          </mesh>
          {/* glowing logo on the lid */}
          <mesh position={[0, 0.14, 0.0065]}>
            <circleGeometry args={[0.022, 24]} />
            <meshBasicMaterial color={MINT} toneMapped={false} />
          </mesh>
        </group>
        <pointLight ref={laptopGlow} position={[0, 0.15, -0.05]} color="#e8ecf0" intensity={2.2} distance={1.2} />
      </group>

      {/* big monitor on the left, angled to the viewer */}
      <group position={[-0.68, 0.765, 0.78]} rotation={[0, 0.55, 0]}>
        <mesh position={[0, 0.005, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.12, 0.012, 24]} />
          {metal}
        </mesh>
        <mesh position={[0, 0.16, -0.02]} castShadow>
          <boxGeometry args={[0.04, 0.3, 0.025]} />
          {metal}
        </mesh>
        <RoundedBox args={[0.82, 0.5, 0.035]} radius={0.012} position={[0, 0.48, 0]} castShadow>
          <meshStandardMaterial color="#121214" roughness={0.35} metalness={0.5} />
        </RoundedBox>
        <mesh position={[0, 0.48, 0.0185]}>
          <planeGeometry args={[0.78, 0.46]} />
          <meshBasicMaterial map={monitor.tex} toneMapped={false} />
        </mesh>
        <pointLight position={[0.1, 0.5, 0.35]} color={SKY} intensity={1.6} distance={1.6} />
      </group>

      {/* keyboard-less mouse + pad */}
      <mesh position={[0.36, 0.768, 0.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[0.24, 0.2]} />
        <meshStandardMaterial color="#1c1c1f" roughness={0.9} />
      </mesh>
      <mesh position={[0.38, 0.782, 0.5]} scale={[0.75, 0.45, 1.1]} castShadow>
        <sphereGeometry args={[0.04, 20, 14]} />
        <meshStandardMaterial color="#e9e9ef" roughness={0.35} />
      </mesh>

      {/* coffee mug with steam */}
      <group position={[0.62, 0.765, 0.72]}>
        <mesh position={[0, 0.055, 0]} castShadow>
          <cylinderGeometry args={[0.045, 0.04, 0.11, 24]} />
          <meshStandardMaterial color="#7cc4f0" roughness={0.35} />
        </mesh>
        <mesh position={[0.05, 0.06, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.025, 0.008, 8, 16]} />
          <meshStandardMaterial color="#7cc4f0" roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.105, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.04, 20]} />
          <meshStandardMaterial color="#3b2416" roughness={0.3} />
        </mesh>
        <group ref={steam} position={[0, 0.13, 0]}>
          {[0, 1, 2].map((i) => (
            <mesh key={i}>
              <sphereGeometry args={[0.02, 10, 8]} />
              <meshBasicMaterial color="white" transparent opacity={0.2} depthWrite={false} />
            </mesh>
          ))}
        </group>
      </group>

      {/* plant */}
      <group position={[0.88, 0.765, 0.88]}>
        <mesh position={[0, 0.07, 0]} castShadow>
          <cylinderGeometry args={[0.07, 0.055, 0.14, 20]} />
          <meshStandardMaterial color="#e9e3d6" roughness={0.8} />
        </mesh>
        {Array.from({ length: 9 }).map((_, i) => {
          const a = (i / 9) * Math.PI * 2
          return (
            <mesh key={i} position={[Math.cos(a) * 0.04, 0.22 + (i % 3) * 0.04, Math.sin(a) * 0.04]} rotation={[Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6]} castShadow>
              <sphereGeometry args={[0.06, 12, 8]} />
              <meshStandardMaterial color={i % 2 ? '#3f9b6b' : '#2f7f57'} roughness={0.7} />
            </mesh>
          )
        })}
      </group>

      {/* a few books */}
      <group position={[-0.25, 0.765, 0.9]} rotation={[0, 0.25, 0]}>
        {['#8cc8ff', '#cfe3ff', '#8fe3e8'].map((c, i) => (
          <RoundedBox key={c} args={[0.26 - i * 0.02, 0.035, 0.18]} radius={0.004} position={[0, 0.018 + i * 0.036, 0]} rotation={[0, i * 0.12, 0]} castShadow>
            <meshStandardMaterial color={c} roughness={0.7} />
          </RoundedBox>
        ))}
      </group>

      {/* gaming chair */}
      <group position={[0, 0, -0.08]} visible={chair}>
        <RoundedBox args={[0.62, 0.08, 0.55]} radius={0.03} position={[0, 0.44, 0.02]} castShadow receiveShadow>
          <meshStandardMaterial color="#1d1d20" roughness={0.6} />
        </RoundedBox>
        <RoundedBox args={[0.6, 0.85, 0.1]} radius={0.05} position={[0, 0.92, -0.26]} rotation={[-0.12, 0, 0]} castShadow>
          <meshStandardMaterial color="#1d1d20" roughness={0.6} />
        </RoundedBox>
        <RoundedBox args={[0.12, 0.8, 0.105]} radius={0.03} position={[0, 0.92, -0.258]} rotation={[-0.12, 0, 0]}>
          <meshStandardMaterial color="#8cc8ff" roughness={0.5} />
        </RoundedBox>
        <mesh position={[0, 0.22, 0]} castShadow>
          <cylinderGeometry args={[0.03, 0.03, 0.4, 12]} />
          {metal}
        </mesh>
        {Array.from({ length: 5 }).map((_, i) => {
          const a = (i / 5) * Math.PI * 2
          return (
            <mesh key={i} position={[Math.cos(a) * 0.15, 0.04, Math.sin(a) * 0.15]} rotation={[0, -a, 0]} castShadow>
              <boxGeometry args={[0.3, 0.03, 0.04]} />
              {metal}
            </mesh>
          )
        })}
      </group>

      {/* floor rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0.4]} receiveShadow>
        <circleGeometry args={[1.5, 64]} />
        <meshStandardMaterial color="#0e0e10" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.014, 0.4]}>
        <ringGeometry args={[1.48, 1.5, 96]} />
        <meshBasicMaterial color={MINT} toneMapped={false} transparent opacity={0.12} />
      </mesh>
    </group>
  )
}
