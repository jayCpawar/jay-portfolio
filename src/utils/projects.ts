import type { ProjectItem, ProjectStatus } from '../types/portfolio'

export function getVisibleProjects(projects: ProjectItem[]): ProjectItem[] {
  return projects
    .filter((project) => project.visible !== false)
    .slice()
    .sort((a, b) => {
      if (a.featured !== b.featured) {
        return a.featured ? -1 : 1
      }
      return a.sortOrder - b.sortOrder
    })
}

export function getProjectCategories(projects: ProjectItem[]): string[] {
  const categories = new Set<string>()
  for (const project of projects) {
    if (project.category.trim()) {
      categories.add(project.category.trim())
    }
  }
  return ['All', ...Array.from(categories)]
}

export function filterProjects(
  projects: ProjectItem[],
  category: string,
  status: 'All' | ProjectStatus,
): ProjectItem[] {
  return projects.filter((project) => {
    const matchesCategory = category === 'All' || project.category === category
    const matchesStatus = status === 'All' || project.status === status
    return matchesCategory && matchesStatus
  })
}
