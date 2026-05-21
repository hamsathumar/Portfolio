'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ArrowDown, Mail, Sparkles } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons'
import { TypewriterText } from '@/components/ui/TypewriterText'
import { personal } from '@/data/personal'

const TYPEWRITER_PHRASES = [
  'Building real solutions.',
  'Full-stack developer.',
  'Open to internships.',
  'Shipping things that matter.',
]

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-4rem)] flex items-center overflow-hidden"
      style={{
        backgroundImage: 'radial-gradient(circle, var(--dot-color, #D4D4CC) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
      }}
    >
      <style>{`.dark section#hero { --dot-color: #252525; }`}</style>

      {/* ── Floating gradient orbs ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div
          className="orb-float-up orb-glow absolute -top-24 -left-24 w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle at 40% 40%, #1D4ED820 0%, #60A5FA10 50%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />
        <div
          className="orb-float-down orb-glow absolute -bottom-32 right-0 w-[420px] h-[420px] rounded-full"
          style={{
            background: 'radial-gradient(circle at 60% 60%, #3B82F618 0%, #1D4ED810 50%, transparent 70%)',
            filter: 'blur(50px)',
          }}
        />
        <div
          className="orb-float-up orb-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full"
          style={{
            background: 'radial-gradient(circle, #BFDBFE08 0%, transparent 70%)',
            filter: 'blur(30px)',
            animationDelay: '3s',
          }}
        />
      </div>

      <div className="relative z-10 w-full mx-auto max-w-5xl px-container py-section">
        <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-10 md:gap-16 items-center">

          {/* ── Photo ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Rotating gradient ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-[3px] rounded-full"
                style={{
                  background: 'conic-gradient(from 0deg, #1D4ED8, #60A5FA, #BFDBFE, #1D4ED8)',
                  borderRadius: '50%',
                }}
                aria-hidden="true"
              />
              <div className="relative p-[3px] rounded-full">
                <div className="relative w-52 h-52 rounded-full overflow-hidden bg-surface shadow-2xl">
                  <Image
                    src={personal.profilePhoto}
                    alt="Hamsath Umar profile photo"
                    fill
                    priority
                    className="object-cover"
                  />
                </div>
              </div>
              {/* Available badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.4, ease: 'backOut' }}
                className="absolute -bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface border border-border-col shadow-lg whitespace-nowrap"
              >
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="font-mono text-[10px] text-text-secondary uppercase tracking-widest">
                  Available
                </span>
              </motion.div>
            </div>
          </motion.div>

          {/* ── Text ── */}
          <div className="flex flex-col gap-5">

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/20 bg-accent/5 text-accent font-mono text-xs tracking-widest uppercase">
                <Sparkles size={11} />
                Industrial IT Undergraduate
              </span>
            </motion.div>

            {/* Name */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            >
              <h1 className="font-display text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.02] gradient-text">
                {personal.name}
              </h1>
            </motion.div>

            {/* Typewriter */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="font-display text-xl md:text-2xl text-text-secondary font-medium h-8"
            >
              <TypewriterText phrases={TYPEWRITER_PHRASES} />
            </motion.p>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="text-text-secondary leading-relaxed max-w-lg text-[15px]"
            >
              {personal.tagline}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-btn bg-accent text-white font-medium text-sm hover:bg-accent-hover transition-all duration-200 cursor-pointer focus:ring-2 focus:ring-accent focus:ring-offset-2 shadow-lg shadow-accent/20 hover:shadow-accent/30 hover:-translate-y-0.5"
              >
                View my work
                <ArrowDown size={14} className="group-hover:translate-y-0.5 transition-transform duration-200" />
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-btn border border-border-col text-text-secondary hover:text-text-primary hover:border-accent/50 hover:bg-accent/5 transition-all duration-200 font-medium text-sm cursor-pointer focus:ring-2 focus:ring-accent hover:-translate-y-0.5"
              >
                Get in touch
              </a>
            </motion.div>

            {/* Social */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.85 }}
              className="flex items-center gap-3 pt-1"
            >
              {[
                { href: personal.githubUrl, label: 'GitHub', icon: <GithubIcon size={17} /> },
                { href: personal.linkedinUrl, label: 'LinkedIn', icon: <LinkedinIcon size={17} /> },
                { href: `mailto:${personal.email}`, label: 'Email', icon: <Mail size={17} /> },
              ].map(({ href, label, icon }) => (
                <a
                  key={label}
                  href={href}
                  {...(label !== 'Email' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  aria-label={label}
                  className="flex items-center justify-center w-9 h-9 rounded-btn border border-border-col text-text-secondary hover:text-accent hover:border-accent/50 hover:bg-accent/5 transition-all duration-200 cursor-pointer focus:ring-2 focus:ring-accent hover:-translate-y-0.5"
                >
                  {icon}
                </a>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1.5"
        >
          <span className="text-[10px] font-mono tracking-widest uppercase text-text-secondary opacity-50">
            scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown size={13} className="text-text-secondary opacity-50" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
