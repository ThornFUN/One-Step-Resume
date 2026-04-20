export interface PersonalInfo {
  name: string
  phone: string
  email: string
  github: string
  zhihu: string
  avatar: string
}

export interface Education {
  id: string
  school: string
  major: string
  degree: string
  startDate: string
  endDate: string
}

export interface WorkExperience {
  id: string
  company: string
  position: string
  startDate: string
  endDate: string
  isCurrent: boolean
  bullets: string[]
}

export interface Project {
  id: string
  name: string
  startDate: string
  endDate: string
  isCurrent: boolean
  tags: string[]
  description: string
}

export interface ResumeData {
  personalInfo: PersonalInfo
  summary: string
  educations: Education[]
  workExperiences: WorkExperience[]
  projects: Project[]
}
