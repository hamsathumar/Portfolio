'use client'

import { motion, useMotionValue, useTransform } from 'framer-motion'
import { Zap, Target, Brain, Users, MessageSquare, Eye, Layers, TrendingUp } from 'lucide-react'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { softSkills } from '@/data/soft-skills'
import { fadeInUp, staggerContainer } from '@/lib/animations'

const ICON_MAP: Record<string, React.ReactNode> = {
  Zap:           <Zap size={20} />,
  Target:        <Target size={20} />,
  Brain:         <Brain size={20} />,
  Users:         <Users size={20} />,
  MessageSquare: <MessageSquare size={20} />,
  Eye:           <Eye size={20} />,
  Layers:        <Layers size={20} />,
  TrendingUp:    <TrendingUp size={20} />,
}

function SoftSkillCard({ skill }: { skill: (typeof softSkills)[0] }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useTransform(y, [-40, 40], [4, -4])
  const rotateY = useTransform(x, [-40, 40], [-4, 4])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    x.set(e.clientX - rect.left - rect.width / 2)
    y.set(e.clientY - rect.top - rect.height / 2)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      variants={fadeInUp}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative flex flex-col gap-4 p-5 rounded-card bg-surface border border-border-col cursor-default transition-shadow duration-300 hover:shadow-xl hover:shadow-black/5 hover:border-accent/20"
    >
      {/* Subtle gradient overlay on hover */}
      <div
        className="absolute inset-0 rounded-card opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${skill.color}08 0%, transparent 70%)`,
        }}
        aria-hidden="true"
      />

      {/* Icon */}
      <div
        className="relative z-10 w-10 h-10 rounded-lg flex items-center justify-center text-white shadow-sm transition-transform duration-300 group-hover:scale-110"
        style={{ backgroundColor: skill.color }}
      >
        {ICON_MAP[skill.icon]}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col gap-1.5">
        <h3 className="font-display font-semibold text-text-primary text-base leading-snug">
          {skill.title}
        </h3>
        <p className="text-text-secondary text-[13px] leading-relaxed">
          {skill.description}
        </p>
      </div>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-6 right-6 h-[1px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(to right, transparent, ${skill.color}60, transparent)` }}
        aria-hidden="true"
      />
    </motion.div>
  )
}

export function SoftSkills() {
  return (
    <SectionWrapper id="soft-skills">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex flex-col gap-10"
      >
        <motion.div variants={fadeInUp}>
          <SectionHeading>Beyond the Code</SectionHeading>
          <p className="text-text-secondary text-[15px] -mt-6 max-w-xl">
            Technical skills get you in the room. These are what make the difference.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4" style={{ perspective: '1000px' }}>
          {softSkills.map((skill) => (
            <SoftSkillCard key={skill.title} skill={skill} />
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  )
}
