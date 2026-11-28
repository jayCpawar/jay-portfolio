import {
  Briefcase,
  Compass,
  GraduationCap,
  ShieldCheck,
  Target,
} from 'lucide-react'
import profileData from '../../data/profile.json'
import type { ProfileData } from '../../types/portfolio'

const profile = profileData as ProfileData

export function AboutPanel() {
  return (
    <div className="space-y-5">
      {/* Top Identity Summary */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="glass-card rounded-xl p-4 sm:col-span-2">
          <div className="font-mono-hud text-[10px] tracking-widest text-[#55CFFF] uppercase">
            Developer Identity • {profile.location}
          </div>
          <h3 className="mt-1 font-display text-xl font-bold text-[#F1F5FA]">
            {profile.name}
          </h3>
          <p className="text-sm font-medium text-[#9AAABD]">{profile.role}</p>
        </div>

        <div className="glass-card flex flex-col justify-between rounded-xl p-4">
          <div className="flex items-center gap-2 text-[#55CFFF]">
            <Briefcase className="h-4 w-4" />
            <span className="font-mono-hud text-[10px] tracking-widest uppercase">
              Experience
            </span>
          </div>
          <div className="mt-2 font-display text-sm font-semibold text-[#F1F5FA]">
            {profile.experienceSummary}
          </div>
        </div>
      </div>

      {/* Professional Introduction */}
      <div className="rounded-xl border border-[#55CFFF]/20 bg-[#172438]/45 p-4 sm:p-5">
        <div className="mb-2 font-mono-hud text-[10px] tracking-widest text-[#55CFFF] uppercase">
          Professional Summary
        </div>
        <p className="text-xs leading-relaxed text-[#F1F5FA] sm:text-sm">
          {profile.introduction}
        </p>
      </div>

      {/* Education & NCC Leadership */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="glass-card flex flex-col justify-between rounded-xl p-4">
          <div>
            <div className="mb-3 flex items-center gap-2 text-[#8B7CFF]">
              <GraduationCap className="h-4 w-4" />
              <span className="font-mono-hud text-[10px] tracking-widest uppercase">
                Education
              </span>
            </div>
            <div className="space-y-2.5">
              {profile.education.map((edu) => (
                <div
                  key={edu.id}
                  className="flex items-start justify-between gap-2 border-b border-[#9AAABD]/10 pb-2 last:border-b-0 last:pb-0"
                >
                  <div>
                    <h4 className="font-display text-xs font-semibold text-[#F1F5FA] sm:text-sm">
                      {edu.degree}
                    </h4>
                    <p className="text-[11px] text-[#9AAABD]">
                      {edu.institution}
                      {edu.year ? ` • ${edu.year}` : ''}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-md border border-[#8B7CFF]/35 bg-[#8B7CFF]/15 px-2 py-0.5 font-mono-hud text-[10px] text-[#F1F5FA]">
                    {edu.score}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Low-emphasis note for additional language training */}
          {profile.certifications.length > 0 && (
            <div className="mt-3 border-t border-[#9AAABD]/12 pt-2.5 text-[11px] text-[#65758B]">
              {profile.certifications.map((cert) => (
                <div key={cert.id}>
                  Additional Language Coding:{' '}
                  <span className="text-[#9AAABD]">{cert.title}</span> (
                  {cert.provider} • {cert.status})
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Co-Curricular Leadership */}
        <div className="space-y-4">
          {profile.coCurricular.map((item) => (
            <div key={item.id} className="glass-card h-full rounded-xl p-4">
              <div className="mb-2 flex items-center gap-2 text-[#55CFFF]">
                <ShieldCheck className="h-4 w-4" />
                <span className="font-mono-hud text-[10px] tracking-widest uppercase">
                  Co-Curricular Leadership
                </span>
              </div>
              <h4 className="font-display text-xs font-semibold text-[#F1F5FA] sm:text-sm">
                {item.role}
              </h4>
              <p className="text-[11px] text-[#55CFFF]">{item.organization}</p>
              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#9AAABD]">
                {item.highlights.map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#55CFFF]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Technical Interests & Career Goals */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="glass-card rounded-xl p-4">
          <div className="mb-3 flex items-center gap-2 text-[#55CFFF]">
            <Compass className="h-4 w-4" />
            <span className="font-mono-hud text-[10px] tracking-widest uppercase">
              Technical Interests
            </span>
          </div>
          <ul className="space-y-2 text-xs leading-relaxed text-[#9AAABD] sm:text-sm">
            {profile.technicalInterests.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#55CFFF]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-card rounded-xl p-4">
          <div className="mb-3 flex items-center gap-2 text-[#55CFFF]">
            <Target className="h-4 w-4" />
            <span className="font-mono-hud text-[10px] tracking-widest uppercase">
              Career Goals
            </span>
          </div>
          <ul className="space-y-2 text-xs leading-relaxed text-[#9AAABD] sm:text-sm">
            {profile.careerGoals.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1677C8]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Personal Strengths */}
      <div className="glass-card rounded-xl p-4">
        <div className="mb-3 flex items-center gap-2 text-[#55CFFF]">
          <ShieldCheck className="h-4 w-4" />
          <span className="font-mono-hud text-[10px] tracking-widest uppercase">
            Core Strengths
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {profile.strengths.map((strength) => (
            <span
              key={strength}
              className="rounded-lg border border-[#55CFFF]/25 bg-[#0D1420]/75 px-3 py-1.5 font-display text-xs font-medium text-[#F1F5FA]"
            >
              {strength}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
