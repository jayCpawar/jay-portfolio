import { Cpu, Info, X } from 'lucide-react'
import { useMemo } from 'react'
import { useUniverse } from '../../context/useUniverse'
import skillsData from '../../data/skills.json'
import type {
  ProficiencyLevel,
  SkillCategory,
  SkillItem,
} from '../../types/portfolio'
import { triggerHaptic } from '../../utils/haptics'

const categories = skillsData as SkillCategory[]

const PROFICIENCY_STYLE: Record<ProficiencyLevel, string> = {
  Core: 'border-[#55CFFF]/45 bg-[#55CFFF]/15 text-[#55CFFF]',
  Working: 'border-[#1677C8]/50 bg-[#1677C8]/20 text-[#F1F5FA]',
  Familiar: 'border-[#8B7CFF]/45 bg-[#8B7CFF]/15 text-[#8B7CFF]',
}

const ACCENT_DOT: Record<SkillCategory['accent'], string> = {
  cyan: '#55CFFF',
  blue: '#1677C8',
  purple: '#8B7CFF',
}

export function SkillsPanel() {
  const { selectedSkillId, setSelectedSkillId, capabilities } = useUniverse()

  const allSkills = useMemo<SkillItem[]>(
    () => categories.flatMap((cat) => cat.skills),
    [],
  )

  const activeSkill = useMemo(
    () => allSkills.find((s) => s.id === selectedSkillId) ?? allSkills[0],
    [allSkills, selectedSkillId],
  )

  return (
    <div className="space-y-5">
      {/* Interactive Skill Inspector Card */}
      {activeSkill && (
        <div className="rounded-xl border border-[#55CFFF]/35 bg-[#172438]/75 p-4 shadow-[0_0_24px_rgba(22,119,200,0.16)]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Cpu className="h-4 w-4 text-[#55CFFF]" />
                <span className="font-mono-hud text-[10px] tracking-widest text-[#55CFFF] uppercase">
                  Selected Technology Node
                </span>
                <span
                  className={`rounded-full border px-2 py-0.5 font-mono-hud text-[10px] uppercase ${
                    PROFICIENCY_STYLE[activeSkill.proficiency]
                  }`}
                >
                  {activeSkill.proficiency}
                </span>
              </div>
              <h3 className="mt-1.5 font-display text-lg font-bold text-[#F1F5FA]">
                {activeSkill.name}
              </h3>
            </div>
            {selectedSkillId && (
              <button
                type="button"
                onClick={() => setSelectedSkillId(null)}
                aria-label="Reset skill selection"
                className="rounded-lg p-1 text-[#9AAABD] hover:bg-[#111B2A] hover:text-[#F1F5FA] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <p className="mt-2 text-xs leading-relaxed text-[#F1F5FA] sm:text-sm">
            {activeSkill.summary}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#9AAABD]">
            <span className="font-mono-hud text-[10px] text-[#55CFFF] uppercase">
              Practical Usage:{' '}
            </span>
            {activeSkill.practicalUsage}
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {activeSkill.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-[#9AAABD]/20 bg-[#0D1420]/70 px-2 py-0.5 font-mono-hud text-[10px] text-[#9AAABD]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center gap-2 text-xs text-[#65758B]">
        <Info className="h-3.5 w-3.5 text-[#55CFFF]" />
        <span>
          Click any technology module below to inspect its practical usage.
        </span>
      </div>

      {/* Categorized Technology Nodes */}
      <div className="space-y-4">
        {categories.map((category) => (
          <div key={category.id} className="glass-card rounded-xl p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: ACCENT_DOT[category.accent] }}
                  />
                  <h4 className="font-display text-sm font-semibold text-[#F1F5FA] sm:text-base">
                    {category.title}
                  </h4>
                </div>
                <p className="mt-0.5 text-xs text-[#65758B]">
                  {category.subtitle}
                </p>
              </div>
              <span className="font-mono-hud text-[10px] text-[#65758B]">
                {category.skills.length} MODULES
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => {
                const isSelected = activeSkill?.id === skill.id
                return (
                  <button
                    key={skill.id}
                    type="button"
                    onClick={() => {
                      triggerHaptic('tap', capabilities.prefersReducedMotion)
                      setSelectedSkillId(skill.id)
                    }}
                    className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#55CFFF] bg-[#1677C8]/30 text-[#F1F5FA] shadow-[0_0_12px_rgba(85,207,255,0.22)]'
                        : 'border-[#9AAABD]/18 bg-[#0D1420]/75 text-[#9AAABD] hover:border-[#55CFFF]/45 hover:text-[#F1F5FA]'
                    }`}
                  >
                    <span className="font-display font-medium">
                      {skill.name}
                    </span>
                    <span className="font-mono-hud text-[9px] text-[#65758B] uppercase">
                      {skill.proficiency}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
