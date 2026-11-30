import { Download, Orbit } from 'lucide-react'
import {
  BRAND_INFO,
  DESTINATIONS,
  NAV_DESTINATIONS,
} from '../../config/destinations'
import { useUniverse } from '../../context/useUniverse'
import contactData from '../../data/contact.json'
import type { ContactData } from '../../types/portfolio'

const contact = contactData as ContactData

export function TopNav() {
  const { activeDestination, navigateTo, goHome, sceneReady, capabilities } =
    useUniverse()
  const activeConfig = DESTINATIONS[activeDestination]

  const showTopNavLinks =
    capabilities.isDesktop ||
    capabilities.isShortLandscape ||
    (capabilities.isTablet && !capabilities.isTabletPortrait)

  return (
    <header
      className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-5 sm:py-3.5"
      style={{
        paddingLeft: 'max(0.75rem, env(safe-area-inset-left))',
        paddingRight: 'max(0.75rem, env(safe-area-inset-right))',
      }}
    >
      {/* Brand / Home Anchor — matches right Resume button height for crisp corner alignment */}
      <button
        type="button"
        onClick={goHome}
        className={`hud-pill pointer-events-auto flex shrink-0 items-center gap-2 rounded-xl text-left transition-colors hover:border-[#55CFFF]/45 cursor-pointer sm:gap-2.5 sm:px-3.5 ${
          capabilities.isShortLandscape
            ? 'min-h-[34px] px-2.5 py-1.5'
            : 'min-h-[42px] px-3 py-1.5 sm:min-h-[44px]'
        }`}
        aria-label="Return to Digital Core Home"
      >
        <Orbit className="h-4 w-4 shrink-0 text-[#55CFFF]" />
        <div className="flex flex-col justify-center gap-0.5 leading-none">
          <span className="font-display text-xs font-bold tracking-wider text-[#F1F5FA] sm:text-sm">
            {BRAND_INFO.title}
          </span>
          {!capabilities.isShortLandscape && (
            <span className="font-mono-hud text-[9px] text-[#65758B] sm:text-[10px]">
              {BRAND_INFO.subtitle}
            </span>
          )}
        </div>
      </button>

      {/* Primary Navigation Pill (Desktop, Tablet Landscape, and Phone Landscape) */}
      {showTopNavLinks && (
        <nav
          aria-label="Universe sectors"
          className="hud-pill holo-scroll pointer-events-auto flex max-w-[48vw] items-center gap-1 overflow-x-auto rounded-full p-1 lg:max-w-none"
        >
          {NAV_DESTINATIONS.map((dest) => {
            const isActive = activeDestination === dest.id
            return (
              <button
                key={dest.id}
                type="button"
                onClick={() => navigateTo(dest.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`shrink-0 rounded-full px-2.5 py-1 font-display text-[11px] font-medium transition-all cursor-pointer lg:px-3.5 lg:py-1.5 lg:text-xs ${
                  isActive
                    ? 'bg-[#1677C8] text-[#F1F5FA] shadow-[0_0_16px_rgba(22,119,200,0.45)]'
                    : 'text-[#9AAABD] hover:bg-[#172438]/70 hover:text-[#F1F5FA]'
                }`}
              >
                {dest.navLabel}
              </button>
            )
          })}
        </nav>
      )}

      {/* Active Sector Status & Highlighted Resume CTA */}
      <div className="pointer-events-auto flex shrink-0 items-center gap-2">
        {!capabilities.isShortLandscape && (
          <div className="hud-pill hidden items-center gap-2 rounded-full px-2.5 py-1.5 md:flex sm:px-3">
            <span
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor: capabilities.webglSupported
                  ? sceneReady
                    ? activeConfig.accentHex
                    : '#1677C8'
                  : '#8B7CFF',
                boxShadow: `0 0 8px ${activeConfig.accentHex}`,
              }}
            />
            <span className="font-mono-hud text-[10px] tracking-wider text-[#9AAABD] uppercase">
              {activeConfig.sectorCode}
            </span>
          </div>
        )}

        <a
          href={contact.resume.fileUrl}
          download={contact.resume.fileName}
          className={`cta-explore inline-flex items-center justify-center gap-2 rounded-xl font-display font-bold tracking-wide text-[#F1F5FA] uppercase transition-all hover:brightness-110 active:scale-95 ${
            capabilities.isShortLandscape
              ? 'min-h-[34px] px-3.5 py-1.5 text-xs'
              : 'min-h-[42px] px-4 py-2 text-xs sm:min-h-[44px] sm:px-5 sm:py-2 sm:text-sm'
          }`}
          aria-label="Download Resume"
        >
          <Download className="h-4 w-4 shrink-0 text-[#F1F5FA]" />
          <span>Resume</span>
        </a>
      </div>
    </header>
  )
}
