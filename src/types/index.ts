export interface Project {
  id: number
  title: string
  category: string
  overview: string
  challenges: string[]
  technologies: string[]
  engineeringDecisions?: string
  outcome: string
  images?: {
    col1Image1: string
    col1Image2: string
    col2Image: string
  }
  liveUrl?: string
  githubUrl?: string
}

export interface SkillCategory {
  id: string
  title: string
  icon: string
  description: string
  technologies: string[]
}

export interface SkillMatrixItem {
  title: string
  skills: string[]
  level: 'Comfortable' | 'Advanced' | 'Learning' | 'Exploring'
}

export interface Specialization {
  title: string
  description: string
  icon: string
}

export interface Experience {
  title: string
  description: string
  highlights?: string[]
  workedWith?: string[]
  mention?: string
}

export interface Education {
  degree: string
  university: string
  years: string
  status: string
  description: string
}

export interface SocialLink {
  platform: string
  url: string
  icon: string
}

export interface NavigationItem {
  label: string
  href: string
}
