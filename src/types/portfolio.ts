export const DESTINATION_IDS = [
  'home',
  'about',
  'skills',
  'projects',
  'experience',
  'contact',
] as const

export type DestinationId = (typeof DESTINATION_IDS)[number]

export type SectorId = Exclude<DestinationId, 'home'>

export type DeviceTier = 'desktop' | 'tablet' | 'mobile'

export interface DestinationTextOverride {
  label: string
  navLabel: string
  sectorCode: string
  tagline: string
}

export interface DestinationConfig extends DestinationTextOverride {
  id: DestinationId
  accentHex: string
  position: [number, number, number]
  cameraPosition: [number, number, number]
  cameraTarget: [number, number, number]
  shortcutKey: string
}

export interface HeroData {
  badgeText: string
  name: string
  role: string
  tagline: string
  primaryCta: string
  secondaryCta: string
  desktopHint: string
  mobileHint: string
}

export interface EducationRecord {
  id: string
  degree: string
  institution: string
  score: string
  year?: string
}

export interface CertificationRecord {
  id: string
  title: string
  provider: string
  status: string
}

export interface CoCurricularRecord {
  id: string
  role: string
  organization: string
  highlights: string[]
}

export interface ProfileData {
  name: string
  role: string
  headline: string
  location: string
  experienceSummary: string
  education: EducationRecord[]
  certifications: CertificationRecord[]
  coCurricular: CoCurricularRecord[]
  introduction: string
  technicalInterests: string[]
  careerGoals: string[]
  strengths: string[]
}

export type ProficiencyLevel = 'Core' | 'Working' | 'Familiar'

export interface SkillItem {
  id: string
  name: string
  categoryId: string
  proficiency: ProficiencyLevel
  summary: string
  practicalUsage: string
  tags: string[]
}

export interface SkillCategory {
  id: string
  title: string
  subtitle: string
  accent: 'blue' | 'cyan' | 'purple'
  skills: SkillItem[]
}

export type ProjectStatus = 'Completed' | 'In Development'

export interface ProjectMediaItem {
  type: 'image' | 'video'
  src: string
  alt: string
  caption?: string
  isPlaceholder?: boolean
}

export interface ProjectItem {
  id: string
  title: string
  category: string
  engine: string
  description: string
  thumbnail: string
  thumbnailFallback?: string
  thumbnailIsPlaceholder?: boolean
  technologies: string[]
  features: string[]
  challenges: string[]
  solutions: string[]
  contributions: string[]
  futureImprovements?: string[]
  gallery: ProjectMediaItem[]
  demoUrl: string
  githubUrl: string
  status: ProjectStatus
  featured: boolean
  visible: boolean
  sortOrder: number
}

export interface ExperienceItem {
  id: string
  period: string
  title: string
  organization: string
  location: string
  type: 'Experience' | 'Education' | 'Training' | 'Leadership'
  isPlaceholder?: boolean
  summary: string
  highlights: string[]
  technologies: string[]
}

export interface ContactLinkItem {
  id: 'email' | 'phone' | 'linkedin' | 'github' | 'portfolio'
  label: string
  value: string
  href: string
  copyable: boolean
  isPlaceholder?: boolean
  note?: string
}

export interface ContactData {
  availabilityStatus: string
  availabilityNote: string
  location: string
  resume: {
    label: string
    fileUrl: string
    fileName: string
    isPlaceholder?: boolean
    note?: string
  }
  channels: ContactLinkItem[]
}
