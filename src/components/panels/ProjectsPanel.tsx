import { useMemo } from 'react'
import { useUniverse } from '../../context/useUniverse'
import projectsData from '../../data/projects.json'
import type { ProjectItem } from '../../types/portfolio'
import { ProjectDetails } from '../projects/ProjectDetails'
import { ProjectGrid } from '../projects/ProjectGrid'

const projects = projectsData as ProjectItem[]

export function ProjectsPanel() {
  const { selectedProjectId, setSelectedProjectId } = useUniverse()

  const selectedProject = useMemo(
    () =>
      projects.find(
        (project) =>
          project.id === selectedProjectId && project.visible !== false,
      ) ?? null,
    [selectedProjectId],
  )

  if (selectedProject) {
    return (
      <ProjectDetails
        project={selectedProject}
        onBack={() => setSelectedProjectId(null)}
      />
    )
  }

  return (
    <ProjectGrid
      projects={projects}
      onSelectProject={(id) => setSelectedProjectId(id)}
    />
  )
}
