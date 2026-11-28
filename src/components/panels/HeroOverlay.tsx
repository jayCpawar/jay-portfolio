import {
  ArrowRight,
  Compass,
  Download,
  MousePointerClick,
  Orbit,
} from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { DESTINATIONS } from '../../config/destinations'
import { useUniverse } from '../../context/useUniverse'
import contactData from '../../data/contact.json'
import heroData from '../../data/hero.json'
import type { ContactData, HeroData } from '../../types/portfolio'

const contact = contactData as ContactData
const hero = heroData as HeroData

export function HeroOverlay() {
  const {
    activeDestination,
    introPhase,
    introPlaying,
    isFlying,
    navigateTo,
    completeFlight,
    completeIntro,
    capabilities,
  } = useUniverse()

  const showHero = activeDestination === 'home' && !introPlaying && !isFlying
  const showIntroBanner = introPlaying
  const showTransitBanner = !introPlaying && isFlying
  const isPreparingIntro = introPhase === 'preparing'

  const targetConfig = DESTINATIONS[activeDestination]
  const isCompactLandscape = capabilities.isShortLandscape
  const hasBottomDock =
    !isCompactLandscape &&
    (capabilities.isMobile || capabilities.isTabletPortrait)

  return (
    <>
      {/* Prominent non-blocking intro warp status while flying into Home Digital Core */}
      <AnimatePresence>
        {showIntroBanner && (
          <motion.div
            key="intro-banner"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none fixed inset-x-0 top-16 z-20 flex justify-center px-4 sm:top-20"
          >
            <button
              type="button"
              onClick={completeIntro}
              className="glass-panel pointer-events-auto flex items-center gap-3 rounded-2xl border-[#55CFFF]/35 px-4 py-2.5 text-left shadow-[0_8px_32px_rgba(22,119,200,0.3)] cursor-pointer sm:px-5"
            >
              <span className="h-2.5 w-2.5 shrink-0 animate-pulse rounded-full bg-[#55CFFF] shadow-[0_0_10px_#55CFFF]" />
              <div className="flex flex-col leading-tight">
                <span className="font-display text-xs font-semibold tracking-wide text-[#F1F5FA] sm:text-sm">
                  {isPreparingIntro
                    ? 'Preparing Digital Universe...'
                    : 'Entering Jay Pawar’s Digital Universe...'}
                </span>
                <span className="font-mono-hud text-[10px] text-[#9AAABD]">
                  {isPreparingIntro
                    ? 'Loading 3D space • Launching shortly'
                    : 'Arriving at Digital Core • Tap to skip'}
                </span>
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Prominent, clear transit indicator during planet-to-planet camera flight */}
      <AnimatePresence>
        {showTransitBanner && (
          <motion.div
            key="transit-banner"
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-none fixed inset-x-0 top-16 z-20 flex justify-center px-4 sm:top-20"
            role="status"
            aria-live="polite"
          >
            <div className="glass-panel pointer-events-auto flex items-center gap-3.5 rounded-2xl border-[#55CFFF]/40 px-4 py-3 shadow-[0_12px_36px_rgba(22,119,200,0.32)] sm:px-5">
              <span
                className="h-3 w-3 shrink-0 animate-pulse rounded-full"
                style={{
                  backgroundColor: targetConfig.accentHex,
                  boxShadow: `0 0 12px ${targetConfig.accentHex}`,
                }}
              />
              <div className="min-w-0">
                <div className="font-display text-sm font-bold tracking-wide text-[#F1F5FA] sm:text-base">
                  Travelling to {targetConfig.label}...
                </div>
                <div className="font-mono-hud text-[10px] text-[#55CFFF] sm:text-[11px]">
                  Loading sector view — opening panel in a moment
                </div>
              </div>
              {activeDestination !== 'home' && (
                <button
                  type="button"
                  onClick={() => completeFlight(activeDestination)}
                  className="ml-1 shrink-0 rounded-lg border border-[#55CFFF]/35 bg-[#172438]/90 px-2.5 py-1 font-mono-hud text-[10px] text-[#F1F5FA] transition-colors hover:border-[#55CFFF] cursor-pointer"
                >
                  Open Now →
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Home Hero Overlay — revealed cleanly after arrival */}
      <AnimatePresence>
        {showHero && (
          <motion.div
            key="hero-overlay"
            initial={
              capabilities.prefersReducedMotion ? false : { opacity: 0, y: 16 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              capabilities.prefersReducedMotion
                ? undefined
                : { opacity: 0, y: 10 }
            }
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className={`pointer-events-none fixed inset-0 z-20 flex flex-col justify-between ${
              isCompactLandscape
                ? 'px-4 pb-3 pt-14'
                : hasBottomDock
                  ? 'px-3 pb-24 pt-16 sm:px-6 sm:pb-24 sm:pt-20'
                  : 'px-6 pb-8 pt-24 md:px-10'
            }`}
          >
            {/* Portrait floating 3D Viewport Telemetry Chip above unobstructed Digital Core */}
            {hasBottomDock ? (
              <div className="flex justify-center pt-1">
                <div className="hud-pill pointer-events-auto inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] text-[#9AAABD]">
                  <Orbit className="h-3 w-3 text-[#55CFFF]" />
                  <span className="font-mono-hud tracking-wider uppercase">
                    Live 3D Space • Swipe to Orbit
                  </span>
                </div>
              </div>
            ) : (
              <div />
            )}

            {/* Main Hero Identity Cockpit */}
            <section
              aria-label="Developer introduction"
              className={`pointer-events-auto relative rounded-2xl border border-[#55CFFF]/22 bg-[#0D1420]/68 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.55)] ${
                isCompactLandscape
                  ? 'max-w-[390px] p-3.5'
                  : capabilities.isTabletPortrait
                    ? 'mx-auto w-full max-w-xl p-6'
                    : 'max-w-xl p-4 sm:p-7'
              }`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 h-3.5 w-3.5 rounded-tl-2xl border-l-2 border-t-2 border-[#55CFFF]/75"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-3.5 w-3.5 rounded-tr-2xl border-r-2 border-t-2 border-[#55CFFF]/75"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-3.5 w-3.5 rounded-bl-2xl border-b-2 border-l-2 border-[#1677C8]/75"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 h-3.5 w-3.5 rounded-br-2xl border-b-2 border-r-2 border-[#1677C8]/75"
              />

              {!isCompactLandscape && (
                <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#55CFFF]/25 bg-[#111B2A]/85 px-2.5 py-1 sm:mb-3 sm:px-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#55CFFF] shadow-[0_0_8px_#55CFFF]" />
                  <span className="font-mono-hud text-[9px] tracking-[0.12em] text-[#55CFFF] uppercase sm:text-[10px]">
                    {hero.badgeText}
                  </span>
                </div>
              )}

              <h1
                className={`font-display font-bold tracking-tight text-[#F1F5FA] ${
                  isCompactLandscape ? 'text-2xl' : 'text-3xl sm:text-5xl'
                }`}
              >
                {hero.name}
              </h1>
              <p
                className={`font-display font-medium text-[#55CFFF] ${
                  isCompactLandscape
                    ? 'mt-0.5 text-xs'
                    : 'mt-0.5 text-sm sm:mt-1.5 sm:text-lg'
                }`}
              >
                {hero.role}
              </p>
              <p
                className={`max-w-md leading-relaxed text-[#9AAABD] ${
                  isCompactLandscape
                    ? 'mt-1.5 line-clamp-2 text-[11px]'
                    : 'mt-2 text-xs sm:mt-3 sm:text-base'
                }`}
              >
                {hero.tagline}
              </p>

              {/* Primary Magnetic CTA + Secondary Resume */}
              <div
                className={`flex gap-2 ${
                  isCompactLandscape
                    ? 'mt-3 flex-row items-center'
                    : 'mt-4 flex-col sm:mt-5 sm:flex-row sm:items-center sm:gap-3'
                }`}
              >
                <button
                  type="button"
                  onClick={() => navigateTo('about')}
                  className={`cta-explore group inline-flex items-center justify-between gap-2.5 rounded-xl text-left transition-all active:scale-[0.98] cursor-pointer ${
                    isCompactLandscape
                      ? 'flex-1 px-3 py-2'
                      : 'w-full px-4 py-3 sm:w-auto sm:px-5'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#080B12]/35 text-[#55CFFF] sm:h-7 sm:w-7">
                      <Compass className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45 sm:h-4 sm:w-4" />
                    </span>
                    <span className="flex flex-col leading-tight">
                      <span className="font-display text-[11px] font-bold tracking-wider text-[#F1F5FA] uppercase sm:text-sm">
                        {hero.primaryCta}
                      </span>
                      {!isCompactLandscape && (
                        <span className="font-mono-hud text-[9px] text-[#F1F5FA]/80">
                          Start 5-Sector Guided Journey
                        </span>
                      )}
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#F1F5FA] transition-transform duration-200 group-hover:translate-x-1" />
                </button>

                <a
                  href={contact.resume.fileUrl}
                  download={contact.resume.fileName}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#55CFFF]/20 bg-[#111B2A]/65 font-display font-medium tracking-wider text-[#9AAABD] uppercase transition-colors hover:border-[#55CFFF]/50 hover:text-[#F1F5FA] ${
                    isCompactLandscape
                      ? 'shrink-0 px-3 py-2.5 text-[11px]'
                      : 'w-full px-4 py-2.5 text-xs sm:w-auto sm:py-3.5'
                  }`}
                >
                  <Download className="h-3.5 w-3.5 text-[#55CFFF]" />
                  <span>
                    {isCompactLandscape ? 'Resume' : hero.secondaryCta}
                  </span>
                </a>
              </div>
            </section>

            {/* Desktop / Tablet Landscape Interaction Hint */}
            {!hasBottomDock && !isCompactLandscape && (
              <div className="pointer-events-none flex items-end justify-between gap-4">
                <div className="hud-pill pointer-events-auto flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs text-[#9AAABD]">
                  <MousePointerClick className="h-4 w-4 text-[#55CFFF]" />
                  <span>{hero.desktopHint}</span>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
