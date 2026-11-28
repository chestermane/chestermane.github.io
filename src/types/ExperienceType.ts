export type ExperienceType = {
  id: string
  company: string
  title: string
  startDate: string | null
  endDate: string | null
  current: boolean
  type?: 'contract' | 'full-time' | 'part-time' | 'internship'
  industry: string
  technologies: string[]
  highlights: string[]
}

