import { useEffect, useMemo, useState } from 'react'
import type { DeviceTier } from '../types/portfolio'

export interface DeviceCapabilities {
  tier: DeviceTier
  isMobile: boolean
  isTablet: boolean
  isDesktop: boolean
  isPortrait: boolean
  isTabletPortrait: boolean
  isShortLandscape: boolean
  prefersReducedMotion: boolean
  webglSupported: boolean
  maxDpr: [number, number]
  particleCount: number
  targetFov: number
}

function detectWebGL(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    const gl2 = canvas.getContext('webgl2')
    if (gl2) return true
    const gl =
      canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
    return Boolean(gl)
  } catch {
    return false
  }
}

interface ViewportMetrics {
  width: number
  height: number
}

function readViewport(): ViewportMetrics {
  if (typeof window === 'undefined') {
    return { width: 1280, height: 800 }
  }
  return {
    width: window.innerWidth,
    height: window.innerHeight,
  }
}

function classifyViewport({ width, height }: ViewportMetrics) {
  const isPortrait = height > width
  const isShortLandscape = !isPortrait && height <= 520
  const isTabletPortrait = isPortrait && width >= 640 && width <= 960

  let tier: DeviceTier = 'desktop'
  if (width < 640 || isShortLandscape) {
    tier = 'mobile'
  } else if (width < 1024) {
    tier = 'tablet'
  }

  return {
    tier,
    isPortrait,
    isShortLandscape,
    isTabletPortrait,
  }
}

export function useDeviceCapabilities(): DeviceCapabilities {
  const [viewport, setViewport] = useState<ViewportMetrics>(() =>
    readViewport(),
  )
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(
    () =>
      typeof window !== 'undefined'
        ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
        : false,
  )
  const [webglSupported] = useState<boolean>(() => detectWebGL())

  useEffect(() => {
    const onResize = () => {
      setViewport(readViewport())
    }

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMotionChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches)
    }

    window.addEventListener('resize', onResize, { passive: true })
    window.addEventListener('orientationchange', onResize, { passive: true })
    motionQuery.addEventListener('change', onMotionChange)
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('orientationchange', onResize)
      motionQuery.removeEventListener('change', onMotionChange)
    }
  }, [])

  const { tier, isPortrait, isShortLandscape, isTabletPortrait } =
    classifyViewport(viewport)

  const dprMax = tier === 'desktop' ? 2 : tier === 'tablet' ? 1.5 : 1.25
  const particleCount =
    tier === 'desktop' ? 1400 : tier === 'tablet' ? 650 : 320

  const targetFov =
    tier === 'mobile' && isPortrait
      ? 60
      : isTabletPortrait
        ? 54
        : isShortLandscape
          ? 50
          : 46

  // Stable object reference so hover/UI state updates never re-trigger camera effects
  return useMemo<DeviceCapabilities>(
    () => ({
      tier,
      isMobile: tier === 'mobile',
      isTablet: tier === 'tablet',
      isDesktop: tier === 'desktop',
      isPortrait,
      isTabletPortrait,
      isShortLandscape,
      prefersReducedMotion,
      webglSupported,
      maxDpr: [1, dprMax],
      particleCount,
      targetFov,
    }),
    [
      tier,
      isPortrait,
      isShortLandscape,
      isTabletPortrait,
      prefersReducedMotion,
      webglSupported,
      dprMax,
      particleCount,
      targetFov,
    ],
  )
}
