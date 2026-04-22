import Link from 'next/link'

export default function Header() {
  return (
    <header className="border-b border-border bg-cream/80 backdrop-blur-sm sticky top-0 z-10">
      <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="group flex flex-col">
          <span className="font-serif text-xl font-bold text-ink tracking-tight leading-none">
            El Racó de Pensar
          </span>
          <span className="text-xs text-muted font-sans mt-0.5 tracking-wide uppercase">
            Llibres · Converses · Reflexions
          </span>
        </Link>

        <nav className="flex items-center gap-6">
          <a
            href="https://rdep.substack.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-sans text-muted hover:text-accent transition-colors"
          >
            Substack
          </a>
          <a
            href="https://rdep.substack.com/subscribe"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-sans bg-accent text-white px-4 py-1.5 rounded-full hover:bg-accent/90 transition-colors"
          >
            Subscriu-te
          </a>
        </nav>
      </div>
    </header>
  )
}
