# Hamsath Umar — Portfolio Website Blueprint v2
### Validated & Revised — Production-Grade Specification

---

## 1. Project Overview

A single-page personal portfolio website targeting internship and job applications.
Designed to be clean, minimal, fast, and maintainable long-term.

**Core principles:**
- All content lives in one place (`/data`) — never hardcoded inside components
- Every component is typed with TypeScript interfaces
- Design tokens are defined once in `tailwind.config.ts` — never repeated inline
- Zero ambiguity for Claude Code — every decision is pre-made in this file

---

## 2. Tech Stack (Locked)

| Layer | Choice | Reason |
|---|---|---|
| Framework | Next.js 14 (App Router) | Familiar, Vercel-native, SSG support |
| Language | TypeScript (strict mode) | Type safety, fewer runtime bugs |
| Styling | Tailwind CSS v3 | Utility-first, dark mode via `class` strategy |
| Theme | `next-themes` | SSR-safe dark/light toggle |
| Animation | Framer Motion only | Consistent, no mixing with Tailwind animate |
| Icons | `lucide-react` | Lightweight, tree-shakable |
| Deployment | Vercel | Free tier, zero config with Next.js |

> **No shadcn, no MUI, no Chakra.** Pure Tailwind + custom components only.
> **No `animate-` Tailwind utilities** — Framer Motion handles all animation.

---

## 3. Design Tokens (Define Once, Use Everywhere)

These go into `tailwind.config.ts` under `theme.extend`. Claude Code must not invent colors outside this palette.

### Color Palette

```ts
colors: {
  background: {
    light: '#F9F9F7',   // warm off-white, not pure white
    dark:  '#0C0C0C',   // near-black
  },
  surface: {
    light: '#FFFFFF',   // card backgrounds in light mode
    dark:  '#161616',   // card backgrounds in dark mode
  },
  border: {
    light: '#E5E5E0',
    dark:  '#2A2A2A',
  },
  text: {
    primary: {
      light: '#111111',
      dark:  '#F0F0EE',
    },
    secondary: {
      light: '#555550',
      dark:  '#A0A09A',
    },
  },
  accent: '#1D4ED8',      // blue — used for links, CTA, hover states
  accentHover: '#1E40AF', // darker blue on hover
}
```

### Typography

```ts
fontFamily: {
  display: ['Syne', 'sans-serif'],   // headings — geometric, modern, minimal
  body:    ['Outfit', 'sans-serif'], // body — clean, readable, contemporary
  mono:    ['JetBrains Mono', 'monospace'], // code/tech tags
}
```

> **Why Syne + Outfit:** Syne is architectural and confident without being decorative.
> Outfit is neutral and highly legible. Both are free on Google Fonts.
> This pairing is intentional for the "minimal but not boring" aesthetic.
> Do NOT substitute with Inter, Roboto, or system fonts.

### Spacing Scale (use these, nothing else)

```ts
spacing: {
  section: '6rem',   // vertical padding between sections
  container: '1.5rem', // horizontal padding on mobile
}
```

### Border Radius

```ts
borderRadius: {
  card: '0.75rem',  // all cards
  tag:  '0.25rem',  // tech stack tags
  btn:  '0.375rem', // buttons
}
```

---

## 4. Tailwind Configuration

`tailwind.config.ts` must include:

```ts
import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',  // REQUIRED — do not use 'media'
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './data/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      // paste all tokens from Section 3 here
    }
  },
  plugins: [],
}

export default config
```

---

## 5. Folder Structure (Complete & Final)

```
hamsath-portfolio/
│
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout — fonts, ThemeProvider, metadata
│   ├── page.tsx                  # Single page — imports all sections in order
│   ├── globals.css               # Tailwind directives + base resets only
│   ├── robots.ts                 # Auto-generates robots.txt
│   └── sitemap.ts                # Auto-generates sitemap.xml
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx            # Sticky nav — scroll links + ThemeToggle
│   │   ├── Footer.tsx            # Minimal footer — copyright line
│   │   └── ThemeToggle.tsx       # Sun/Moon icon button
│   │
│   ├── sections/
│   │   ├── Hero.tsx              # Section 1
│   │   ├── About.tsx             # Section 2
│   │   ├── Skills.tsx            # Section 3
│   │   ├── Education.tsx         # Section 4
│   │   ├── Projects.tsx          # Section 5
│   │   ├── CurrentlyLearning.tsx # Section 6
│   │   ├── Certifications.tsx    # Section 7
│   │   └── Contact.tsx           # Section 8
│   │
│   └── ui/
│       ├── SectionWrapper.tsx    # Reusable section container with consistent padding
│       ├── SectionHeading.tsx    # Reusable h2 heading with consistent style
│       ├── ProjectCard.tsx       # Single project card — used inside Projects.tsx
│       ├── SkillCard.tsx         # Single skill category card — used inside Skills.tsx
│       ├── CertCard.tsx          # Single certification row
│       └── Tag.tsx               # Tech stack pill/tag — used in ProjectCard
│
├── data/                         # SINGLE SOURCE OF TRUTH — all content lives here
│   ├── personal.ts               # Name, bio, tagline, contact links, photo path
│   ├── skills.ts                 # Skills grouped by category
│   ├── education.ts              # Degree, institution, period, coursework
│   ├── projects.ts               # All project entries
│   ├── certifications.ts         # All certifications
│   └── currently-learning.ts     # Current learning items
│
├── types/
│   └── index.ts                  # All TypeScript interfaces — defined once
│
├── public/
│   ├── profile.jpg               # Profile photo — replace before launch
│   └── og-image.png              # Open Graph image for social sharing (1200x630px)
│
├── lib/
│   └── utils.ts                  # cn() helper for conditional classNames
│
├── tailwind.config.ts            # Design tokens — Section 3 above
├── next.config.ts                # Next.js config
├── tsconfig.json                 # TypeScript strict mode
└── .env.local                    # Environment variables (if needed later)
```

---

## 6. TypeScript Interfaces (`/types/index.ts`)

Claude Code must define ALL interfaces here before writing any component.

```ts
export interface Project {
  id: string
  title: string
  description: string
  techStack: string[]
  githubUrl?: string
  liveUrl?: string
  featured: boolean
}

export interface SkillCategory {
  category: 'Frontend' | 'Backend' | 'Tools'
  skills: string[]
}

export interface Education {
  degree: string
  institution: string
  location: string
  period: string
  coursework?: string[]
}

export interface Certification {
  name: string
  issuer: string
  year: number
  url?: string
}

export interface LearningItem {
  title: string
  context: string  // e.g. "University module" or "Self-study"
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
}
```

---

## 7. Data Layer (`/data/`)

### `personal.ts`
```ts
import { PersonalInfo } from '@/types'

export const personal: PersonalInfo = {
  name: 'Hamsath Umar',
  title: 'BSc (Hons) Industrial Information Technology',
  tagline: 'Undergraduate in Industrial IT — building real solutions for real problems',
  bio: "I'm a second-year undergraduate in Industrial Information Technology at Uva Wellassa University of Sri Lanka. I don't wait until I feel ready — I step into things, figure them out, and ship them. I've built and deployed a full-stack production system, led digital operations across two organizations, and I'm still exploring where I fit in tech. What stays consistent is how I work: show up, learn fast, and build things that actually matter.",
  profilePhoto: '/profile.jpg',
  email: 'YOUR_EMAIL@example.com',         // replace before launch
  linkedinUrl: 'https://linkedin.com/in/YOUR_HANDLE', // replace before launch
  githubUrl: 'https://github.com/YOUR_HANDLE',         // replace before launch
}
```

### `skills.ts`
```ts
import { SkillCategory } from '@/types'

export const skills: SkillCategory[] = [
  {
    category: 'Frontend',
    skills: ['Next.js / React', 'HTML, CSS, JavaScript', 'Tailwind CSS', 'Figma / UI Design'],
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Python'],
  },
  {
    category: 'Tools',
    skills: ['Git & GitHub'],
  },
]
```

### `education.ts`
```ts
import { Education } from '@/types'

export const education: Education[] = [
  {
    degree: 'BSc (Hons) in Industrial Information Technology',
    institution: 'Uva Wellassa University of Sri Lanka',
    location: 'Badulla, Sri Lanka',
    period: '2024 — Present',
    coursework: [
      'Operational Research',
      'Web Application Development',
      'Operating Systems',
      'IT Project Management',
      'Principles of Marketing',
      'Management Accountancy',
      'Rapid Application Development',
    ],
  },
]
```

### `projects.ts`
```ts
import { Project } from '@/types'

export const projects: Project[] = [
  {
    id: 'srayz-driving-school',
    title: 'SRAYZ Driving School Website',
    description:
      'Full-stack production website for a driving school. Handled everything from requirements gathering to live deployment — including a custom CMS for managing content without a developer.',
    techStack: ['Next.js', 'Node.js', 'Tailwind CSS', 'PostgreSQL'],
    githubUrl: '',   // fill in
    liveUrl: '',     // fill in
    featured: true,
  },
  // add more projects here as you build them
]
```

### `certifications.ts`
```ts
import { Certification } from '@/types'

export const certifications: Certification[] = [
  // example:
  // { name: 'Certificate Name', issuer: 'Issuing Body', year: 2024, url: '' }
]
```

### `currently-learning.ts`
```ts
import { LearningItem } from '@/types'

export const currentlyLearning: LearningItem[] = [
  { title: 'Rapid Application Development', context: 'University module' },
  { title: 'IT Project Management', context: 'University module' },
  { title: 'Backend architecture & data systems', context: 'Self-study' },
]
```

---

## 8. Key Component Specs

### `app/layout.tsx`
- Import Syne and Outfit from `next/font/google`
- Wrap children in `<ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>`
- Add `suppressHydrationWarning` to `<html>` tag — **required** to prevent hydration mismatch with next-themes
- Set `lang="en"` on `<html>`
- Apply font variables to `<body>` via `className`

### `app/page.tsx`
- Import all section components
- Render in order: `<Navbar />`, `<Hero />`, `<About />`, `<Skills />`, `<Education />`, `<Projects />`, `<CurrentlyLearning />`, `<Certifications />`, `<Contact />`, `<Footer />`
- Each section must have a matching `id` prop for scroll navigation

### `components/layout/Navbar.tsx`
- Sticky (`position: sticky, top: 0`)
- Background: blurred backdrop (`backdrop-blur-md`) with slight opacity — not fully opaque
- Nav links: Hero, About, Skills, Projects, Contact — smooth scroll on click
- ThemeToggle on the right
- On mobile: collapse to hamburger menu

### `components/ui/SectionWrapper.tsx`
```tsx
// Reusable wrapper — every section must use this
// Props: id (string), children (ReactNode)
// Applies: consistent vertical padding, max-width container, centered
```

### `components/layout/ThemeToggle.tsx`
- Use `useTheme()` from `next-themes`
- Show Sun icon in dark mode, Moon icon in light mode
- Use `lucide-react` for icons: `Sun`, `Moon`
- Add `aria-label="Toggle theme"` for accessibility

### `components/ui/ProjectCard.tsx`
- Props: `Project` interface
- Show: title, description, tech stack tags (`<Tag />`), GitHub icon link, live link (if exists)
- Hover: subtle border color change + slight lift (`translateY(-2px)`)
- If `liveUrl` is empty, do not render the live link button

---

## 9. SEO & Metadata (`app/layout.tsx`)

```ts
export const metadata: Metadata = {
  title: 'Hamsath Umar — Industrial IT Undergraduate',
  description:
    'Portfolio of Hamsath Umar — BSc Industrial Information Technology student at Uva Wellassa University. Building real solutions through full-stack development.',
  openGraph: {
    title: 'Hamsath Umar — Portfolio',
    description: 'Building real solutions for real problems.',
    url: 'https://hamsath.vercel.app', // update with actual URL
    siteName: 'Hamsath Umar',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hamsath Umar — Portfolio',
    description: 'Building real solutions for real problems.',
    images: ['/og-image.png'],
  },
}
```

---

## 10. Accessibility Requirements

Every component must follow these rules — no exceptions:

- All images must have descriptive `alt` text
- Profile photo: `alt="Hamsath Umar profile photo"`
- All icon-only buttons must have `aria-label`
- Navbar links must be `<a>` or `<button>` — never `<div onClick>`
- Color contrast must meet WCAG AA — accent blue `#1D4ED8` on white passes
- Focus states must be visible — add `focus:ring-2 focus:ring-accent` to all interactive elements
- Section headings must follow hierarchy: one `<h1>` in Hero, all section titles `<h2>`

---

## 11. Performance Requirements

- No images without `next/image` — always use `<Image />` component
- Profile photo: set `width={200}` `height={200}` `priority={true}` (above the fold)
- All other images: set `loading="lazy"`
- Framer Motion: use dynamic import with `ssr: false` to avoid bundle bloat
- No unused dependencies — install only what's listed in Section 2

---

## 12. Animation Spec (Framer Motion)

Use a single reusable `fadeInUp` variant across all sections:

```ts
// lib/animations.ts
export const fadeInUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export const staggerContainer = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.1 } },
}
```

- Wrap each section's content in `<motion.div variants={staggerContainer}>`
- Wrap each card/item in `<motion.div variants={fadeInUp}>`
- Use `whileInView` with `viewport={{ once: true }}` — animate once, not every scroll

---

## 13. `robots.ts` and `sitemap.ts`

### `app/robots.ts`
```ts
export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://hamsath.vercel.app/sitemap.xml',
  }
}
```

### `app/sitemap.ts`
```ts
export default function sitemap() {
  return [
    {
      url: 'https://hamsath.vercel.app',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
```

> Update the domain in both files after Vercel deployment.

---

## 14. Google Fonts Setup (`app/layout.tsx`)

```ts
import { Syne, Outfit, JetBrains_Mono } from 'next/font/google'

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '600', '700', '800'],
})

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['300', '400', '500'],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500'],
})
```

Apply all three variables to `<body className={`${syne.variable} ${outfit.variable} ${jetbrainsMono.variable}`}>`.

---

## 15. Installation Commands (Exact)

Claude Code must run these in order:

```bash
npx create-next-app@latest hamsath-portfolio --typescript --tailwind --app --src-dir=false --import-alias="@/*"
cd hamsath-portfolio
npm install framer-motion next-themes lucide-react
```

No other packages needed.

---

## 16. Pre-Launch Checklist

### Content
- [ ] Replace `YOUR_EMAIL@example.com` in `data/personal.ts`
- [ ] Replace LinkedIn URL in `data/personal.ts`
- [ ] Replace GitHub URL in `data/personal.ts`
- [ ] Add real profile photo at `public/profile.jpg` (min 400x400px, square crop)
- [ ] Add OG image at `public/og-image.png` (exactly 1200x630px)
- [ ] Fill in `data/certifications.ts`
- [ ] Add GitHub + live links to projects in `data/projects.ts`
- [ ] Update domain in `app/robots.ts` and `app/sitemap.ts` after Vercel deployment

### Technical
- [ ] Run `npm run build` locally — zero errors before deploying
- [ ] Test light/dark toggle — no flash of wrong theme on load
- [ ] Test on mobile (375px) — all sections readable, nav collapses correctly
- [ ] Test on tablet (768px) and desktop (1280px)
- [ ] Check all external links open in new tab (`target="_blank" rel="noopener noreferrer"`)
- [ ] Verify no hydration warnings in browser console

---

## 17. How to Hand This to Claude Code

Open Claude Code in your terminal inside the project root and start with this prompt:

```
Read portfolio-blueprint-v2.md carefully from start to finish before writing any code.
Then follow this exact order:
1. Run the installation commands from Section 15
2. Create the folder structure from Section 5
3. Define all TypeScript interfaces in /types/index.ts (Section 6)
4. Populate all data files in /data/ (Section 7)
5. Set up tailwind.config.ts with all design tokens (Section 3 & 4)
6. Set up app/layout.tsx with fonts, ThemeProvider, and metadata (Sections 9 & 14)
7. Build UI components in /components/ui/ first (Section 8)
8. Build layout components in /components/layout/
9. Build each section component in /components/sections/ in order
10. Wire everything in app/page.tsx
11. Add animations using lib/animations.ts (Section 12)
12. Add robots.ts and sitemap.ts (Section 13)
Do not skip steps. Do not deviate from the design tokens.
```

---

*v2 — Revised and validated. All ambiguity removed. Ready for Claude Code.*
