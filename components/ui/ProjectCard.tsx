'use client'

import { motion, useMotionValue, useTransform } from 'framer-motion'
import { ExternalLink, ArrowUpRight, Globe } from 'lucide-react'
import Image from 'next/image'
import { Project } from '@/types'
import { GithubIcon } from '@/components/ui/Icons'
import { Tag } from './Tag'

interface ProjectCardProps {
  project: Project
  featured?: boolean
}

function SitePreview({ src, url, title }: { src: string; url?: string; title: string }) {
  return (
    <div className="relative w-full h-40 rounded-t-card overflow-hidden bg-surface border-b border-border-col">
      {/* Browser chrome */}
      <div className="absolute top-0 left-0 right-0 z-10 flex items-center gap-2 px-3 py-2 bg-bg/90 backdrop-blur-sm border-b border-border-col">
        <div className="flex gap-1.5 shrink-0">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
        </div>
        <div className="flex-1 flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-border-col/50 text-text-secondary/60 text-[10px] font-mono truncate">
          <Globe size={9} />
          {url ? url.replace(/^https?:\/\//, '') : title}
        </div>
      </div>
      {/* Static screenshot */}
      <Image
        src={src}
        alt={`Screenshot of ${title}`}
        fill
        className="object-cover object-top pt-8"
        sizes="(max-width: 640px) 100vw, 50vw"
      />
    </div>
  )
}

function NoPreview({ title }: { title: string }) {
  const initials = title
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

  return (
    <div className="relative w-full h-36 rounded-t-card overflow-hidden border-b border-border-col flex items-center justify-center"
      style={{ background: 'linear-gradient(135deg, #1D4ED808 0%, #1D4ED818 100%)' }}
    >
      {/* Dot grid pattern */}
      <div className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'radial-gradient(circle, #1D4ED840 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />
      <div className="relative z-10 flex flex-col items-center gap-2">
        <div className="w-12 h-12 rounded-xl border border-accent/20 bg-accent/10 flex items-center justify-center font-display font-bold text-accent text-lg">
          {initials}
        </div>
        <span className="font-mono text-[10px] text-text-secondary/50 uppercase tracking-widest">Private repo</span>
      </div>
    </div>
  )
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useTransform(y, [-60, 60], [3, -3])
  const rotateY = useTransform(x, [-60, 60], [-3, 3])

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    x.set(e.clientX - rect.left - rect.width / 2)
    y.set(e.clientY - rect.top - rect.height / 2)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.article
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative flex flex-col rounded-card bg-surface border border-border-col transition-all duration-300 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/5 cursor-default overflow-hidden w-full h-full"
    >
      {/* Gradient shine overlay */}
      <div
        className="absolute inset-0 rounded-card opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10"
        style={{ background: 'radial-gradient(circle at 50% 30%, #1D4ED808 0%, transparent 60%)' }}
        aria-hidden="true"
      />

      {/* Featured accent top bar */}
      {featured && (
        <div
          className="absolute top-0 left-0 right-0 h-[2px] rounded-t-card z-20"
          style={{ background: 'linear-gradient(to right, #1D4ED8, #60A5FA, transparent)' }}
          aria-hidden="true"
        />
      )}

      {/* Preview */}
      {project.previewImage ? (
        <SitePreview src={project.previewImage} url={project.liveUrl} title={project.title} />
      ) : (
        <NoPreview title={project.title} />
      )}

      {/* Card body */}
      <div className="relative z-10 flex flex-col gap-4 p-5 flex-1">
        {/* Top row */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            {project.featured && (
              <span className="font-mono text-[10px] text-accent uppercase tracking-widest">
                Featured
              </span>
            )}
            <h3 className="font-display text-base font-semibold text-text-primary leading-snug">
              {project.title}
            </h3>
          </div>
          <div className="shrink-0 w-8 h-8 rounded-btn border border-border-col flex items-center justify-center text-text-secondary group-hover:border-accent/40 group-hover:text-accent transition-all duration-200 mt-0.5">
            <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </div>
        </div>

        <p className="text-text-secondary text-sm leading-relaxed flex-1">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <Tag key={tech} label={tech} />
          ))}
        </div>

        <div className="flex items-center gap-4 pt-1 border-t border-border-col">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} on GitHub`}
              className="flex items-center gap-1.5 text-text-secondary hover:text-accent transition-colors duration-200 text-sm cursor-pointer focus:ring-2 focus:ring-accent rounded"
            >
              <GithubIcon size={14} />
              <span>Code</span>
            </a>
          ) : (
            <span className="flex items-center gap-1.5 text-text-secondary/40 text-sm">
              <GithubIcon size={14} />
              <span>Private</span>
            </span>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} live`}
              className="flex items-center gap-1.5 text-text-secondary hover:text-accent transition-colors duration-200 text-sm cursor-pointer focus:ring-2 focus:ring-accent rounded"
            >
              <ExternalLink size={14} />
              <span>Live</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
