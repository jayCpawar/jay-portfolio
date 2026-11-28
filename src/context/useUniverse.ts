import { createContext, useContext } from 'react'
import type { DeviceCapabilities } from '../hooks/useDeviceCapabilities'
import type { DestinationId } from '../types/portfolio'

export type IntroPhase = 'preparing' | 'flying' | 'done'

export interface UniverseContextValue {
  activeDestination: DestinationId
  hoveredDestination: DestinationId | null
  panelOpen: boolean
  isFlying: boolean
  introPhase: IntroPhase
  introPlaying: boolean
  sceneReady: boolean
  webglForceFallback: boolean
  selectedProjectId: string | null
  selectedSkillId: string | null
  capabilities: DeviceCapabilities
  navigateTo: (destination: DestinationId) => void
  goHome: () => void
  goHomeFromSpaceDoubleClick: () => void
  closePanel: () => void
  completeFlight: (arrivedAt: DestinationId) => void
  startIntroFlight: () => void
  completeIntro: () => void
  setHoveredDestination: (destination: DestinationId | null) => void
  markSceneReady: () => void
  triggerWebGLFallback: () => void
  setSelectedProjectId: (id: string | null) => void
  setSelectedSkillId: (id: string | null) => void
}

export const UniverseContext = createContext<UniverseContextValue | null>(null)

export function useUniverse(): UniverseContextValue {
  const ctx = useContext(UniverseContext)
  if (!ctx) {
    throw new Error('useUniverse must be used inside UniverseProvider')
  }
  return ctx
}
