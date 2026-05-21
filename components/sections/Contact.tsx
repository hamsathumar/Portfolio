'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useActionState } from 'react'
import { Mail, ArrowUpRight, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from '@/components/ui/Icons'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { personal } from '@/data/personal'
import { fadeInUp, staggerContainer } from '@/lib/animations'
import { sendContactEmail, type ContactFormState } from '@/app/actions/contact'

const SOCIALS = [
  { label: 'GitHub',    href: personal.githubUrl,                          icon: <GithubIcon size={16} />,    handle: '/hamsathumar' },
  { label: 'LinkedIn',  href: personal.linkedinUrl,                        icon: <LinkedinIcon size={16} />,  handle: '/hamsath-umar' },
  ...(personal.whatsappUrl ? [{ label: 'WhatsApp', href: personal.whatsappUrl, icon: <WhatsAppIcon size={16} />, handle: '+94 77 082 0999' }] : []),
]

const initialState: ContactFormState = { status: 'idle', message: '' }

function SubmitButton({ pending }: { pending: boolean }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="group inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-btn bg-accent text-white font-medium text-sm hover:bg-accent-hover transition-all duration-200 shadow-lg shadow-accent/20 hover:shadow-accent/30 hover:-translate-y-0.5 focus:ring-2 focus:ring-accent focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
    >
      {pending ? (
        <>
          <Loader2 size={15} className="animate-spin" />
          Sending…
        </>
      ) : (
        <>
          <Send size={15} />
          Send message
          <ArrowUpRight size={13} className="opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
        </>
      )}
    </button>
  )
}

export function Contact() {
  const [state, action, pending] = useActionState(sendContactEmail, initialState)

  return (
    <SectionWrapper id="contact">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex flex-col gap-12"
      >
        {/* Header */}
        <motion.div variants={fadeInUp} className="flex flex-col gap-4 max-w-xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/20 bg-accent/5 text-accent font-mono text-xs tracking-widest uppercase w-fit">
            <Send size={11} />
            Get in touch
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-text-primary leading-tight">
            Let&apos;s work{' '}
            <span className="gradient-text">together.</span>
          </h2>
          <p className="text-text-secondary text-[15px] leading-relaxed">
            I&apos;m actively looking for internship and collaboration opportunities.
            Fill in the form or reach out directly — I read every message.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-[1fr_320px] gap-8 items-start">
          {/* Contact form */}
          <motion.div variants={fadeInUp}>
            <AnimatePresence mode="wait">
              {state.status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center gap-4 p-10 rounded-card bg-surface border border-border-col text-center min-h-[300px]"
                >
                  <div className="w-14 h-14 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                    <CheckCircle2 size={28} className="text-green-500" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <p className="font-display font-semibold text-text-primary text-lg">Message sent!</p>
                    <p className="text-text-secondary text-sm">{state.message}</p>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  action={action}
                  className="flex flex-col gap-4 p-6 rounded-card bg-surface border border-border-col"
                >
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="name" className="font-mono text-[11px] text-text-secondary uppercase tracking-widest">
                        Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="Your name"
                        className="px-3.5 py-2.5 rounded-btn bg-bg border border-border-col text-text-primary text-sm placeholder:text-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent/50 transition-colors duration-200"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email" className="font-mono text-[11px] text-text-secondary uppercase tracking-widest">
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        className="px-3.5 py-2.5 rounded-btn bg-bg border border-border-col text-text-primary text-sm placeholder:text-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent/50 transition-colors duration-200"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="font-mono text-[11px] text-text-secondary uppercase tracking-widest">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      placeholder="What's on your mind?"
                      className="px-3.5 py-2.5 rounded-btn bg-bg border border-border-col text-text-primary text-sm placeholder:text-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent/50 transition-colors duration-200 resize-none"
                    />
                  </div>

                  {state.status === 'error' && (
                    <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-btn bg-red-500/5 border border-red-500/20 text-red-500 text-sm">
                      <AlertCircle size={14} className="shrink-0" />
                      {state.message}
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-4 pt-1">
                    <SubmitButton pending={pending} />
                    <span className="text-text-secondary/50 text-xs font-mono hidden sm:block">
                      Replies go to your inbox
                    </span>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right sidebar — direct links */}
          <motion.div variants={fadeInUp} className="flex flex-col gap-3">
            <a
              href={`mailto:${personal.email}`}
              className="group flex items-center gap-4 p-4 rounded-card bg-surface border border-border-col hover:border-accent/40 transition-all duration-200 cursor-pointer focus:ring-2 focus:ring-accent"
            >
              <div className="w-9 h-9 rounded-btn bg-accent/10 flex items-center justify-center shrink-0">
                <Mail size={16} className="text-accent" />
              </div>
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="font-mono text-[10px] text-text-secondary uppercase tracking-widest">Email</span>
                <span className="text-text-primary text-sm font-medium group-hover:text-accent transition-colors duration-200 truncate">
                  {personal.email}
                </span>
              </div>
            </a>

            {SOCIALS.map(({ label, href, icon, handle }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="group flex items-center gap-4 p-4 rounded-card bg-surface border border-border-col hover:border-accent/40 transition-all duration-200 cursor-pointer focus:ring-2 focus:ring-accent"
              >
                <div className="w-9 h-9 rounded-btn bg-accent/10 flex items-center justify-center shrink-0 text-accent">
                  {icon}
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-[10px] text-text-secondary uppercase tracking-widest">{label}</span>
                  <span className="text-text-primary text-sm font-medium group-hover:text-accent transition-colors duration-200">
                    {handle}
                  </span>
                </div>
              </a>
            ))}

            <p className="text-text-secondary/50 text-xs font-mono px-1 mt-1">
              I typically respond within 24 hours.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </SectionWrapper>
  )
}
