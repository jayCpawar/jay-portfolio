import { useCallback, useMemo, useRef, useState, type ReactNode } from 'react'
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities'
import type { DestinationId } from '../types/portfolio'
import { triggerHaptic } from '../utils/haptics'
import {
  UniverseContext,
  type IntroPhase,
  type UniverseContextValue,
} from './useUniverse'

export function UniverseProvider({ children }: { children: ReactNode }) {
  const capabilities = useDeviceCapabilities()
  const [activeDestination, setActiveDestination] =
    useState<DestinationId>('home')
  const [hoveredDestination, setHoveredDestination] =
    useState<DestinationId | null>(null)
  const [panelOpen, setPanelOpen] = useState(false)
  const [isFlying, setIsFlying] = useState(false)
  const [introPhase, setIntroPhase] = useState<IntroPhase>(() =>
    capabilities.webglSupported && !capabilities.prefersReducedMotion
      ? 'preparing'
      : 'done',
  )
  const [sceneReady, setSceneReady] = useState(false)
  const [webglForceFallback, setWebglForceFallback] = useState(false)
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null,
  )
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null)
  const activeDestRef = useRef<DestinationId>('home')
  const lastDestinationActionAtRef = useRef<number>(0)

  const hasWebGL = capabilities.webglSupported && !webglForceFallback
  const introPlaying = introPhase !== 'done'

  const navigateTo = useCallback(
    (destination: DestinationId) => {
      triggerHaptic(
        destination === 'home' ? 'tap' : 'warp',
        capabilities.prefersReducedMotion,
      )
      setIntroPhase('done')
      setSelectedProjectId(null)
      setSelectedSkillId(null)

      if (destination !== 'home') {
        lastDestinationActionAtRef.current = Date.now()
      }

      if (
        destination === activeDestRef.current &&
        !isFlying &&
        destination !== 'home'
      ) {
        setPanelOpen(true)
        return
      }

      activeDestRef.current = destination
      setActiveDestination(destination)

      if (!hasWebGL || capabilities.prefersReducedMotion) {
        setIsFlying(false)
        setPanelOpen(destination !== 'home')
        return
      }

      setPanelOpen(false)
      setIsFlying(true)
    },
    [capabilities.prefersReducedMotion, hasWebGL, isFlying],
  )

  const goHome = useCallback(() => {
    if (activeDestRef.current === 'home' && !isFlying && !introPlaying) {
      return
    }
    triggerHaptic('tap', capabilities.prefersReducedMotion)
    setIntroPhase('done')
    setSelectedProjectId(null)
    setSelectedSkillId(null)
    setPanelOpen(false)
    activeDestRef.current = 'home'
    setActiveDestination('home')
    if (hasWebGL && !capabilities.prefersReducedMotion) {
      setIsFlying(true)
    } else {
      setIsFlying(false)
    }
  }, [capabilities.prefersReducedMotion, hasWebGL, introPlaying, isFlying])

  const goHomeFromSpaceDoubleClick = useCallback(() => {
    if (Date.now() - lastDestinationActionAtRef.current < 550) {
      return
    }
    if (activeDestRef.current === 'home') {
      return
    }
    goHome()
  }, [goHome])

  const closePanel = useCallback(() => {
    goHome()
  }, [goHome])

  const completeFlight = useCallback(
    (arrivedAt: DestinationId) => {
      if (arrivedAt !== activeDestRef.current) return
      setIsFlying(false)
      if (arrivedAt !== 'home') {
        triggerHaptic('arrive', capabilities.prefersReducedMotion)
        setPanelOpen(true)
      }
    },
    [capabilities.prefersReducedMotion],
  )

  const startIntroFlight = useCallback(() => {
    setIntroPhase((prev) => (prev === 'preparing' ? 'flying' : prev))
  }, [])

  const completeIntro = useCallback(() => {
    setIntroPhase('done')
  }, [])

  const markSceneReady = useCallback(() => {
    setSceneReady(true)
  }, [])

  const triggerWebGLFallback = useCallback(() => {
    setWebglForceFallback(true)
    setIntroPhase('done')
    setIsFlying(false)
  }, [])

  const value = useMemo<UniverseContextValue>(
    () => ({
      activeDestination,
      hoveredDestination,
      panelOpen,
      isFlying,
      introPhase,
      introPlaying,
      sceneReady,
      webglForceFallback,
      selectedProjectId,
      selectedSkillId,
      capabilities,
      navigateTo,
      goHome,
      goHomeFromSpaceDoubleClick,
      closePanel,
      completeFlight,
      startIntroFlight,
      completeIntro,
      setHoveredDestination,
      markSceneReady,
      triggerWebGLFallback,
      setSelectedProjectId,
      setSelectedSkillId,
    }),
    [
      activeDestination,
      hoveredDestination,
      panelOpen,
      isFlying,
      introPhase,
      introPlaying,
      sceneReady,
      webglForceFallback,
      selectedProjectId,
      selectedSkillId,
      capabilities,
      navigateTo,
      goHome,
      goHomeFromSpaceDoubleClick,
      closePanel,
      completeFlight,
      startIntroFlight,
      completeIntro,
      markSceneReady,
      triggerWebGLFallback,
    ],
  )

  return (
    <UniverseContext.Provider value={value}>
      {children}
    </UniverseContext.Provider>
  )
}
