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

  const isPortrait = capabilities.isPortrait
  const useCompactHeaderLabels =
    capabilities.isShortLandscape || capabilities.isMobile

  // Portrait opens as an overlay card with all 4 corners curved cleanly above MobileDock;
  // Landscape splits 50/50 on the right half next to the centered 3D sector space.
  const containerLayoutClass = capabilities.isShortLandscape
    ? 'items-stretch justify-end p-2 pl-1.5 pt-13'
    : capabilities.isTabletPortrait
      ? 'items-end justify-center px-5 pb-24 pt-20'
      : isPortrait
        ? 'items-end justify-center px-2.5 pb-[76px] pt-16'
        : 'items-stretch justify-end p-4 pl-2 pt-20 sm:p-5 sm:pl-2.5 sm:pt-24'

  const panelWrapperSizeClass = !isPortrait
    ? 'h-full w-[calc(50vw-0.75rem)] sm:w-[calc(50vw-1.5rem)]'
    : capabilities.isTabletPortrait
      ? 'max-h-[72dvh] w-full max-w-[680px]'
      : 'max-h-[76dvh] w-full'

  return (
    <AnimatePresence>
      {show && (
        <div
          className={`pointer-events-none fixed inset-0 z-30 flex ${containerLayoutClass}`}
        >
          {/* Left 50% Space Interaction Cue in Landscape */}
          {!isPortrait && (
            <div className="pointer-events-none fixed bottom-4 left-4 z-20 hidden sm:block">
              <div className="hud-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] text-[#9AAABD]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#55CFFF] shadow-[0_0_8px_#55CFFF]" />
                <span>Click space to return Home • Drag to orbit</span>
              </div>
            </div>
          )}

          <motion.div
            key={activeDestination}
            initial={
              capabilities.prefersReducedMotion
                ? false
                : isPortrait
                  ? { opacity: 0, y: 32 }
                  : { opacity: 0, x: 28, scale: 0.98 }
            }
            animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            exit={
              capabilities.prefersReducedMotion
                ? undefined
                : isPortrait
                  ? { opacity: 0, y: 24 }
                  : { opacity: 0, x: 20, scale: 0.98 }
            }
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className={`pointer-events-none flex flex-col items-center gap-2 ${panelWrapperSizeClass}`}
          >
            <section
              role="dialog"
              aria-modal="false"
              aria-label={config.label}
              className="glass-panel pointer-events-auto flex min-h-0 w-full flex-1 flex-col overflow-hidden rounded-2xl"
            >
              {/* Mobile Portrait Drag Pill */}
              {isPortrait && !capabilities.isTabletPortrait && (
                <div className="flex justify-center bg-[#0D1420]/70 pt-2">
                  <span className="h-1 w-10 rounded-full bg-[#55CFFF]/30" />
                </div>
              )}

              {/* Panel Header: Classic overlay header in Portrait; Single-line Previous/Continue + Corner X in Landscape */}
              {isPortrait ? (
                <div className="flex items-start justify-between gap-3 border-b border-[#55CFFF]/15 bg-[#0D1420]/70 px-4 py-3.5 sm:px-5 sm:py-4">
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
                    <h2 className="mt-0.5 font-display text-lg font-bold text-[#F1F5FA] sm:text-2xl">
                      {config.label}
                    </h2>
                    <p className="mt-0.5 text-xs text-[#9AAABD]">
                      {config.tagline}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={goHome}
                      aria-label="Return to Explore Home"
                      className="inline-flex h-8 w-8 items-center justify-center gap-1.5 rounded-lg border border-[#55CFFF]/25 bg-[#172438]/75 font-mono-hud text-[11px] text-[#9AAABD] transition-colors hover:border-[#55CFFF]/50 hover:text-[#F1F5FA] cursor-pointer sm:w-auto sm:px-2.5"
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
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#9AAABD]/25 bg-[#172438]/75 text-[#9AAABD] transition-colors hover:border-[#55CFFF]/50 hover:text-[#F1F5FA] cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <div
                  className={`flex flex-col gap-1.5 border-b border-[#55CFFF]/15 bg-[#0D1420]/78 ${
                    capabilities.isShortLandscape
                      ? 'px-3.5 py-2'
                      : 'px-4 py-3 sm:px-5 sm:py-3.5'
                  }`}
                >
                  {/* Row 1: Meta Tag + Top-Right Corner Close (X) */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{
                          backgroundColor: config.accentHex,
                          boxShadow: `0 0 8px ${config.accentHex}`,
                        }}
                      />
                      <span
                        className="font-mono-hud text-[10px] tracking-[0.14em] whitespace-nowrap uppercase"
                        style={{ color: config.accentHex }}
                      >
                        {config.sectorCode}
                      </span>
                      <span className="font-mono-hud text-[10px] whitespace-nowrap text-[#65758B]">
                        • 0{tour.stepNumber} / 0{tour.totalSectorSteps}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={closePanel}
                      aria-label="Close panel"
                      title="Close panel (Esc)"
                      className={`inline-flex shrink-0 items-center justify-center rounded-lg border border-[#9AAABD]/25 bg-[#172438]/80 text-[#9AAABD] transition-colors hover:border-[#55CFFF]/55 hover:text-[#F1F5FA] cursor-pointer ${
                        useCompactHeaderLabels ? 'h-7 w-7' : 'h-8 w-8'
                      }`}
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Row 2: Full Title & Optional Tagline */}
                  <div>
                    <h2
                      className={`font-display font-bold text-[#F1F5FA] ${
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

                  {/* Row 3: Previous & Highlighted Continue CTA on a Single Line */}
                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    {tour.prev ? (
                      <button
                        type="button"
                        onClick={() => navigateTo(tour.prev!.id)}
                        className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#55CFFF]/30 bg-[#172438]/85 font-display font-semibold whitespace-nowrap text-[#F1F5FA] transition-colors hover:border-[#55CFFF]/65 hover:bg-[#1e314d] active:scale-95 cursor-pointer ${
                          useCompactHeaderLabels
                            ? 'min-h-[30px] px-2.5 py-1 text-[11px]'
                            : 'min-h-[34px] px-3.5 py-1.5 text-xs'
                        }`}
                      >
                        <ArrowLeft className="h-3.5 w-3.5 shrink-0 text-[#55CFFF]" />
                        <span>
                          {useCompactHeaderLabels ? 'Prev' : 'Previous'}:{' '}
                          {tour.prev.navLabel}
                        </span>
                      </button>
                    ) : (
                      <div />
                    )}

                    {tour.next ? (
                      <button
                        type="button"
                        onClick={() => navigateTo(tour.next!.id)}
                        className={`cta-explore inline-flex shrink-0 items-center gap-1.5 rounded-xl font-display font-bold whitespace-nowrap text-[#F1F5FA] transition-transform active:scale-95 cursor-pointer ${
                          useCompactHeaderLabels
                            ? 'min-h-[30px] px-2.5 py-1 text-[11px]'
                            : 'min-h-[34px] px-3.5 py-1.5 text-xs'
                        }`}
                      >
                        <span>Continue: {tour.next.navLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#F1F5FA]" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={goHome}
                        className={`cta-explore inline-flex shrink-0 items-center gap-1.5 rounded-xl font-display font-bold whitespace-nowrap text-[#F1F5FA] transition-transform active:scale-95 cursor-pointer ${
                          useCompactHeaderLabels
                            ? 'min-h-[30px] px-2.5 py-1 text-[11px]'
                            : 'min-h-[34px] px-3.5 py-1.5 text-xs'
                        }`}
                      >
                        <RotateCcw className="h-3.5 w-3.5 shrink-0 text-[#F1F5FA]" />
                        <span>Return Home</span>
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Scrollable Body */}
              <div
                className={`holo-scroll flex-1 overflow-y-auto ${
                  capabilities.isShortLandscape ? 'p-3.5 sm:p-4' : 'p-4 sm:p-6'
                }`}
              >
                {children}
              </div>

              {/* Portrait Footer: Prev & Next CTAs inside the panel bottom without step dots */}
              {isPortrait && (
                <div className="flex items-center justify-between gap-2 border-t border-[#55CFFF]/15 bg-[#0D1420]/85 px-3.5 py-3 sm:px-5">
                  {tour.prev ? (
                    <button
                      type="button"
                      onClick={() => navigateTo(tour.prev!.id)}
                      className="inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-xl border border-[#55CFFF]/20 bg-[#172438]/70 px-3 py-1.5 font-display text-xs font-medium whitespace-nowrap text-[#9AAABD] transition-colors hover:border-[#55CFFF]/50 hover:text-[#F1F5FA] cursor-pointer"
                    >
                      <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
                      <span>{tour.prev.navLabel}</span>
                    </button>
                  ) : (
                    <div />
                  )}

                  {tour.next ? (
                    <button
                      type="button"
                      onClick={() => navigateTo(tour.next!.id)}
                      className="glow-accent inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-xl bg-[#1677C8] px-3.5 py-1.5 font-display text-xs font-semibold whitespace-nowrap text-[#F1F5FA] transition-colors hover:bg-[#1b85de] cursor-pointer"
                    >
                      <span>Continue to {tour.next.navLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#55CFFF]" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={goHome}
                      className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-xl border border-[#55CFFF]/35 bg-[#172438] px-3.5 py-1.5 font-display text-xs font-semibold whitespace-nowrap text-[#F1F5FA] transition-colors hover:border-[#55CFFF] cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5 shrink-0 text-[#55CFFF]" />
                      <span>Return to Explore</span>
                    </button>
                  )}
                </div>
              )}
            </section>

            {/* Step Progress Dots — Landscape only, positioned outside below the panel */}
            {!isPortrait && (
              <div
                className="hud-pill pointer-events-auto inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5"
                role="navigation"
                aria-label="Sector steps"
              >
                {SECTOR_LIST.map((sector) => {
                  const active = sector.id === activeDestination
                  return (
                    <button
                      key={sector.id}
                      type="button"
                      onClick={() => navigateTo(sector.id)}
                      title={sector.label}
                      aria-label={`Go to ${sector.label}`}
                      aria-current={active ? 'step' : undefined}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        active
                          ? 'w-6 bg-[#55CFFF] shadow-[0_0_8px_#55CFFF]'
                          : 'w-2 bg-[#65758B]/60 hover:bg-[#9AAABD]'
                      }`}
                    />
                  )
                })}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
