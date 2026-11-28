import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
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
    hoveredDestination,
    capabilities,
    introPlaying,
    isFlying,
    markSceneReady,
    triggerWebGLFallback,
    goHomeFromSpaceDoubleClick,
  } = useUniverse()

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
      onPointerMissed={() => {
        // Clicking empty deep space keeps view clean without jarring jumps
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
      onDoubleClick={() => {
        // Only double-clicking empty deep space returns Home from another sector
        if (activeDestination !== 'home' && hoveredDestination === null) {
          goHomeFromSpaceDoubleClick()
        }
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
