import { ArrowLeft, ArrowRight, RotateCcw, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import type { ReactNode } from 'react'
import {
  DESTINATIONS,
  getTourStepInfo,
  SECTOR_LIST,
} from '../../config/destinations'
import { useUniverse } from '../../context/useUniverse'

interface HoloPanelProps {
  children: ReactNode
}

export function HoloPanel({ children }: HoloPanelProps) {
  const {
    activeDestination,
    panelOpen,
    closePanel,
    goHome,
    navigateTo,
    capabilities,
  } = useUniverse()

  const config = DESTINATIONS[activeDestination]
  const show = panelOpen && activeDestination !== 'home'
  const tour = getTourStepInfo(activeDestination)

  const isPortraitSheet =
    !capabilities.isShortLandscape &&
    (capabilities.isMobile || capabilities.isTabletPortrait)

  const containerLayoutClass = capabilities.isShortLandscape
    ? 'items-end justify-end p-2.5 pt-14'
    : capabilities.isTabletPortrait
      ? 'items-end justify-center px-5 pb-24 pt-20'
      : isPortraitSheet
        ? 'items-end justify-center p-0 pb-20'
        : 'items-center justify-end p-6 pt-20'

  const panelSizeClass = capabilities.isShortLandscape
    ? 'max-h-[calc(100dvh-4.25rem)] w-[min(86vw,680px)] rounded-2xl'
    : capabilities.isTabletPortrait
      ? 'max-h-[72dvh] w-full max-w-[680px] rounded-2xl'
      : isPortraitSheet
        ? 'max-h-[78dvh] w-full rounded-t-2xl'
        : 'max-h-[82dvh] w-[min(680px,54vw)] rounded-2xl lg:w-[min(740px,52vw)]'

  return (
    <AnimatePresence>
      {show && (
        <div
          className={`pointer-events-none fixed inset-0 z-30 flex ${containerLayoutClass}`}
        >
          <motion.section
            key={activeDestination}
            role="dialog"
            aria-modal="false"
            aria-label={config.label}
            initial={
              capabilities.prefersReducedMotion
                ? false
                : isPortraitSheet
                  ? { opacity: 0, y: 32 }
                  : { opacity: 0, x: 28, scale: 0.98 }
            }
            animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            exit={
              capabilities.prefersReducedMotion
                ? undefined
                : isPortraitSheet
                  ? { opacity: 0, y: 24 }
                  : { opacity: 0, x: 20, scale: 0.98 }
            }
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className={`glass-panel pointer-events-auto flex flex-col overflow-hidden ${panelSizeClass}`}
          >
            {/* Mobile Portrait Bottom-Sheet Drag Indicator */}
            {isPortraitSheet && !capabilities.isTabletPortrait && (
              <div className="flex justify-center bg-[#0D1420]/70 pt-2.5">
                <span className="h-1 w-10 rounded-full bg-[#55CFFF]/30" />
              </div>
            )}

            {/* Panel Header */}
            <div
              className={`flex items-start justify-between gap-3 border-b border-[#55CFFF]/15 bg-[#0D1420]/70 ${
                capabilities.isShortLandscape
                  ? 'px-4 py-2.5'
                  : 'px-4 py-3.5 sm:px-5 sm:py-4'
              }`}
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{
                      backgroundColor: config.accentHex,
                      boxShadow: `0 0 8px ${config.accentHex}`,
                    }}
                  />
                  <span
                    className="font-mono-hud text-[10px] tracking-[0.18em] uppercase"
                    style={{ color: config.accentHex }}
                  >
                    {config.sectorCode}
                  </span>
                  <span className="font-mono-hud text-[10px] text-[#65758B]">
                    • STEP 0{tour.stepNumber} / 0{tour.totalSectorSteps}
                  </span>
                </div>
                <h2
                  className={`mt-0.5 font-display font-bold text-[#F1F5FA] ${
                    capabilities.isShortLandscape
                      ? 'text-base sm:text-lg'
                      : 'text-lg sm:text-2xl'
                  }`}
                >
                  {config.label}
                </h2>
                {!capabilities.isShortLandscape && (
                  <p className="mt-0.5 text-xs text-[#9AAABD]">
                    {config.tagline}
                  </p>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={goHome}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#55CFFF]/20 bg-[#172438]/75 px-2.5 py-1.5 font-mono-hud text-[11px] text-[#9AAABD] transition-colors hover:border-[#55CFFF]/50 hover:text-[#F1F5FA] cursor-pointer"
                  title="Return to central universe (Home)"
                >
                  <ArrowLeft className="h-3.5 w-3.5 text-[#55CFFF]" />
                  <span className="hidden sm:inline">Explore</span>
                </button>
                <button
                  type="button"
                  onClick={closePanel}
                  aria-label="Close panel"
                  title="Close panel (Esc)"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#9AAABD]/20 bg-[#172438]/75 text-[#9AAABD] transition-colors hover:border-[#55CFFF]/50 hover:text-[#F1F5FA] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div
              className={`holo-scroll flex-1 overflow-y-auto ${
                capabilities.isShortLandscape ? 'p-3.5 sm:p-4' : 'p-4 sm:p-6'
              }`}
            >
              {children}
            </div>

            {/* Guided Onboarding Tour Footer */}
            <div
              className={`flex items-center justify-between gap-2 border-t border-[#55CFFF]/15 bg-[#0D1420]/85 ${
                capabilities.isShortLandscape
                  ? 'px-4 py-2'
                  : 'px-3.5 py-3 sm:px-5'
              }`}
            >
              <div className="flex min-w-0 items-center gap-2">
                {tour.prev && (
                  <button
                    type="button"
                    onClick={() => navigateTo(tour.prev!.id)}
                    className="inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-xl border border-[#55CFFF]/20 bg-[#172438]/70 px-2.5 py-1.5 font-display text-[11px] font-medium whitespace-nowrap text-[#9AAABD] transition-colors hover:border-[#55CFFF]/50 hover:text-[#F1F5FA] cursor-pointer sm:min-h-[38px] sm:gap-1.5 sm:px-3 sm:text-xs"
                  >
                    <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
                    <span>{tour.prev.navLabel}</span>
                  </button>
                )}

                {/* Progress dots */}
                <div
                  className="hidden items-center gap-1.5 pl-1 sm:flex"
                  aria-hidden="true"
                >
                  {SECTOR_LIST.map((sector) => {
                    const active = sector.id === activeDestination
                    return (
                      <button
                        key={sector.id}
                        type="button"
                        onClick={() => navigateTo(sector.id)}
                        title={sector.label}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          active
                            ? 'w-5 bg-[#55CFFF]'
                            : 'w-1.5 bg-[#65758B]/50 hover:bg-[#9AAABD]'
                        }`}
                      />
                    )
                  })}
                </div>
              </div>

              {tour.next ? (
                <button
                  type="button"
                  onClick={() => navigateTo(tour.next!.id)}
                  className="glow-accent inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-xl bg-[#1677C8] px-3 py-1.5 font-display text-[11px] font-semibold whitespace-nowrap text-[#F1F5FA] transition-colors hover:bg-[#1b85de] cursor-pointer sm:min-h-[38px] sm:gap-2 sm:px-4 sm:text-xs"
                >
                  <span>Continue to {tour.next.navLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#55CFFF]" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={goHome}
                  className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-xl border border-[#55CFFF]/35 bg-[#172438] px-3 py-1.5 font-display text-[11px] font-semibold whitespace-nowrap text-[#F1F5FA] transition-colors hover:border-[#55CFFF] cursor-pointer sm:min-h-[38px] sm:gap-2 sm:px-4 sm:text-xs"
                >
                  <RotateCcw className="h-3.5 w-3.5 shrink-0 text-[#55CFFF]" />
                  <span>Return to Explore</span>
                </button>
              )}
            </div>
          </motion.section>
        </div>
      )}
    </AnimatePresence>
  )
}
