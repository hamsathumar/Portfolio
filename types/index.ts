export interface Project {
  id: string
  title: string
  description: string
  techStack: string[]
  githubUrl?: string
  liveUrl?: string
  previewImage?: string
  featured: boolean
}

export interface SkillCategory {
  category: string
  icon?: string
  color?: string
  skills: string[]
}

export interface Education {
  degree: string
  institution: string
  location: string
  period: string
  gpa?: string
  coursework?: string[]
}


export interface LearningItem {
  title: string
  context: string
}

export interface SoftSkill {
  icon: string
  title: string
  description: string
  color: string
}

export interface PersonalInfo {
  name: string
  title: string
  tagline: string
  bio: string
  profilePhoto: string
  email: string
  linkedinUrl: string
  githubUrl: string
  whatsappUrl?: string
}
