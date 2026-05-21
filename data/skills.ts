import { SkillCategory } from '@/types'

export const skills: SkillCategory[] = [
  {
    category: 'Frontend',
    icon: 'Monitor',
    color: '#3B82F6',
    skills: ['Next.js / React', 'HTML & CSS', 'JavaScript / TypeScript', 'Tailwind CSS', 'Framer Motion', 'Figma / UI Design'],
  },
  {
    category: 'Backend',
    icon: 'Server',
    color: '#8B5CF6',
    skills: ['Node.js', 'Python', 'REST APIs', 'Drizzle ORM', 'Neon Postgres'],
  },
  {
    category: 'Tools & Workflow',
    icon: 'Wrench',
    color: '#10B981',
    skills: ['Git & GitHub', 'Vercel', 'JWT / Auth', 'Vercel Blob'],
  },
]
