import { Canvas } from '@react-three/fiber'
import { Suspense, useRef } from 'react'
import { useUniverse } from '../context/useUniverse'
import { CameraRig } from './CameraRig'
import { OrbitalPaths } from './OrbitalPaths'
import { Starfield } from './Starfield'
import { DigitalCore } from './destinations/DigitalCore'
import {
  AboutPlanet,
  CommHub,
  ProjectStation,
  TechCore,
  TimelineRelay,
} from './destinations/SectorDestinations'

export default function UniverseCanvas() {
  const {
    activeDestination,
    capabilities,
    introPlaying,
    isFlying,
    markSceneReady,
    triggerWebGLFallback,
    goHomeFromSpaceClick,
  } = useUniverse()

  const pointerDownPosRef = useRef<{ x: number; y: number } | null>(null)
  const simplified = capabilities.isMobile || capabilities.isTablet

  return (
    <Canvas
      dpr={capabilities.maxDpr}
      camera={{
        position: capabilities.isPortrait ? [-3.0, 10.5, 52] : [-6.5, 12.5, 46],
        fov: capabilities.targetFov,
        near: 0.1,
        far: 150,
      }}
      gl={{
        antialias: !capabilities.isMobile,
        powerPreference: 'high-performance',
        alpha: false,
      }}
      onPointerDown={(e) => {
        pointerDownPosRef.current = { x: e.clientX, y: e.clientY }
      }}
      onPointerMissed={(e) => {
        // Single-click (not drag-orbit) anywhere in deep space while viewing a sector returns Home
        const down = pointerDownPosRef.current
        pointerDownPosRef.current = null
        const dragDistance = down
          ? Math.hypot(e.clientX - down.x, e.clientY - down.y)
          : 0
        if (dragDistance <= 6 && activeDestination !== 'home' && !isFlying) {
          goHomeFromSpaceClick()
        }
      }}
      onCreated={({ gl, scene, camera }) => {
        // Pre-compile WebGL shaders before launching intro camera motion
        gl.compile(scene, camera)
        markSceneReady()
        gl.domElement.addEventListener(
          'webglcontextlost',
          (event) => {
            event.preventDefault()
            triggerWebGLFallback()
          },
          false,
        )
      }}
      aria-label="Interactive 3D space environment of Jay Pawar's portfolio"
    >
      <color attach="background" args={['#080B12']} />
      <fog attach="fog" args={['#080B12', 22, 65]} />

      <ambientLight intensity={0.45} color="#9AAABD" />
      <hemisphereLight args={['#55CFFF', '#080B12', 0.45]} />
      <directionalLight
        position={[10, 14, 10]}
        intensity={1.35}
        color="#F1F5FA"
      />
      <pointLight
        position={[0, 0, 0]}
        intensity={2.2}
        distance={22}
        color="#1677C8"
      />
      <pointLight
        position={[-8, 5, -6]}
        intensity={0.9}
        distance={24}
        color="#8B7CFF"
      />

      <Suspense fallback={null}>
        <Starfield
          count={capabilities.particleCount}
          reducedMotion={capabilities.prefersReducedMotion}
          warpBoost={introPlaying || isFlying}
        />
        <OrbitalPaths simplified={simplified} />
        <DigitalCore
          simplified={capabilities.isMobile}
          reducedMotion={capabilities.prefersReducedMotion}
        />
        <AboutPlanet
          simplified={capabilities.isMobile}
          reducedMotion={capabilities.prefersReducedMotion}
        />
        <TechCore
          simplified={capabilities.isMobile}
          reducedMotion={capabilities.prefersReducedMotion}
        />
        <ProjectStation
          simplified={capabilities.isMobile}
          reducedMotion={capabilities.prefersReducedMotion}
        />
        <TimelineRelay
          simplified={capabilities.isMobile}
          reducedMotion={capabilities.prefersReducedMotion}
        />
        <CommHub
          simplified={capabilities.isMobile}
          reducedMotion={capabilities.prefersReducedMotion}
        />
      </Suspense>

      <CameraRig />
    </Canvas>
  )
}
