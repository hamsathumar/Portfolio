'use client'

import { motion } from 'framer-motion'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SkillCard } from '@/components/ui/SkillCard'
import { skills } from '@/data/skills'
import { fadeInUp, staggerContainer } from '@/lib/animations'

export function Skills() {
  return (
    <SectionWrapper id="skills">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex flex-col gap-10"
      >
        <motion.div variants={fadeInUp}>
          <SectionHeading>Skills</SectionHeading>
          <p className="text-text-secondary text-[15px] -mt-6 max-w-xl">
            Technologies and tools I use to bring ideas to life.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4" style={{ perspective: '1000px' }}>
          {skills.map((category) => (
            <motion.div key={category.category} variants={fadeInUp}>
              <SkillCard category={category} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  )
}
