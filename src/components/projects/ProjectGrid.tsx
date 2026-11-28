import { useMemo, useState } from 'react'
import type { ProjectItem, ProjectStatus } from '../../types/portfolio'
import {
  filterProjects,
  getProjectCategories,
  getVisibleProjects,
} from '../../utils/projects'
import { ProjectCard } from './ProjectCard'
import { ProjectFilter } from './ProjectFilter'

interface ProjectGridProps {
  projects: ProjectItem[]
  onSelectProject: (id: string) => void
}

export function ProjectGrid({ projects, onSelectProject }: ProjectGridProps) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedStatus, setSelectedStatus] = useState<'All' | ProjectStatus>(
    'All',
  )

  const visibleProjects = useMemo(
    () => getVisibleProjects(projects),
    [projects],
  )

  const categories = useMemo(
    () => getProjectCategories(visibleProjects),
    [visibleProjects],
  )

  const filteredProjects = useMemo(
    () => filterProjects(visibleProjects, selectedCategory, selectedStatus),
    [visibleProjects, selectedCategory, selectedStatus],
  )

  return (
    <div className="space-y-4">
      <ProjectFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        selectedStatus={selectedStatus}
        onSelectStatus={setSelectedStatus}
        totalCount={filteredProjects.length}
      />

      {filteredProjects.length === 0 ? (
        <div className="rounded-xl border border-[#55CFFF]/15 bg-[#0D1420]/60 p-8 text-center">
          <p className="font-display text-sm font-medium text-[#F1F5FA]">
            No visible projects match the selected filters.
          </p>
          <p className="mt-1 text-xs text-[#65758B]">
            Try resetting the category/status filter or add entries in{' '}
            <code className="text-[#55CFFF]">src/data/projects.json</code>.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      )}
    </div>
  )
}
