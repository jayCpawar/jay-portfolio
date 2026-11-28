import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'
import { useUniverse } from '../../context/useUniverse'

interface DigitalCoreProps {
  simplified: boolean
  reducedMotion: boolean
}

export function DigitalCore({ simplified, reducedMotion }: DigitalCoreProps) {
  const outerCageRef = useRef<THREE.Mesh>(null)
  const ringARef = useRef<THREE.Mesh>(null)
  const ringBRef = useRef<THREE.Mesh>(null)
  const { activeDestination, goHome, setHoveredDestination } = useUniverse()

  useFrame((_, delta) => {
    if (reducedMotion) return
    if (outerCageRef.current) {
      outerCageRef.current.rotation.y += delta * 0.22
      outerCageRef.current.rotation.x += delta * 0.08
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.18
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= delta * 0.14
    }
  })

  const detail = simplified ? 1 : 2

  return (
    <group
      position={[0, 0, 0]}
      onClick={(e) => {
        e.stopPropagation()
        if (activeDestination !== 'home') goHome()
      }}
      onDoubleClick={(e) => {
        e.stopPropagation()
        if (activeDestination !== 'home') goHome()
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        document.body.style.cursor = 'pointer'
        setHoveredDestination('home')
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto'
        setHoveredDestination(null)
      }}
    >
      {/* Inner plasma core */}
      <mesh>
        <icosahedronGeometry args={[1.05, detail]} />
        <meshStandardMaterial
          color="#0D1420"
          emissive="#1677C8"
          emissiveIntensity={1.25}
          roughness={0.22}
          metalness={0.75}
        />
      </mesh>

      {/* Subtle cyan atmospheric shell */}
      <mesh scale={1.24}>
        <sphereGeometry
          args={[1.05, simplified ? 20 : 32, simplified ? 20 : 32]}
        />
        <meshBasicMaterial
          color="#55CFFF"
          transparent
          opacity={0.12}
          depthWrite={false}
        />
      </mesh>

      {/* Rotating geodesic wireframe shell */}
      <mesh ref={outerCageRef}>
        <icosahedronGeometry args={[1.55, 1]} />
        <meshBasicMaterial
          color="#55CFFF"
          wireframe
          transparent
          opacity={0.38}
        />
      </mesh>

      {/* Telemetry orbital rings */}
      <mesh ref={ringARef} rotation={[Math.PI / 2.6, 0.25, 0]}>
        <torusGeometry args={[2.15, 0.022, 12, simplified ? 48 : 84]} />
        <meshBasicMaterial color="#55CFFF" transparent opacity={0.55} />
      </mesh>

      {!simplified && (
        <mesh ref={ringBRef} rotation={[-Math.PI / 3.1, -0.35, 0]}>
          <torusGeometry args={[2.55, 0.016, 12, 84]} />
          <meshBasicMaterial color="#8B7CFF" transparent opacity={0.38} />
        </mesh>
      )}
    </group>
  )
}
