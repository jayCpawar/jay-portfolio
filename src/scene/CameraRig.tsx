import { OrbitControls } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import { DESTINATIONS } from '../config/destinations'
import { useUniverse } from '../context/useUniverse'
import type { DeviceCapabilities } from '../hooks/useDeviceCapabilities'
import type { DestinationId } from '../types/portfolio'

function getHomeFraming(capabilities: DeviceCapabilities) {
  if (capabilities.isShortLandscape) {
    return {
      camPos: new THREE.Vector3(0, 3.2, 18.8),
      target: new THREE.Vector3(0, -0.65, 0),
    }
  }
  if (capabilities.isTabletPortrait) {
    return {
      camPos: new THREE.Vector3(0, 4.0, 23.5),
      target: new THREE.Vector3(0, -1.65, 0),
    }
  }
  if (capabilities.isMobile) {
    return {
      camPos: new THREE.Vector3(0, 3.6, 29.5),
      target: new THREE.Vector3(0, -2.5, 0),
    }
  }
  return {
    camPos: new THREE.Vector3(0, 3.6, 16.2),
    target: new THREE.Vector3(0, -0.65, 0),
  }
}

function getIntroStartFraming(capabilities: DeviceCapabilities) {
  return {
    camPos: new THREE.Vector3(
      capabilities.isPortrait ? -3.0 : -6.5,
      capabilities.isPortrait ? 10.5 : 12.5,
      capabilities.isPortrait ? 52 : 46,
    ),
    target: new THREE.Vector3(0, 1.2, -6),
  }
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3)
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

interface ActiveTween {
  kind: 'intro' | 'sector'
  destination: DestinationId
  fromPos: THREE.Vector3
  toPos: THREE.Vector3
  fromTarget: THREE.Vector3
  toTarget: THREE.Vector3
  elapsed: number
  duration: number
  settleTimer: number
  settled: boolean
}

export function CameraRig() {
  const { camera, pointer, size } = useThree()
  const controlsRef = useRef<OrbitControlsImpl>(null)
  const tweenRef = useRef<ActiveTween | null>(null)
  const userOrbitedHomeRef = useRef(false)
  const prevIntroPhaseRef = useRef<string | null>(null)
  const viewShiftRef = useRef({ x: 0, y: 0 })
  const lastViewAppliedRef = useRef({ x: -1, y: -1, w: 0, h: 0 })
  const {
    activeDestination,
    introPhase,
    introPlaying,
    isFlying,
    sceneReady,
    capabilities,
    startIntroFlight,
    completeFlight,
    completeIntro,
  } = useUniverse()

  // Step 1: Wait until WebGL scene + fonts finish loading and settle (~700ms) before starting launch motion
  useEffect(() => {
    if (introPhase !== 'preparing') return

    const { camPos, target } = getIntroStartFraming(capabilities)
    camera.position.copy(camPos)
    const controls = controlsRef.current
    if (controls) {
      controls.enableDamping = false
      controls.enabled = false
      controls.target.copy(target)
      controls.update()
    }

    if (!sceneReady) return

    let cancelled = false
    let timerId = 0

    const waitFonts =
      typeof document !== 'undefined' && document.fonts?.ready
        ? document.fonts.ready.catch(() => undefined)
        : Promise.resolve()

    waitFonts.then(() => {
      if (cancelled) return
      // Give GPU & main thread ~700ms of clean rendered frames before starting launch animation
      timerId = window.setTimeout(() => {
        if (!cancelled) {
          startIntroFlight()
        }
      }, 700)
    })

    return () => {
      cancelled = true
      if (timerId) window.clearTimeout(timerId)
    }
  }, [camera, capabilities, introPhase, sceneReady, startIntroFlight])

  // Step 2: Configure intro flight tween once introPhase enters 'flying' (or snap if 'done' early)
  useEffect(() => {
    const prev = prevIntroPhaseRef.current
    prevIntroPhaseRef.current = introPhase

    if (introPhase === 'flying') {
      const start = getIntroStartFraming(capabilities)
      const end = getHomeFraming(capabilities)
      const controls = controlsRef.current
      if (controls) {
        controls.enableDamping = false
        controls.enabled = false
      }
      tweenRef.current = {
        kind: 'intro',
        destination: 'home',
        fromPos: start.camPos,
        toPos: end.camPos,
        fromTarget: start.target,
        toTarget: end.target,
        elapsed: 0,
        duration: 2.1,
        settleTimer: 0,
        settled: false,
      }
    } else if (
      introPhase === 'done' &&
      (prev === 'preparing' || prev === 'flying') &&
      !isFlying
    ) {
      // User tapped skip during intro — cleanly snap to Home framing
      tweenRef.current = null
      const end = getHomeFraming(capabilities)
      camera.position.copy(end.camPos)
      const controls = controlsRef.current
      if (controls) {
        controls.target.copy(end.target)
        controls.enableDamping = true
        controls.enabled = true
        controls.update()
      }
    }
  }, [camera, capabilities, introPhase, isFlying])

  // Step 3: Configure planet-to-planet flight tween when isFlying becomes true
  useEffect(() => {
    if (introPlaying || !isFlying) return

    userOrbitedHomeRef.current = false
    const dest = DESTINATIONS[activeDestination]
    let targetVec = new THREE.Vector3(...dest.cameraTarget)
    let camPosVec = new THREE.Vector3(...dest.cameraPosition)

    if (activeDestination === 'home') {
      const framing = getHomeFraming(capabilities)
      camPosVec = framing.camPos
      targetVec = framing.target
    } else if (capabilities.isPortrait) {
      // Portrait shows full-screen 3D transit followed by overlay sheet; frame planet slightly above center
      const offset = camPosVec.clone().sub(targetVec).multiplyScalar(1.26)
      camPosVec.copy(targetVec).add(offset)
      targetVec.y -= 0.55
    } else if (capabilities.isShortLandscape) {
      const offset = camPosVec.clone().sub(targetVec).multiplyScalar(1.2)
      camPosVec.copy(targetVec).add(offset)
    } else {
      const offset = camPosVec.clone().sub(targetVec).multiplyScalar(1.12)
      camPosVec.copy(targetVec).add(offset)
    }

    const controls = controlsRef.current
    if (capabilities.prefersReducedMotion) {
      tweenRef.current = null
      camera.position.copy(camPosVec)
      if (controls) {
        controls.target.copy(targetVec)
        controls.enableDamping = true
        controls.enabled = true
        controls.update()
      }
      completeFlight(activeDestination)
      return
    }

    const currentTarget = controls
      ? controls.target.clone()
      : new THREE.Vector3(0, 0, 0)

    if (controls) {
      controls.enableDamping = false
      controls.enabled = false
    }

    tweenRef.current = {
      kind: 'sector',
      destination: activeDestination,
      fromPos: camera.position.clone(),
      toPos: camPosVec,
      fromTarget: currentTarget,
      toTarget: targetVec,
      elapsed: 0,
      duration: activeDestination === 'home' ? 1.15 : 1.5,
      settleTimer: activeDestination === 'home' ? 0 : 0.22,
      settled: false,
    }
  }, [
    activeDestination,
    camera,
    capabilities,
    completeFlight,
    introPlaying,
    isFlying,
  ])

  // Clamped-delta per-frame camera interpolation (immune to wall-clock hiccups & FOV sync)
  useFrame((state, rawDelta) => {
    // 1. Keep responsive FOV synced & center 3D object in open 50% space pane when viewing a sector
    if (state.camera instanceof THREE.PerspectiveCamera) {
      if (state.camera.fov !== capabilities.targetFov) {
        Object.assign(state.camera, { fov: capabilities.targetFov })
        state.camera.updateProjectionMatrix()
      }

      if (size.width > 0 && size.height > 0) {
        // Landscape 50/50 split shifts projection center to left 50% (25vw); portrait uses unshifted overlay framing
        const targetShiftX =
          activeDestination !== 'home' && !capabilities.isPortrait ? 0.25 : 0
        const targetShiftY = 0
        const shiftDt = Math.min(rawDelta, 0.05)
        const alpha = capabilities.prefersReducedMotion
          ? 1
          : Math.min(1, shiftDt * 6.5)

        viewShiftRef.current.x = THREE.MathUtils.lerp(
          viewShiftRef.current.x,
          targetShiftX,
          alpha,
        )
        viewShiftRef.current.y = THREE.MathUtils.lerp(
          viewShiftRef.current.y,
          targetShiftY,
          alpha,
        )

        if (Math.abs(viewShiftRef.current.x - targetShiftX) < 0.0004) {
          viewShiftRef.current.x = targetShiftX
        }
        if (Math.abs(viewShiftRef.current.y - targetShiftY) < 0.0004) {
          viewShiftRef.current.y = targetShiftY
        }

        const sx = viewShiftRef.current.x
        const sy = viewShiftRef.current.y
        const prev = lastViewAppliedRef.current
        if (
          Math.abs(sx - prev.x) > 0.0002 ||
          Math.abs(sy - prev.y) > 0.0002 ||
          size.width !== prev.w ||
          size.height !== prev.h
        ) {
          if (Math.abs(sx) > 0.0004 || Math.abs(sy) > 0.0004) {
            state.camera.setViewOffset(
              size.width,
              size.height,
              sx * size.width,
              sy * size.height,
              size.width,
              size.height,
            )
          } else {
            state.camera.clearViewOffset()
          }
          lastViewAppliedRef.current = {
            x: sx,
            y: sy,
            w: size.width,
            h: size.height,
          }
        }
      }
    }

    // 2. Drive active camera flight inside R3F's own frame loop
    const tween = tweenRef.current
    if (tween) {
      // Clamp frame delta to max ~33ms so any single slow frame never causes a jump
      const dt = Math.min(rawDelta, 0.033)
      const controls = controlsRef.current

      if (!tween.settled) {
        tween.elapsed += dt
        const rawT = Math.min(1, tween.elapsed / tween.duration)
        const eased =
          tween.kind === 'intro' ? easeOutCubic(rawT) : easeInOutCubic(rawT)

        state.camera.position.lerpVectors(tween.fromPos, tween.toPos, eased)

        if (controls) {
          controls.target.lerpVectors(tween.fromTarget, tween.toTarget, eased)
          state.camera.lookAt(controls.target)
        } else {
          state.camera.lookAt(tween.toTarget)
        }

        if (rawT >= 1) {
          tween.settled = true
          if (controls) {
            controls.enableDamping = true
            controls.enabled = true
            controls.update()
          }
          if (tween.settleTimer <= 0) {
            tweenRef.current = null
            if (tween.kind === 'intro') {
              completeIntro()
            } else {
              completeFlight(tween.destination)
            }
          }
        }
      } else {
        tween.settleTimer -= dt
        if (tween.settleTimer <= 0) {
          const finishedKind = tween.kind
          const finishedDest = tween.destination
          tweenRef.current = null
          if (finishedKind === 'intro') {
            completeIntro()
          } else {
            completeFlight(finishedDest)
          }
        }
      }
      return
    }

    // 3. Subtle Home mouse parallax before the user freely orbits
    if (
      activeDestination !== 'home' ||
      introPlaying ||
      isFlying ||
      userOrbitedHomeRef.current ||
      capabilities.isMobile ||
      capabilities.isPortrait ||
      capabilities.prefersReducedMotion
    ) {
      return
    }

    const base = getHomeFraming(capabilities).camPos
    const desiredX = base.x + pointer.x * 0.75
    const desiredY = base.y + pointer.y * 0.45
    const dt = Math.min(rawDelta, 0.05)
    const nextX = THREE.MathUtils.lerp(
      state.camera.position.x,
      desiredX,
      Math.min(1, dt * 2.5),
    )
    const nextY = THREE.MathUtils.lerp(
      state.camera.position.y,
      desiredY,
      Math.min(1, dt * 2.5),
    )
    state.camera.position.set(nextX, nextY, state.camera.position.z)
  })

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enablePan={false}
      enableDamping
      dampingFactor={0.07}
      rotateSpeed={0.65}
      zoomSpeed={0.8}
      minDistance={3.2}
      maxDistance={56}
      minPolarAngle={Math.PI * 0.12}
      maxPolarAngle={Math.PI * 0.85}
      onStart={() => {
        userOrbitedHomeRef.current = true
      }}
    />
  )
}
