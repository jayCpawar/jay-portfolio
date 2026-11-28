import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'
import { DESTINATIONS } from '../../config/destinations'
import { DestinationBeacon } from './DestinationBeacon'

interface SectorProps {
  simplified: boolean
  reducedMotion: boolean
}

export function AboutPlanet({ simplified, reducedMotion }: SectorProps) {
  const planetRef = useRef<THREE.Mesh>(null)
  const moonRef = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    if (reducedMotion) return
    if (planetRef.current) {
      planetRef.current.rotation.y += delta * 0.25
    }
    if (moonRef.current) {
      const t = state.clock.elapsedTime * 0.8
      moonRef.current.position.set(Math.cos(t) * 1.45, 0.22, Math.sin(t) * 1.45)
    }
  })

  return (
    <DestinationBeacon
      config={DESTINATIONS.about}
      simplified={simplified}
      reducedMotion={reducedMotion}
    >
      <mesh ref={planetRef}>
        <sphereGeometry
          args={[0.88, simplified ? 20 : 36, simplified ? 20 : 36]}
        />
        <meshStandardMaterial
          color="#132944"
          emissive="#1677C8"
          emissiveIntensity={0.42}
          roughness={0.35}
          metalness={0.45}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2.4, 0.3, 0]}>
        <torusGeometry args={[1.3, 0.035, 10, simplified ? 40 : 72]} />
        <meshBasicMaterial color="#55CFFF" transparent opacity={0.6} />
      </mesh>
      <mesh ref={moonRef} position={[1.45, 0.22, 0]}>
        <sphereGeometry args={[0.14, 14, 14]} />
        <meshStandardMaterial
          color="#55CFFF"
          emissive="#55CFFF"
          emissiveIntensity={0.85}
        />
      </mesh>
    </DestinationBeacon>
  )
}

export function TechCore({ simplified, reducedMotion }: SectorProps) {
  const clusterRef = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (reducedMotion || !clusterRef.current) return
    clusterRef.current.rotation.y += delta * 0.35
    clusterRef.current.rotation.z += delta * 0.12
  })

  const nodePositions: [number, number, number][] = [
    [1.05, 0.3, 0],
    [-1.05, -0.3, 0],
    [0, 0.45, 1.0],
    [0, -0.45, -1.0],
  ]

  return (
    <DestinationBeacon
      config={DESTINATIONS.skills}
      simplified={simplified}
      reducedMotion={reducedMotion}
    >
      <group ref={clusterRef}>
        <mesh>
          <octahedronGeometry args={[0.68, 0]} />
          <meshStandardMaterial
            color="#0D1420"
            emissive="#1677C8"
            emissiveIntensity={1.1}
            roughness={0.2}
            metalness={0.85}
          />
        </mesh>
        <mesh>
          <octahedronGeometry args={[0.85, 0]} />
          <meshBasicMaterial
            color="#55CFFF"
            wireframe
            transparent
            opacity={0.45}
          />
        </mesh>
        {nodePositions.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <octahedronGeometry args={[0.2, 0]} />
            <meshStandardMaterial
              color="#172438"
              emissive={idx % 2 === 0 ? '#55CFFF' : '#8B7CFF'}
              emissiveIntensity={0.95}
              metalness={0.7}
              roughness={0.2}
            />
          </mesh>
        ))}
      </group>
    </DestinationBeacon>
  )
}

export function ProjectStation({ simplified, reducedMotion }: SectorProps) {
  const ringRef = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (reducedMotion || !ringRef.current) return
    ringRef.current.rotation.z += delta * 0.25
  })

  return (
    <DestinationBeacon
      config={DESTINATIONS.projects}
      simplified={simplified}
      reducedMotion={reducedMotion}
    >
      {/* Central station spine */}
      <mesh>
        <cylinderGeometry args={[0.24, 0.32, 1.75, 8]} />
        <meshStandardMaterial
          color="#172438"
          emissive="#1677C8"
          emissiveIntensity={0.55}
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>
      {/* Rotating orbital habitat ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.05, 0.08, 12, simplified ? 32 : 56]} />
        <meshStandardMaterial
          color="#111B2A"
          emissive="#55CFFF"
          emissiveIntensity={0.45}
          metalness={0.75}
          roughness={0.25}
        />
      </mesh>
      {/* Solar / telemetry array wings */}
      <mesh position={[0, 0.15, 0]}>
        <boxGeometry args={[2.3, 0.04, 0.36]} />
        <meshStandardMaterial
          color="#0D1420"
          emissive="#1677C8"
          emissiveIntensity={0.35}
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>
      {/* Top beacon */}
      <mesh position={[0, 1.0, 0]}>
        <sphereGeometry args={[0.12, 12, 12]} />
        <meshBasicMaterial color="#55CFFF" />
      </mesh>
    </DestinationBeacon>
  )
}

export function TimelineRelay({ simplified, reducedMotion }: SectorProps) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (reducedMotion || !groupRef.current) return
    groupRef.current.rotation.y -= delta * 0.2
  })

  const nodes: [number, number, number][] = [
    [-0.75, -0.5, 0.25],
    [-0.25, -0.15, -0.25],
    [0.25, 0.2, 0.25],
    [0.75, 0.55, -0.25],
  ]

  return (
    <DestinationBeacon
      config={DESTINATIONS.experience}
      simplified={simplified}
      reducedMotion={reducedMotion}
    >
      <group ref={groupRef}>
        <mesh rotation={[0.4, 0.2, -0.55]}>
          <torusGeometry args={[0.92, 0.025, 10, simplified ? 32 : 56]} />
          <meshBasicMaterial color="#8B7CFF" transparent opacity={0.55} />
        </mesh>
        {nodes.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <boxGeometry args={[0.26, 0.26, 0.26]} />
            <meshStandardMaterial
              color="#172438"
              emissive={idx === nodes.length - 1 ? '#55CFFF' : '#8B7CFF'}
              emissiveIntensity={0.95}
              metalness={0.75}
              roughness={0.25}
            />
          </mesh>
        ))}
      </group>
    </DestinationBeacon>
  )
}

export function CommHub({ simplified, reducedMotion }: SectorProps) {
  const dishRef = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (reducedMotion || !dishRef.current) return
    dishRef.current.rotation.y += delta * 0.24
  })

  return (
    <DestinationBeacon
      config={DESTINATIONS.contact}
      simplified={simplified}
      reducedMotion={reducedMotion}
    >
      <group ref={dishRef}>
        {/* Telemetry dish */}
        <mesh rotation={[Math.PI * 0.68, 0, 0]} position={[0, 0.1, 0]}>
          <coneGeometry args={[0.92, 0.45, simplified ? 18 : 32, 1, true]} />
          <meshStandardMaterial
            color="#172438"
            emissive="#8B7CFF"
            emissiveIntensity={0.5}
            metalness={0.75}
            roughness={0.3}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Emitter mast */}
        <mesh position={[0, 0.28, 0]}>
          <cylinderGeometry args={[0.04, 0.08, 0.95, 8]} />
          <meshStandardMaterial
            color="#55CFFF"
            emissive="#55CFFF"
            emissiveIntensity={0.85}
          />
        </mesh>
        {/* Signal pulse ring */}
        <mesh position={[0, 0.78, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.45, 0.02, 8, 32]} />
          <meshBasicMaterial color="#55CFFF" transparent opacity={0.7} />
        </mesh>
      </group>
    </DestinationBeacon>
  )
}
