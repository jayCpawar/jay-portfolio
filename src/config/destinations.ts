import navigationData from '../data/navigation.json'
import type {
  DestinationConfig,
  DestinationId,
  DestinationTextOverride,
  SectorId,
} from '../types/portfolio'

interface NavigationConfigFile {
  brandTitle: string
  brandSubtitle: string
  tourOrder: DestinationId[]
  destinations: Record<DestinationId, DestinationTextOverride>
}

const navConfig = navigationData as NavigationConfigFile

const SPATIAL_PRESETS: Record<
  DestinationId,
  Omit<DestinationConfig, keyof DestinationTextOverride>
> = {
  home: {
    id: 'home',
    accentHex: '#55CFFF',
    position: [0, 0, 0],
    cameraPosition: [0, 3.6, 15.5],
    cameraTarget: [0, 0.2, 0],
    shortcutKey: 'Home',
  },
  about: {
    id: 'about',
    accentHex: '#55CFFF',
    position: [-6.8, 1.35, 2.2],
    cameraPosition: [-4.4, 2.0, 6.2],
    cameraTarget: [-6.8, 1.35, 2.2],
    shortcutKey: '1',
  },
  skills: {
    id: 'skills',
    accentHex: '#1677C8',
    position: [-3.3, -1.65, -5.2],
    cameraPosition: [-1.4, -0.5, -1.1],
    cameraTarget: [-3.3, -1.65, -5.2],
    shortcutKey: '2',
  },
  projects: {
    id: 'projects',
    accentHex: '#55CFFF',
    position: [6.4, 1.6, -1.4],
    cameraPosition: [3.9, 2.45, 2.9],
    cameraTarget: [6.4, 1.6, -1.4],
    shortcutKey: '3',
  },
  experience: {
    id: 'experience',
    accentHex: '#8B7CFF',
    position: [4.2, -1.85, 5.2],
    cameraPosition: [2.2, -0.75, 9.1],
    cameraTarget: [4.2, -1.85, 5.2],
    shortcutKey: '4',
  },
  contact: {
    id: 'contact',
    accentHex: '#8B7CFF',
    position: [0.4, 3.85, -6.4],
    cameraPosition: [0.4, 4.35, -2.0],
    cameraTarget: [0.4, 3.85, -6.4],
    shortcutKey: '5',
  },
}

export const BRAND_INFO = {
  title: navConfig.brandTitle,
  subtitle: navConfig.brandSubtitle,
}

export const TOUR_ORDER: DestinationId[] = navConfig.tourOrder

export const DESTINATIONS: Record<DestinationId, DestinationConfig> = {
  home: { ...SPATIAL_PRESETS.home, ...navConfig.destinations.home },
  about: { ...SPATIAL_PRESETS.about, ...navConfig.destinations.about },
  skills: { ...SPATIAL_PRESETS.skills, ...navConfig.destinations.skills },
  projects: { ...SPATIAL_PRESETS.projects, ...navConfig.destinations.projects },
  experience: {
    ...SPATIAL_PRESETS.experience,
    ...navConfig.destinations.experience,
  },
  contact: { ...SPATIAL_PRESETS.contact, ...navConfig.destinations.contact },
}

export const SECTOR_LIST: DestinationConfig[] = (
  ['about', 'skills', 'projects', 'experience', 'contact'] satisfies SectorId[]
).map((id) => DESTINATIONS[id])

export const NAV_DESTINATIONS: DestinationConfig[] = TOUR_ORDER.map(
  (id) => DESTINATIONS[id],
)

export function getTourStepInfo(current: DestinationId) {
  const index = TOUR_ORDER.indexOf(current)
  const prevId = index > 0 ? TOUR_ORDER[index - 1] : null
  const nextId =
    index >= 0 && index < TOUR_ORDER.length - 1 ? TOUR_ORDER[index + 1] : null

  return {
    stepNumber: Math.max(0, index),
    totalSectorSteps: TOUR_ORDER.length - 1,
    prev: prevId ? DESTINATIONS[prevId] : null,
    next: nextId ? DESTINATIONS[nextId] : null,
  }
}
