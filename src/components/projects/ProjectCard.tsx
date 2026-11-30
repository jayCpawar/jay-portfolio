import { ArrowUpRight, ImageOff, Play, Sparkles } from 'lucide-react'
import { useState } from 'react'
import type { ProjectItem } from '../../types/portfolio'
import { triggerHaptic } from '../../utils/haptics'

interface ProjectCardProps {
  project: ProjectItem
  onSelect: (id: string) => void
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  // Progressive preview fallback: animated GIF -> backup SVG -> unavailable state
  const [imageStage, setImageStage] = useState<'primary' | 'fallback' | 'none'>(
    'primary',
  )

  const activeSrc =
    imageStage === 'primary'
      ? project.thumbnail || project.thumbnailFallback || ''
      : imageStage === 'fallback'
        ? project.thumbnailFallback || ''
        : ''

  const handleImageError = () => {
    if (
      imageStage === 'primary' &&
      project.thumbnail &&
      project.thumbnailFallback &&
      project.thumbnailFallback !== project.thumbnail
    ) {
      setImageStage('fallback')
    } else {
      setImageStage('none')
    }
  }

  const handleSelect = () => {
    triggerHaptic('tap')
    onSelect(project.id)
  }

  return (
    <article className="glass-card group flex flex-col overflow-hidden rounded-xl">
      {/* Cover Visual */}
      <button
        type="button"
        onClick={handleSelect}
        className="relative aspect-video w-full overflow-hidden bg-[#080B12] text-left cursor-pointer"
        aria-label={`Inspect ${project.title} details`}
      >
        {activeSrc ? (
          <img
            src={activeSrc}
            alt={`${project.title} preview`}
            loading="lazy"
            onError={handleImageError}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#0D1420] text-[#65758B]">
            <ImageOff className="h-6 w-6 text-[#55CFFF]/60" />
            <span className="font-mono-hud text-[10px] uppercase">
              Preview Unavailable
            </span>
          </div>
        )}

        {/* Top Badges */}
        <div className="pointer-events-none absolute inset-x-2.5 top-2.5 flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1">
            {project.featured && (
              <span className="inline-flex items-center gap-1 rounded-md border border-[#55CFFF]/50 bg-[#080B12]/85 px-1.5 py-0.5 font-mono-hud text-[9px] text-[#55CFFF] backdrop-blur-sm">
                <Sparkles className="h-2.5 w-2.5" />
                Featured
              </span>
            )}
            {project.thumbnailIsPlaceholder && (
              <span className="rounded-md border border-[#8B7CFF]/45 bg-[#080B12]/85 px-1.5 py-0.5 font-mono-hud text-[9px] text-[#8B7CFF] backdrop-blur-sm">
                Placeholder Visual
              </span>
            )}
          </div>

          <span
            className={`shrink-0 rounded-md border px-1.5 py-0.5 font-mono-hud text-[9px] backdrop-blur-sm ${
              project.status === 'Completed'
                ? 'border-[#55CFFF]/40 bg-[#080B12]/85 text-[#55CFFF]'
                : 'border-[#8B7CFF]/45 bg-[#080B12]/85 text-[#8B7CFF]'
            }`}
          >
            {project.status}
          </span>
        </div>
      </button>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
        <div>
          <div className="flex items-center justify-between gap-2 font-mono-hud text-[10px] text-[#65758B] uppercase">
            <span>{project.category}</span>
            <span className="text-[#55CFFF]">{project.engine}</span>
          </div>

          <h3 className="mt-1 font-display text-lg font-bold text-[#F1F5FA]">
            {project.title}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[#9AAABD] sm:text-sm">
            {project.description}
          </p>
        </div>

        <div className="space-y-3 pt-1">
          {project.technologies.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[#55CFFF]/20 bg-[#0D1420]/75 px-2 py-0.5 font-mono-hud text-[10px] text-[#9AAABD]"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          <div className="flex gap-2">
            {project.demoUrl && project.demoUrl.trim() !== '' && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glow-accent inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#1677C8] px-3 py-2 font-display text-xs font-semibold text-[#F1F5FA] transition-colors hover:bg-[#1b85de]"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Play Game</span>
              </a>
            )}
            <button
              type="button"
              onClick={handleSelect}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#55CFFF]/25 bg-[#111B2A] px-3 py-2 font-display text-xs font-medium text-[#F1F5FA] transition-colors hover:border-[#55CFFF] hover:bg-[#1677C8]/30 cursor-pointer"
            >
              <span>Inspect</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#55CFFF]" />
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
