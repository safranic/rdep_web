export default function Footer() {
  return (
    <footer className="border-t border-border mt-auto">
      <div className="max-w-3xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-serif text-muted text-sm">
          © {new Date().getFullYear()} Jordi Fàbregas
        </p>
        <div className="flex items-center gap-6">
          <a
            href="https://rdep.substack.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-sans text-muted hover:text-accent transition-colors"
          >
            Substack
          </a>
          <a
            href="https://rdep.substack.com/feed"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-sans text-muted hover:text-accent transition-colors"
          >
            RSS
          </a>
        </div>
      </div>
    </footer>
  )
}
