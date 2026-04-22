import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center px-6">
        <div className="text-center">
          <p className="font-sans text-muted text-sm uppercase tracking-widest mb-4">404</p>
          <h1 className="font-serif text-4xl text-ink mb-4">Pàgina no trobada</h1>
          <p className="font-sans text-muted mb-8">Sembla que aquesta pàgina no existeix.</p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-accent text-white font-sans font-medium px-6 py-3 rounded-full hover:bg-accent/90 transition-colors"
          >
            Torna a l&apos;inici
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  )
}
