import { Suspense, lazy } from 'react'
import { UniverseFallback } from './components/fallback/UniverseFallback'
import { WebGLErrorBoundary } from './components/fallback/WebGLErrorBoundary'
import { MobileDock } from './components/hud/MobileDock'
import { TopNav } from './components/hud/TopNav'
import { AboutPanel } from './components/panels/AboutPanel'
import { ContactPanel } from './components/panels/ContactPanel'
import { ExperiencePanel } from './components/panels/ExperiencePanel'
import { HeroOverlay } from './components/panels/HeroOverlay'
import { HoloPanel } from './components/panels/HoloPanel'
import { ProjectsPanel } from './components/panels/ProjectsPanel'
import { SkillsPanel } from './components/panels/SkillsPanel'
import { UniverseProvider } from './context/UniverseContext'
import { useUniverse } from './context/useUniverse'
import { useKeyboardNavigation } from './hooks/useKeyboardNavigation'

// Keep heavy Three.js / R3F bundle code-split while keeping info panels instant with zero loading flash
const UniverseCanvas = lazy(() => import('./scene/UniverseCanvas'))

function ActiveSectorContent() {
  const { activeDestination } = useUniverse()

  switch (activeDestination) {
    case 'about':
      return <AboutPanel />
    case 'skills':
      return <SkillsPanel />
    case 'projects':
      return <ProjectsPanel />
    case 'experience':
      return <ExperiencePanel />
    case 'contact':
      return <ContactPanel />
    default:
      return null
  }
}

function UniverseShell() {
  useKeyboardNavigation()
  const { capabilities, webglForceFallback } = useUniverse()

  const shouldRenderWebGL = capabilities.webglSupported && !webglForceFallback

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#080B12] text-[#F1F5FA]">
      <TopNav />

      {/* Primary 3D Environment or Graceful Fallback */}
      <main className="relative h-full w-full">
        {shouldRenderWebGL ? (
          <WebGLErrorBoundary
            fallback={
              <UniverseFallback reason="3D renderer recovered to 2D Mission Control" />
            }
          >
            <Suspense
              fallback={
                <div className="space-grid-bg h-full w-full bg-[#080B12]" />
              }
            >
              <UniverseCanvas />
            </Suspense>
          </WebGLErrorBoundary>
        ) : (
          <UniverseFallback reason="WebGL unavailable — 2D Mission Control Active" />
        )}

        <HeroOverlay />

        <HoloPanel>
          <ActiveSectorContent />
        </HoloPanel>
      </main>

      <MobileDock />
    </div>
  )
}

export default function App() {
  return (
    <UniverseProvider>
      <UniverseShell />
    </UniverseProvider>
  )
}
