'use client'

import { motion, useMotionValue, useTransform } from 'framer-motion'
import { Monitor, Server, Wrench } from 'lucide-react'
import { SkillCategory } from '@/types'

const ICON_MAP: Record<string, React.ReactNode> = {
  Monitor: <Monitor size={18} />,
  Server:  <Server size={18} />,
  Wrench:  <Wrench size={18} />,
}

interface SkillCardProps {
  category: SkillCategory
}

export function SkillCard({ category }: SkillCardProps) {
  const color = category.color ?? '#1D4ED8'
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useTransform(y, [-40, 40], [4, -4])
  const rotateY = useTransform(x, [-40, 40], [-4, 4])

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        x.set(e.clientX - rect.left - rect.width / 2)
        y.set(e.clientY - rect.top - rect.height / 2)
      }}
      onMouseLeave={() => { x.set(0); y.set(0) }}
      className="group relative flex flex-col gap-5 p-6 rounded-card bg-surface border border-border-col hover:border-accent/30 transition-all duration-300 hover:shadow-xl hover:shadow-black/5 cursor-default overflow-hidden"
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 rounded-card opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(circle at 50% 0%, ${color}0D 0%, transparent 65%)` }}
        aria-hidden="true"
      />

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-8 right-8 h-[1px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(to right, transparent, ${color}50, transparent)` }}
        aria-hidden="true"
      />

      {/* Icon */}
      <div
        className="relative z-10 w-10 h-10 rounded-lg flex items-center justify-center text-white shadow-sm transition-transform duration-300 group-hover:scale-110"
        style={{ backgroundColor: color }}
      >
        {category.icon ? ICON_MAP[category.icon] : <Monitor size={18} />}
      </div>

      {/* Title */}
      <div className="relative z-10 flex flex-col gap-3">
        <h3 className="font-display font-semibold text-text-primary text-base">
          {category.category}
        </h3>

        {/* Skill pills */}
        <div className="flex flex-wrap gap-2">
          {category.skills.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono border border-border-col bg-bg text-text-secondary group-hover:border-accent/20 transition-colors duration-300"
            >
              <span
                className="w-1 h-1 rounded-full shrink-0 opacity-60"
                style={{ backgroundColor: color }}
              />
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
