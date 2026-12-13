import { useFrame } from '@react-three/fiber'
import { useAnimations, useGLTF, useTexture } from '@react-three/drei'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

const damp = THREE.MathUtils.damp

/** True once we know the GLB file really exists (the dev server answers missing files with index.html). */
export function useModelAvailable(url: string) {
  const [ok, setOk] = useState<boolean | null>(null)
  useEffect(() => {
    let alive = true
    fetch(url, { method: 'HEAD' })
      .then((r) => alive && setOk(r.ok && !(r.headers.get('content-type') ?? '').includes('text/html')))
      .catch(() => alive && setOk(false))
    return () => { alive = false }
  }, [url])
  return ok
}

/** A GLB model, scaled to `height`, standing on y=0, turning gently toward the cursor. */
export function GlbModel({ url, height, rotation = 0, turn = 0.35 }: { url: string; height: number; rotation?: number; turn?: number }) {
  const { scene, animations } = useGLTF(url)
  const group = useRef<THREE.Group>(null!)
  const { model, scale } = useMemo(() => {
    const m = scene.clone(true)
    m.traverse((o) => {
      const mesh = o as THREE.Mesh
      if (mesh.isMesh) { mesh.castShadow = true; mesh.receiveShadow = true }
    })
    const box = new THREE.Box3().setFromObject(m)
    const size = box.getSize(new THREE.Vector3())
    const center = box.getCenter(new THREE.Vector3())
    m.position.set(-center.x, -box.min.y, -center.z)
    return { model: m, scale: height / Math.max(size.y, 1e-6) }
  }, [scene, height])
  const { actions, names } = useAnimations(animations, group)
  useEffect(() => { if (names[0]) actions[names[0]]?.reset().fadeIn(0.5).play() }, [actions, names])

  useFrame((s, dt) => {
    const t = s.clock.elapsedTime
    group.current.rotation.y = damp(group.current.rotation.y, THREE.MathUtils.degToRad(rotation) + s.pointer.x * turn, 3, dt)
    group.current.position.y = Math.sin(t * 1.3) * 0.02
  })
  return (
    <group ref={group}>
      <group scale={scale}><primitive object={model} /></group>
    </group>
  )
}

/** Fallback for the first section: the Pixar picture itself, as a cut-out card among the 3D blobs. */
export function AvatarCard({ height }: { height: number }) {
  const tex = useTexture('avatar.png')
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  const ref = useRef<THREE.Group>(null!)
  const w = height * (896 / 1200)
  useFrame((s, dt) => {
    ref.current.rotation.y = damp(ref.current.rotation.y, s.pointer.x * 0.3, 3, dt)
    ref.current.rotation.x = damp(ref.current.rotation.x, -s.pointer.y * 0.06, 3, dt)
    ref.current.position.y = Math.sin(s.clock.elapsedTime * 1.3) * 0.025
  })
  return (
    <group ref={ref}>
      <mesh position={[0, height / 2, 0]} castShadow>
        <planeGeometry args={[w, height]} />
        <meshBasicMaterial map={tex} transparent alphaTest={0.4} toneMapped={false} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}
