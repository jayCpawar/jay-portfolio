import { Cpu, FolderKanban, Home, Mail, Orbit, User } from 'lucide-react'
import { NAV_DESTINATIONS } from '../../config/destinations'
import { useUniverse } from '../../context/useUniverse'
import type { DestinationId } from '../../types/portfolio'

const NAV_ICONS: Record<DestinationId, typeof Home> = {
  home: Home,
  about: User,
  skills: Cpu,
  projects: FolderKanban,
  experience: Orbit,
  contact: Mail,
}

export function MobileDock() {
  const { activeDestination, navigateTo, capabilities } = useUniverse()

  // Show bottom dock on phone portrait and tablet portrait (e.g. iPad Mini portrait);
  // hide on desktop, tablet landscape, and phone short landscape (where TopNav holds links cleanly).
  const showBottomDock =
    !capabilities.isShortLandscape &&
    (capabilities.isMobile || capabilities.isTabletPortrait)

  if (!showBottomDock) return null

  return (
    <nav
      aria-label="Mobile universe navigation"
      className="pointer-events-auto fixed inset-x-2 bottom-2.5 z-30 flex justify-center"
      style={{
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      <div className="hud-pill grid w-full max-w-lg grid-cols-6 gap-0.5 rounded-2xl border-[#55CFFF]/22 bg-[#0D1420]/90 p-1 shadow-[0_12px_36px_rgba(0,0,0,0.6)]">
        {NAV_DESTINATIONS.map((dest) => {
          const Icon = NAV_ICONS[dest.id]
          const isActive = activeDestination === dest.id
          return (
            <button
              key={dest.id}
              type="button"
              onClick={() => navigateTo(dest.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-0.5 py-2 transition-all active:scale-95 cursor-pointer ${
                isActive
                  ? 'bg-[#1677C8]/85 text-[#F1F5FA] shadow-[0_0_14px_rgba(22,119,200,0.45)]'
                  : 'text-[#9AAABD] hover:bg-[#172438]/70 hover:text-[#F1F5FA]'
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0.5 h-0.5 w-4 rounded-full bg-[#55CFFF]"
                />
              )}
              <Icon className="h-4 w-4 shrink-0" />
              <span className="max-w-full truncate font-display text-[9px] font-medium leading-none tracking-tight sm:text-[10px]">
                {dest.navLabel}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
