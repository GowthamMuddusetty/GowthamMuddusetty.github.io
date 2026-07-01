export interface Stat {
  value: string
  label: string
}

export interface SkillGroup {
  category: string
  items: string[]
}

export interface Experience {
  role: string
  company: string
  companyShort: string
  location: string
  date: string
  current?: boolean
  project: string
  desc: string
  scale: string[]
  points: string[]
  stack: string[]
  achievement?: string
}

export interface Project {
  title: string
  icon: string
  type: string
  desc: string
  tags: string[]
  stack: string[]
  github?: string
  demo?: string
  company?: boolean
  highlights: string[]
  achievement: string
}

export interface Education {
  degree: string
  school: string
  years: string
}

export interface Certification {
  title: string
  org: string
  detail: string
}

export interface Strength {
  title: string
  desc: string
}