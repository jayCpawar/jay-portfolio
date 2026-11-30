import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  GitBranch,
  ImageOff,
  Play,
  Wrench,
  X,
} from 'lucide-react'
import { useState } from 'react'
import type { ProjectItem } from '../../types/portfolio'

interface ProjectDetailsProps {
  project: ProjectItem
  onBack: () => void
}

function DetailListSection({
  title,
  items,
  accentColor = '#55CFFF',
}: {
  title: string
  items: string[]
  accentColor?: string
}) {
  if (!items || items.length === 0) return null

  return (
    <div className="glass-card rounded-xl p-4">
      <h4
        className="mb-2.5 font-mono-hud text-[10px] tracking-widest uppercase"
        style={{ color: accentColor }}
      >
        {title}
      </h4>
      <ul className="space-y-1.5 text-xs leading-relaxed text-[#9AAABD] sm:text-sm">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <CheckCircle2
              className="mt-0.5 h-3.5 w-3.5 shrink-0"
              style={{ color: accentColor }}
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ProjectDetails({ project, onBack }: ProjectDetailsProps) {
  // Progressive preview fallback keyed by project.id: animated GIF -> backup SVG -> missing state
  const [coverStage, setCoverStage] = useState<{
    id: string
    stage: 'primary' | 'fallback' | 'none'
  }>({ id: project.id, stage: 'primary' })
  const [playingInline, setPlayingInline] = useState(false)

  const currentStage =
    coverStage.id === project.id ? coverStage.stage : 'primary'
  const activeCoverSrc =
    currentStage === 'primary'
      ? project.thumbnail || project.thumbnailFallback || ''
      : currentStage === 'fallback'
        ? project.thumbnailFallback || ''
        : ''

  const handleCoverError = () => {
    if (
      currentStage === 'primary' &&
      project.thumbnail &&
      project.thumbnailFallback &&
      project.thumbnailFallback !== project.thumbnail
    ) {
      setCoverStage({ id: project.id, stage: 'fallback' })
    } else {
      setCoverStage({ id: project.id, stage: 'none' })
    }
  }

  const hasDemo = Boolean(project.demoUrl && project.demoUrl.trim() !== '')
  const hasGithub = Boolean(
    project.githubUrl && project.githubUrl.trim() !== '',
  )

  return (
    <div className="space-y-5">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 rounded-lg border border-[#55CFFF]/25 bg-[#0D1420]/80 px-3 py-1.5 font-mono-hud text-xs text-[#9AAABD] transition-colors hover:border-[#55CFFF]/55 hover:text-[#F1F5FA] cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5 text-[#55CFFF]" />
        <span>All Projects</span>
      </button>

      {/* Cover Image */}
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#55CFFF]/20 bg-[#080B12]">
        {activeCoverSrc ? (
          <img
            src={activeCoverSrc}
            alt={`${project.title} cover`}
            onError={handleCoverError}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#65758B]">
            <ImageOff className="h-7 w-7 text-[#55CFFF]/60" />
            <span className="font-mono-hud text-xs">Cover asset not found</span>
          </div>
        )}

        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <span className="rounded-md border border-[#55CFFF]/40 bg-[#080B12]/85 px-2.5 py-1 font-mono-hud text-[10px] text-[#55CFFF]">
            {project.status}
          </span>
          {project.thumbnailIsPlaceholder && (
            <span className="rounded-md border border-[#8B7CFF]/45 bg-[#080B12]/85 px-2.5 py-1 font-mono-hud text-[10px] text-[#8B7CFF]">
              Placeholder Visual — Replace with real screenshot
            </span>
          )}
        </div>
      </div>

      {/* Header Info */}
      <div>
        <div className="flex flex-wrap items-center gap-2 font-mono-hud text-[11px] text-[#55CFFF] uppercase">
          <span>{project.category}</span>
          <span className="text-[#65758B]">•</span>
          <span>{project.engine}</span>
        </div>
        <h3 className="mt-1 font-display text-2xl font-bold text-[#F1F5FA]">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#9AAABD]">
          {project.description}
        </p>
      </div>

      {/* Technologies */}
      {project.technologies.length > 0 && (
        <div>
          <div className="mb-2 flex items-center gap-1.5 font-mono-hud text-[10px] tracking-widest text-[#65758B] uppercase">
            <Wrench className="h-3.5 w-3.5 text-[#55CFFF]" />
            <span>Technologies Used</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-[#55CFFF]/25 bg-[#172438]/75 px-3 py-1 font-mono-hud text-xs text-[#F1F5FA]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Optional Detail Sections (Automatically hidden when empty) */}
      <div className="space-y-3">
        <DetailListSection
          title="Features Implemented"
          items={project.features}
          accentColor="#55CFFF"
        />
        <DetailListSection
          title="Individual Contributions"
          items={project.contributions}
          accentColor="#1677C8"
        />
        <DetailListSection
          title="Technical Challenges"
          items={project.challenges}
          accentColor="#8B7CFF"
        />
        <DetailListSection
          title="Solutions"
          items={project.solutions}
          accentColor="#55CFFF"
        />
        <DetailListSection
          title="Future Improvements"
          items={project.futureImprovements ?? []}
          accentColor="#8B7CFF"
        />
      </div>

      {/* Gallery (Hidden when empty) */}
      {project.gallery && project.gallery.length > 0 && (
        <div className="space-y-2.5">
          <h4 className="font-mono-hud text-[10px] tracking-widest text-[#55CFFF] uppercase">
            Media Gallery
          </h4>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {project.gallery.map((media, idx) => (
              <figure
                key={`${media.src}-${idx}`}
                className="overflow-hidden rounded-xl border border-[#55CFFF]/20 bg-[#0D1420]"
              >
                {media.type === 'video' ? (
                  <video
                    src={media.src}
                    controls
                    preload="metadata"
                    className="aspect-video w-full object-cover"
                  />
                ) : (
                  <img
                    src={media.src}
                    alt={media.alt}
                    loading="lazy"
                    className="aspect-video w-full object-cover"
                  />
                )}
                {media.caption && (
                  <figcaption className="px-3 py-2 text-xs text-[#9AAABD]">
                    {media.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </div>
      )}

      {/* Inline WebGL Player */}
      {hasDemo && playingInline && (
        <div className="space-y-2 rounded-xl border border-[#55CFFF]/40 bg-[#050812] p-2.5">
          <div className="flex items-center justify-between px-1">
            <span className="font-mono-hud text-[11px] text-[#55CFFF] uppercase">
              Live WebGL Session
            </span>
            <button
              type="button"
              onClick={() => setPlayingInline(false)}
              className="inline-flex items-center gap-1 rounded-md border border-[#55CFFF]/30 bg-[#111B2A] px-2.5 py-1 font-mono-hud text-[10px] text-[#F1F5FA] hover:border-[#55CFFF] cursor-pointer"
            >
              <X className="h-3 w-3" />
              <span>Close Game</span>
            </button>
          </div>
          <iframe
            src={project.demoUrl}
            title={`${project.title} WebGL`}
            allowFullScreen
            className="aspect-video w-full rounded-lg border border-[#55CFFF]/20 bg-[#050814]"
          />
        </div>
      )}

      {/* Action Links (Hidden when empty) */}
      {(hasDemo || hasGithub) && (
        <div className="flex flex-wrap gap-3 pt-1">
          {hasDemo && (
            <>
              <button
                type="button"
                onClick={() => setPlayingInline((v) => !v)}
                className="glow-accent inline-flex items-center gap-2 rounded-xl bg-[#1677C8] px-4 py-2 font-display text-xs font-semibold text-[#F1F5FA] uppercase transition-colors hover:bg-[#1b85de] cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>{playingInline ? 'Hide Game' : 'Play Inline'}</span>
              </button>
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setPlayingInline(false)}
                className="inline-flex items-center gap-2 rounded-xl border border-[#55CFFF]/40 bg-[#172438] px-4 py-2 font-display text-xs font-semibold text-[#F1F5FA] uppercase transition-colors hover:border-[#55CFFF]"
              >
                <span>Play Fullscreen Tab</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#55CFFF]" />
              </a>
            </>
          )}
          {hasGithub && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#55CFFF]/30 bg-[#172438] px-4 py-2 font-display text-xs font-semibold text-[#F1F5FA] uppercase transition-colors hover:border-[#55CFFF]"
            >
              <GitBranch className="h-3.5 w-3.5 text-[#55CFFF]" />
              <span>Source Code</span>
            </a>
          )}
        </div>
      )}
    </div>
  )
}
