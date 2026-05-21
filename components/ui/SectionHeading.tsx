interface SectionHeadingProps {
  children: React.ReactNode
}

export function SectionHeading({ children }: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-2 mb-12">
      <h2 className="font-display text-3xl font-bold text-text-primary tracking-tight">{children}</h2>
      <div className="w-12 h-0.5 bg-accent rounded-full" />
    </div>
  )
}
