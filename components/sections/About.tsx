'use client'

import { motion, useMotionValue, useTransform, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { MapPin, GraduationCap, Briefcase, Code2 } from 'lucide-react'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { personal } from '@/data/personal'
import { fadeInUp, staggerContainer } from '@/lib/animations'

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const duration = 1400
    const step = 16
    const increment = target / (duration / step)
    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, step)
    return () => clearInterval(timer)
  }, [isInView, target])

  return <span ref={ref}>{count}{suffix}</span>
}

const STATS = [
  { value: 2, suffix: '+', label: 'Years building', icon: <Code2 size={18} />, color: '#3B82F6' },
  { value: 3, suffix: '+', label: 'Projects shipped', icon: <Briefcase size={18} />, color: '#8B5CF6' },
  { value: 2, suffix: '', label: 'Orgs led', icon: <GraduationCap size={18} />, color: '#10B981' },
]

function StatCard({ value, suffix, label, icon, color }: typeof STATS[0]) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useTransform(y, [-25, 25], [3, -3])
  const rotateY = useTransform(x, [-25, 25], [-3, 3])

  return (
    <motion.div
      variants={fadeInUp}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        x.set(e.clientX - rect.left - rect.width / 2)
        y.set(e.clientY - rect.top - rect.height / 2)
      }}
      onMouseLeave={() => { x.set(0); y.set(0) }}
      className="group relative flex items-center gap-4 p-5 rounded-card bg-surface border border-border-col hover:border-accent/30 transition-all duration-300 hover:shadow-lg hover:shadow-black/5 cursor-default overflow-hidden"
    >
      <div className="absolute inset-0 rounded-card opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(circle at 30% 50%, ${color}0D 0%, transparent 70%)` }}
      />
      <div
        className="relative z-10 w-10 h-10 rounded-lg flex items-center justify-center text-white shadow-sm shrink-0 transition-transform duration-300 group-hover:scale-110"
        style={{ backgroundColor: color }}
      >
        {icon}
      </div>
      <div className="relative z-10 flex flex-col">
        <span className="font-display text-2xl font-extrabold text-text-primary leading-none">
          <AnimatedCounter target={value} suffix={suffix} />
        </span>
        <span className="font-mono text-[11px] text-text-secondary uppercase tracking-wider mt-1">
          {label}
        </span>
      </div>
    </motion.div>
  )
}

export function About() {
  return (
    <SectionWrapper id="about">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex flex-col gap-10"
      >
        <motion.div variants={fadeInUp}>
          <SectionHeading>About</SectionHeading>
          <p className="text-text-secondary text-[15px] -mt-6 max-w-xl">
            A little bit about who I am and how I work.
          </p>
        </motion.div>

        {/* Bio */}
        <motion.div variants={fadeInUp} className="relative max-w-2xl pl-5">
          <div className="absolute left-0 top-0 bottom-0 w-[2px] rounded-full bg-gradient-to-b from-accent via-accent/40 to-transparent" />
          <p className="text-text-secondary leading-[1.9] text-[15px]">
            {personal.bio}
          </p>
        </motion.div>

        {/* Info chips */}
        <motion.div variants={fadeInUp} className="flex flex-wrap gap-3">
          {[
            { icon: <MapPin size={12} />, label: 'Badulla, Sri Lanka' },
            { icon: <GraduationCap size={12} />, label: 'Uva Wellassa University' },
          ].map(({ icon, label }) => (
            <span
              key={label}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border-col bg-surface text-text-secondary text-xs font-mono"
            >
              <span className="text-accent">{icon}</span>
              {label}
            </span>
          ))}
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent/20 bg-accent/5 text-accent text-xs font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            Open to opportunities
          </span>
        </motion.div>

        {/* Stats — horizontal row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" style={{ perspective: '800px' }}>
          {STATS.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  )
}
