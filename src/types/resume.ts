export interface PersonalInfo {
  name: string
  phone: string
  email: string
  github: string
  zhihu: string
  avatar: string
  age: string
  gender: string
  city: string
  workYears: string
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

export interface JobTarget {
  position: string
  city: string
  salary: string
  availability: string
  showSalary: boolean
  showAvailability: boolean
}

export interface Skill {
  id: string
  name: string
  level: number
}

export interface Award {
  id: string
  content: string
}

export interface SectionVisibility {
  jobTarget: boolean
  summary: boolean
  educations: boolean
  workExperiences: boolean
  projects: boolean
  skills: boolean
  awards: boolean
  interests: boolean
}

export interface ResumeData {
  personalInfo: PersonalInfo
  summary: string
  educations: Education[]
  workExperiences: WorkExperience[]
  projects: Project[]
  jobTarget: JobTarget
  skills: Skill[]
  awards: Award[]
  interests: string[]
  sectionVisibility: SectionVisibility
}
