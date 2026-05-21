'use client'

import { motion } from 'framer-motion'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ProjectCard } from '@/components/ui/ProjectCard'
import { projects } from '@/data/projects'
import { fadeInUp, staggerContainer } from '@/lib/animations'

export function Projects() {
  return (
    <SectionWrapper id="projects">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex flex-col gap-10"
      >
        <motion.div variants={fadeInUp}>
          <SectionHeading>Projects</SectionHeading>
          <p className="text-text-secondary text-[15px] -mt-6 max-w-xl">
            Things I&apos;ve built — from side projects to production systems.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
          {projects.map((project) => (
            <motion.div key={project.id} variants={fadeInUp} className="flex">
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  )
}
