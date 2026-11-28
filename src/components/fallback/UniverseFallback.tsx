import { Compass, Cpu, FolderKanban, Mail, Orbit, User } from 'lucide-react'
import { SECTOR_LIST } from '../../config/destinations'
import { useUniverse } from '../../context/useUniverse'
import type { SectorId } from '../../types/portfolio'

const SECTOR_ICONS: Record<SectorId, typeof User> = {
  about: User,
  skills: Cpu,
  projects: FolderKanban,
  experience: Orbit,
  contact: Mail,
}

export function UniverseFallback({ reason }: { reason?: string }) {
  const { navigateTo, activeDestination } = useUniverse()

  return (
    <div className="space-grid-bg relative flex h-full w-full items-center justify-center overflow-hidden bg-[#080B12] p-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(22,119,200,0.16),transparent_60%)]" />
      <div className="relative z-10 flex max-w-3xl flex-col items-center gap-6 text-center">
        <div className="hud-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs text-[#9AAABD]">
          <Compass className="h-3.5 w-3.5 text-[#55CFFF]" />
          <span className="font-mono-hud uppercase tracking-wider">
            {reason ?? '2D Mission Control Mode Active'}
          </span>
        </div>

        <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
          {SECTOR_LIST.map((sector) => {
            const Icon = SECTOR_ICONS[sector.id as SectorId]
            const isActive = activeDestination === sector.id
            return (
              <button
                key={sector.id}
                type="button"
                onClick={() => navigateTo(sector.id)}
                className={`glass-card flex flex-col items-start gap-2 rounded-xl p-4 text-left cursor-pointer ${
                  isActive ? 'border-[#55CFFF]' : ''
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <Icon
                    className="h-4 w-4"
                    style={{ color: sector.accentHex }}
                  />
                  <span className="font-mono-hud text-[10px] text-[#65758B]">
                    {sector.sectorCode}
                  </span>
                </div>
                <div className="font-display text-sm font-medium text-[#F1F5FA]">
                  {sector.label}
                </div>
                <p className="text-xs leading-relaxed text-[#9AAABD]">
                  {sector.tagline}
                </p>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
