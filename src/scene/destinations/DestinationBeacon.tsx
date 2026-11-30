import { Html } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef, type ReactNode } from 'react'
import * as THREE from 'three'
import type { DestinationConfig } from '../../types/portfolio'
import { useUniverse } from '../../context/useUniverse'

interface DestinationBeaconProps {
  config: DestinationConfig
  simplified: boolean
  reducedMotion: boolean
  children: ReactNode
}

export function DestinationBeacon({
  config,
  simplified,
  reducedMotion,
  children,
}: DestinationBeaconProps) {
  const groupRef = useRef<THREE.Group>(null)
  const outerHaloRef = useRef<THREE.Mesh>(null)
  const {
    activeDestination,
    hoveredDestination,
    panelOpen,
    navigateTo,
    goHome,
    setHoveredDestination,
  } = useUniverse()

  const isSelected = activeDestination === config.id
  const isHovered = hoveredDestination === config.id

  useFrame((state, delta) => {
    if (!groupRef.current) return
    const targetScale = isSelected ? 1.18 : isHovered ? 1.1 : 1
    groupRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      Math.min(1, delta * 7),
    )

    if (outerHaloRef.current && isSelected && !reducedMotion) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 2.5) * 0.06
      outerHaloRef.current.scale.set(pulse, pulse, 1)
    }

    if (!reducedMotion) {
      groupRef.current.position.y =
        config.position[1] +
        Math.sin(state.clock.elapsedTime * 0.9 + config.position[0]) * 0.12
    }
  })

  return (
    <group
      ref={groupRef}
      position={config.position}
      onClick={(e) => {
        e.stopPropagation()
        if (isSelected) {
          goHome()
        } else {
          navigateTo(config.id)
        }
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        document.body.style.cursor = 'pointer'
        setHoveredDestination(config.id)
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto'
        setHoveredDestination(null)
      }}
    >
      {children}

      {/* Selection / hover ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.25, 0]}>
        <ringGeometry args={[1.1, 1.2, simplified ? 32 : 48]} />
        <meshBasicMaterial
          color={config.accentHex}
          transparent
          opacity={isSelected ? 0.88 : isHovered ? 0.5 : 0.14}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Pulsing outer lock halo when viewing this sector */}
      {isSelected && (
        <mesh
          ref={outerHaloRef}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -1.25, 0]}
        >
          <ringGeometry args={[1.34, 1.44, simplified ? 32 : 48]} />
          <meshBasicMaterial
            color={config.accentHex}
            transparent
            opacity={0.45}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {/* Active label inside 50% space viewport when sector panel is open */}
      {isSelected && panelOpen && !simplified && (
        <Html
          position={[0, -1.62, 0]}
          center
          zIndexRange={[10, 0]}
          style={{ pointerEvents: 'none' }}
        >
          <div
            className="pointer-events-none flex flex-col items-center gap-0.5 rounded-xl border bg-[#0D1420]/90 px-3 py-1 text-center shadow-[0_0_22px_rgba(22,119,200,0.35)] backdrop-blur-md"
            style={{ borderColor: config.accentHex }}
          >
            <div className="flex items-center gap-1.5">
              <span
                className="h-1.5 w-1.5 animate-pulse rounded-full"
                style={{ backgroundColor: config.accentHex }}
              />
              <span
                className="font-mono-hud text-[9px] font-semibold tracking-widest whitespace-nowrap uppercase"
                style={{ color: config.accentHex }}
              >
                {config.sectorCode}
              </span>
            </div>
            <span className="font-display text-xs font-semibold whitespace-nowrap text-[#F1F5FA]">
              {config.label}
            </span>
          </div>
        </Html>
      )}

      {/* Clean floating coordinate badge shown on planet hover */}
      {isHovered && !panelOpen && !simplified && (
        <Html
          position={[0, 1.55, 0]}
          center
          distanceFactor={14}
          zIndexRange={[10, 0]}
        >
          <button
            type="button"
            onClick={() => navigateTo(config.id)}
            className="group flex flex-col items-center gap-0.5 rounded-lg border px-2.5 py-1 text-center transition-all duration-200 cursor-pointer"
            style={{
              background: isHovered
                ? 'rgba(17, 27, 42, 0.95)'
                : 'rgba(13, 20, 32, 0.78)',
              borderColor: isHovered
                ? config.accentHex
                : 'rgba(85, 207, 255, 0.22)',
              boxShadow: isHovered
                ? `0 0 18px ${config.accentHex}33`
                : '0 4px 16px rgba(0, 0, 0, 0.4)',
            }}
          >
            <span
              className="font-mono-hud text-[9px] tracking-widest uppercase"
              style={{ color: config.accentHex }}
            >
              {config.sectorCode}
            </span>
            <span className="font-display text-xs font-medium whitespace-nowrap text-[#F1F5FA]">
              {config.label}
            </span>
          </button>
        </Html>
      )}
    </group>
  )
}
