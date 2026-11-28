import type { ProjectStatus } from '../../types/portfolio'

interface ProjectFilterProps {
  categories: string[]
  selectedCategory: string
  onSelectCategory: (category: string) => void
  selectedStatus: 'All' | ProjectStatus
  onSelectStatus: (status: 'All' | ProjectStatus) => void
  totalCount: number
}

const STATUS_OPTIONS: ('All' | ProjectStatus)[] = [
  'All',
  'Completed',
  'In Development',
]

export function ProjectFilter({
  categories,
  selectedCategory,
  onSelectCategory,
  selectedStatus,
  onSelectStatus,
  totalCount,
}: ProjectFilterProps) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-[#55CFFF]/15 bg-[#0D1420]/70 p-3.5 sm:flex-row sm:items-center sm:justify-between">
      <div
        className="flex flex-wrap items-center gap-1.5"
        role="group"
        aria-label="Filter by category"
      >
        {categories.map((cat) => {
          const active = selectedCategory === cat
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className={`rounded-lg px-2.5 py-1 font-display text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? 'bg-[#1677C8] text-[#F1F5FA]'
                  : 'bg-[#172438]/60 text-[#9AAABD] hover:text-[#F1F5FA]'
              }`}
            >
              {cat}
            </button>
          )
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
        <div
          className="flex items-center gap-1"
          role="group"
          aria-label="Filter by status"
        >
          {STATUS_OPTIONS.map((status) => {
            const active = selectedStatus === status
            return (
              <button
                key={status}
                type="button"
                onClick={() => onSelectStatus(status)}
                className={`rounded-md border px-2 py-1 font-mono-hud text-[10px] transition-colors cursor-pointer ${
                  active
                    ? 'border-[#55CFFF]/60 bg-[#55CFFF]/15 text-[#55CFFF]'
                    : 'border-transparent bg-[#172438]/50 text-[#65758B] hover:text-[#9AAABD]'
                }`}
              >
                {status}
              </button>
            )
          })}
        </div>

        <span className="font-mono-hud text-[10px] text-[#65758B]">
          {totalCount} {totalCount === 1 ? 'PROJECT' : 'PROJECTS'}
        </span>
      </div>
    </div>
  )
}
