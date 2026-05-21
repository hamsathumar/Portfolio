import { Project } from '@/types'

export const projects: Project[] = [
  {
    id: 'iconic-youths-website',
    title: 'Iconic Youths — Community Platform',
    description:
      'Full-stack web platform for a youth-driven nonprofit. Replaced a Strapi CMS with a fully custom admin dashboard backed by Neon Postgres — cutting operational cost while adding content workflows (soft-delete, trash, restore), JWT auth with IP-based rate limiting, Vercel Blob image storage, and server-side XSS sanitisation. Statically generates all project detail pages at build time for fast SEO-optimised delivery.',
    techStack: [
      'Next.js 16',
      'TypeScript',
      'Tailwind CSS',
      'Neon Postgres',
      'Drizzle ORM',
      'Vercel Blob',
      'JWT / bcryptjs',
    ],
    githubUrl: '',
    liveUrl: 'https://www.iconicyouth.lk',
    previewImage: '/previews/iconic-youths.png',
    featured: true,
  },
  {
    id: 'iibt-campus-website',
    title: 'IIBT Campus — Institutional Website',
    description:
      'Designed and developed the official website for IIBT Campus, a private higher education institute in Sri Lanka. Built a clean, responsive multi-page site showcasing academic programs, campus facilities, and admissions information — improving the institution\'s online presence and student-facing communication.',
    techStack: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript'],
    githubUrl: '',
    liveUrl: 'https://www.iibtcampus.lk',
    previewImage: '/previews/iibt-campus copy.png',
    featured: false,
  },
]
