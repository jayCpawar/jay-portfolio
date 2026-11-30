import { Html } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'
import { useUniverse } from '../../context/useUniverse'

interface DigitalCoreProps {
  simplified: boolean
  reducedMotion: boolean
}

export function DigitalCore({ simplified, reducedMotion }: DigitalCoreProps) {
  const groupRef = useRef<THREE.Group>(null)
  const coreMatRef = useRef<THREE.MeshStandardMaterial>(null)
  const outerCageRef = useRef<THREE.Mesh>(null)
  const ringARef = useRef<THREE.Mesh>(null)
  const ringBRef = useRef<THREE.Mesh>(null)
  const activeRingRef = useRef<THREE.Mesh>(null)
  const {
    activeDestination,
    introPlaying,
    isFlying,
    goHome,
    setHoveredDestination,
  } = useUniverse()

  const isSelected = activeDestination === 'home'
  const showActiveBadge = isSelected && !introPlaying && !isFlying

  useFrame((state, delta) => {
    if (groupRef.current) {
      const targetScale = isSelected ? 1.08 : 0.92
      groupRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        Math.min(1, delta * 6),
      )
    }

    if (coreMatRef.current) {
      const pulse = reducedMotion
        ? 0
        : Math.sin(state.clock.elapsedTime * 2.4) * 0.35
      coreMatRef.current.emissiveIntensity = isSelected ? 1.65 + pulse : 0.85
    }

    if (activeRingRef.current && !reducedMotion) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 2.4) * 0.045
      activeRingRef.current.scale.set(s, s, 1)
    }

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
      ref={groupRef}
      position={[0, 0, 0]}
      onClick={(e) => {
        e.stopPropagation()
        if (activeDestination !== 'home') goHome()
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        if (activeDestination !== 'home') {
          document.body.style.cursor = 'pointer'
          setHoveredDestination('home')
        }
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
          ref={coreMatRef}
          color="#0D1420"
          emissive="#1677C8"
          emissiveIntensity={1.65}
          roughness={0.22}
          metalness={0.75}
        />
      </mesh>

      {/* Subtle cyan atmospheric shell */}
      <mesh scale={isSelected ? 1.32 : 1.24}>
        <sphereGeometry
          args={[1.05, simplified ? 20 : 32, simplified ? 20 : 32]}
        />
        <meshBasicMaterial
          color="#55CFFF"
          transparent
          opacity={isSelected ? 0.2 : 0.1}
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
          opacity={isSelected ? 0.62 : 0.34}
        />
      </mesh>

      {/* Telemetry orbital rings */}
      <mesh ref={ringARef} rotation={[Math.PI / 2.6, 0.25, 0]}>
        <torusGeometry args={[2.15, 0.025, 12, simplified ? 48 : 84]} />
        <meshBasicMaterial
          color="#55CFFF"
          transparent
          opacity={isSelected ? 0.85 : 0.45}
        />
      </mesh>

      {!simplified && (
        <mesh ref={ringBRef} rotation={[-Math.PI / 3.1, -0.35, 0]}>
          <torusGeometry args={[2.55, 0.018, 12, 84]} />
          <meshBasicMaterial
            color="#8B7CFF"
            transparent
            opacity={isSelected ? 0.62 : 0.32}
          />
        </mesh>
      )}

      {/* Active pedestal ring when currently at Digital Core (Home) */}
      {isSelected && (
        <mesh
          ref={activeRingRef}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -1.8, 0]}
        >
          <ringGeometry args={[1.9, 2.05, simplified ? 36 : 64]} />
          <meshBasicMaterial
            color="#55CFFF"
            transparent
            opacity={0.78}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {/* Clear non-blocking indicator showing Digital Core is the currently active section */}
      {showActiveBadge && !simplified && (
        <Html
          position={[0, 2.35, 0]}
          center
          zIndexRange={[10, 0]}
          style={{ pointerEvents: 'none' }}
        >
          <div className="pointer-events-none flex items-center gap-1.5 rounded-full border border-[#55CFFF]/60 bg-[#0D1420]/90 px-3 py-1 shadow-[0_0_20px_rgba(85,207,255,0.35)] backdrop-blur-md">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#55CFFF] shadow-[0_0_8px_#55CFFF]" />
            <span className="font-mono-hud text-[10px] font-semibold tracking-widest whitespace-nowrap text-[#55CFFF] uppercase">
              Digital Core Active
            </span>
          </div>
        </Html>
      )}
    </group>
  )
}
