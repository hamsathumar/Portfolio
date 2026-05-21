'use client'

import { motion, useMotionValue, useTransform } from 'framer-motion'
import { MapPin, Calendar, GraduationCap, BookOpen } from 'lucide-react'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Tag } from '@/components/ui/Tag'
import { education } from '@/data/education'
import { fadeInUp, staggerContainer } from '@/lib/animations'

function EduCard({ edu, index }: { edu: (typeof education)[0]; index: number }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useTransform(y, [-40, 40], [3, -3])
  const rotateY = useTransform(x, [-40, 40], [-3, 3])

  const isPrimary = index === 0

  return (
    <motion.div
      variants={fadeInUp}
      className="relative flex gap-5 md:gap-8"
    >
      {/* Timeline spine */}
      <div className="flex flex-col items-center shrink-0">
        {/* Node */}
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.15 + 0.3, type: 'spring', stiffness: 300 }}
          className="relative z-10 flex items-center justify-center w-10 h-10 rounded-full border-2 shadow-lg"
          style={{
            borderColor: isPrimary ? '#1D4ED8' : '#8B5CF6',
            backgroundColor: isPrimary ? '#1D4ED808' : '#8B5CF608',
          }}
        >
          <GraduationCap size={16} style={{ color: isPrimary ? '#1D4ED8' : '#8B5CF6' }} />
        </motion.div>
        {/* Line to next */}
        {index < education.length - 1 && (
          <div className="flex-1 w-[2px] mt-2 bg-gradient-to-b from-border-col to-transparent min-h-[2rem]" />
        )}
      </div>

      {/* Card */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect()
          x.set(e.clientX - rect.left - rect.width / 2)
          y.set(e.clientY - rect.top - rect.height / 2)
        }}
        onMouseLeave={() => { x.set(0); y.set(0) }}
        className="group relative flex-1 mb-8 p-6 rounded-card bg-surface border border-border-col hover:border-accent/30 transition-all duration-300 hover:shadow-xl hover:shadow-black/5 cursor-default overflow-hidden"
      >
        {/* Hover glow */}
        <div
          className="absolute inset-0 rounded-card opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 0%, ${isPrimary ? '#1D4ED8' : '#8B5CF6'}0D 0%, transparent 65%)`,
          }}
          aria-hidden="true"
        />

        {/* Left accent bar */}
        <div
          className="absolute left-0 top-6 bottom-6 w-[3px] rounded-full"
          style={{ background: `linear-gradient(to bottom, ${isPrimary ? '#1D4ED8' : '#8B5CF6'}, transparent)` }}
          aria-hidden="true"
        />

        <div className="relative z-10 pl-2 flex flex-col gap-4">
          {/* Header */}
          <div className="flex flex-col gap-1">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-base font-semibold text-text-primary leading-snug">
                {edu.degree}
              </h3>
              {isPrimary && (
                <span className="shrink-0 px-2 py-0.5 rounded-full border text-[10px] font-mono uppercase tracking-widest"
                  style={{ borderColor: '#1D4ED840', color: '#1D4ED8', backgroundColor: '#1D4ED808' }}>
                  Current
                </span>
              )}
            </div>
            <p className="font-medium text-sm" style={{ color: isPrimary ? '#1D4ED8' : '#8B5CF6' }}>
              {edu.institution}
            </p>
          </div>

          {/* Meta */}
          <div className="flex flex-wrap gap-4 text-text-secondary text-xs font-mono">
            <span className="flex items-center gap-1.5">
              <MapPin size={11} />
              {edu.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar size={11} />
              {edu.period}
            </span>
            {edu.gpa && (
              <span
                className="flex items-center gap-1.5 px-2 py-0.5 rounded-full border font-semibold"
                style={{ borderColor: `${isPrimary ? '#1D4ED8' : '#8B5CF6'}40`, color: isPrimary ? '#1D4ED8' : '#8B5CF6', backgroundColor: `${isPrimary ? '#1D4ED8' : '#8B5CF6'}08` }}
              >
                GPA {edu.gpa}
              </span>
            )}
          </div>

          {/* Coursework */}
          {edu.coursework && edu.coursework.length > 0 && (
            <div className="flex flex-col gap-2 pt-1">
              <span className="flex items-center gap-1.5 font-mono text-[10px] text-text-secondary uppercase tracking-widest">
                <BookOpen size={10} />
                Coursework
              </span>
              <div className="flex flex-wrap gap-2">
                {edu.coursework.map((course) => (
                  <Tag key={course} label={course} />
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

export function Education() {
  return (
    <SectionWrapper id="education">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex flex-col gap-10"
      >
        <motion.div variants={fadeInUp}>
          <SectionHeading>Education</SectionHeading>
          <p className="text-text-secondary text-[15px] -mt-6 max-w-xl">
            The academic foundations behind the work.
          </p>
        </motion.div>

        <div className="flex flex-col" style={{ perspective: '1000px' }}>
          {education.map((edu, index) => (
            <EduCard key={edu.institution} edu={edu} index={index} />
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  )
}
