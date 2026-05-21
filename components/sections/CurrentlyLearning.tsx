'use client'

import { motion } from 'framer-motion'
import { BookOpen } from 'lucide-react'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { currentlyLearning } from '@/data/currently-learning'
import { fadeInUp, staggerContainer } from '@/lib/animations'

export function CurrentlyLearning() {
  return (
    <SectionWrapper id="learning">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex flex-col gap-8"
      >
        <motion.div variants={fadeInUp}>
          <SectionHeading>Currently Learning</SectionHeading>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {currentlyLearning.map((item) => (
            <motion.div key={item.title} variants={fadeInUp}>
              <div className="flex flex-col gap-2 p-5 rounded-card bg-surface border border-border-col">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 w-7 h-7 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                    <BookOpen size={14} className="text-accent" />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-display font-semibold text-text-primary text-sm leading-snug">
                      {item.title}
                    </span>
                    <span className="font-mono text-text-secondary text-xs">
                      {item.context}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  )
}
