import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

interface StarfieldProps {
  count: number
  reducedMotion: boolean
  warpBoost: boolean
}

function createStarData(count: number) {
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)

  const c1 = new THREE.Color('#F1F5FA')
  const c2 = new THREE.Color('#55CFFF')
  const c3 = new THREE.Color('#8B7CFF')

  for (let i = 0; i < count; i++) {
    const seed1 = Math.sin(i * 12.9898 + 78.233) * 43758.5453
    const seed2 = Math.sin(i * 93.9898 + 67.345) * 24634.6345
    const seed3 = Math.sin(i * 45.164 + 19.123) * 19283.4712
    const r1 = seed1 - Math.floor(seed1)
    const r2 = seed2 - Math.floor(seed2)
    const r3 = seed3 - Math.floor(seed3)

    const radius = 14 + r1 * 52
    const theta = r2 * Math.PI * 2
    const phi = Math.acos(2 * r3 - 1)

    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.68
    positions[i * 3 + 2] = radius * Math.cos(phi)

    const picked = i % 9 === 0 ? c2 : i % 13 === 0 ? c3 : c1
    colors[i * 3] = picked.r
    colors[i * 3 + 1] = picked.g
    colors[i * 3 + 2] = picked.b
  }

  return { positions, colors }
}

export function Starfield({ count, reducedMotion, warpBoost }: StarfieldProps) {
  const pointsRef = useRef<THREE.Points>(null)

  const { positions, colors } = useMemo(() => createStarData(count), [count])

  useFrame((_, delta) => {
    if (reducedMotion || !pointsRef.current) return
    const speedMultiplier = warpBoost ? 4.2 : 1
    pointsRef.current.rotation.y += delta * 0.014 * speedMultiplier
    pointsRef.current.rotation.x += delta * 0.004 * speedMultiplier
  })

  return (
    <points ref={pointsRef} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.145}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}
