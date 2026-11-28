import { Award, Briefcase, GraduationCap, Shield } from 'lucide-react'
import experienceData from '../../data/experience.json'
import type { ExperienceItem } from '../../types/portfolio'

const items = experienceData as ExperienceItem[]

const TYPE_ICON: Record<ExperienceItem['type'], typeof Briefcase> = {
  Experience: Briefcase,
  Education: GraduationCap,
  Training: Award,
  Leadership: Shield,
}

export function ExperiencePanel() {
  return (
    <div className="space-y-5">
      <div className="relative space-y-4 pl-6 before:absolute before:bottom-2 before:left-[9px] before:top-2 before:w-px before:bg-gradient-to-b before:from-[#55CFFF]/60 before:via-[#1677C8]/40 before:to-[#8B7CFF]/30">
        {items.map((item) => {
          const Icon = TYPE_ICON[item.type]
          return (
            <article
              key={item.id}
              className="glass-card relative rounded-xl p-4 sm:p-5"
            >
              {/* Timeline Node Dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[22px] top-5 flex h-4 w-4 items-center justify-center rounded-full border border-[#55CFFF] bg-[#080B12]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#55CFFF]" />
              </span>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Icon className="h-4 w-4 text-[#55CFFF]" />
                  <span className="font-mono-hud text-[11px] text-[#55CFFF] uppercase">
                    {item.type}
                  </span>
                  {item.isPlaceholder && (
                    <span className="rounded-full border border-[#8B7CFF]/45 bg-[#8B7CFF]/15 px-2 py-0.5 font-mono-hud text-[10px] text-[#8B7CFF]">
                      Editable Placeholder
                    </span>
                  )}
                </div>
                <span className="font-mono-hud text-xs text-[#9AAABD]">
                  {item.period}
                </span>
              </div>

              <h3 className="mt-2 font-display text-base font-bold text-[#F1F5FA] sm:text-lg">
                {item.title}
              </h3>
              <p className="text-xs font-medium text-[#9AAABD] sm:text-sm">
                {item.organization} • {item.location}
              </p>

              <p className="mt-2.5 text-xs leading-relaxed text-[#9AAABD] sm:text-sm">
                {item.summary}
              </p>

              {item.highlights.length > 0 && (
                <ul className="mt-3 space-y-1.5 text-xs text-[#9AAABD]">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1677C8]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              )}

              {item.technologies.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#55CFFF]/20 bg-[#0D1420]/70 px-2 py-0.5 font-mono-hud text-[10px] text-[#55CFFF]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </article>
          )
        })}
      </div>
    </div>
  )
}
