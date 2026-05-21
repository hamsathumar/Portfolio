interface TagProps {
  label: string
}

export function Tag({ label }: TagProps) {
  return (
    <span className="inline-block px-2.5 py-0.5 rounded-tag bg-surface border border-border-col text-text-secondary font-mono text-xs tracking-wide">
      {label}
    </span>
  )
}
