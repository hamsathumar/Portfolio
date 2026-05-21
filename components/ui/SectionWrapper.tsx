interface SectionWrapperProps {
  id: string
  children: React.ReactNode
  className?: string
}

export function SectionWrapper({ id, children, className = '' }: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`py-section px-container mx-auto max-w-5xl w-full ${className}`}
    >
      {children}
    </section>
  )
}
