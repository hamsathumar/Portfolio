export function Footer() {
  return (
    <footer className="border-t border-border-col py-8 px-container">
      <p className="text-center text-text-secondary text-sm font-mono">
        © {new Date().getFullYear()} Hamsath Umar. Built with Next.js & Tailwind CSS.
      </p>
    </footer>
  )
}
