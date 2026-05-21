'use client'

import { useState, useEffect } from 'react'

interface TypewriterTextProps {
  phrases: string[]
  typingSpeed?: number
  deletingSpeed?: number
  pauseTime?: number
}

export function TypewriterText({
  phrases,
  typingSpeed = 60,
  deletingSpeed = 35,
  pauseTime = 2200,
}: TypewriterTextProps) {
  const [displayed, setDisplayed] = useState('')
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = phrases[phraseIndex]

    if (!isDeleting && displayed === current) {
      const pause = setTimeout(() => setIsDeleting(true), pauseTime)
      return () => clearTimeout(pause)
    }

    if (isDeleting && displayed === '') {
      setIsDeleting(false)
      setPhraseIndex((i) => (i + 1) % phrases.length)
      return
    }

    const speed = isDeleting ? deletingSpeed : typingSpeed
    const timer = setTimeout(() => {
      setDisplayed(isDeleting ? current.slice(0, displayed.length - 1) : current.slice(0, displayed.length + 1))
    }, speed)

    return () => clearTimeout(timer)
  }, [displayed, isDeleting, phraseIndex, phrases, typingSpeed, deletingSpeed, pauseTime])

  return (
    <span>
      {displayed}
      <span className="cursor-blink text-accent">|</span>
    </span>
  )
}
