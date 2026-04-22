import { getFeed, type Post } from '@/lib/rss'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PostCard from '@/components/PostCard'

export const revalidate = 3600

export default async function HomePage() {
  let posts: Post[] = []
  let error = false

  try {
    const { posts: fetchedPosts } = await getFeed()
    posts = fetchedPosts
  } catch {
    error = true
  }

  const [featured, ...rest] = posts

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-3xl mx-auto px-6 py-16 w-full">

        {/* Hero */}
        <section className="mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-sans font-medium text-accent bg-accent-light px-3 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Newsletter en català
          </div>
          <h1 className="font-serif text-5xl font-bold text-ink leading-tight mb-4">
            El Racó<br />de Pensar
          </h1>
          <p className="font-sans text-lg text-muted leading-relaxed max-w-xl">
            Reflexions sobre llibres, converses amb intel·lectuals i idees que valen la pena explorar, per{' '}
            <span className="text-ink font-medium">Jordi Fàbregas</span>.
          </p>
        </section>

        {/* Error state */}
        {error && (
          <div className="rounded-xl border border-border bg-white p-8 text-center">
            <p className="font-sans text-muted text-sm">No s&apos;ha pogut carregar el contingut. Torna-ho a intentar.</p>
          </div>
        )}

        {/* Featured post */}
        {featured && !error && (
          <section className="mb-12">
            <h2 className="font-sans text-xs font-semibold text-muted uppercase tracking-widest mb-4">
              Darrer article
            </h2>
            <PostCard post={featured} featured />
          </section>
        )}

        {/* Post list */}
        {rest.length > 0 && !error && (
          <section>
            <h2 className="font-sans text-xs font-semibold text-muted uppercase tracking-widest mb-2">
              Arxiu
            </h2>
            <div className="divider mb-0">
              {rest.map((post) => (
                <PostCard key={post.guid} post={post} />
              ))}
            </div>
          </section>
        )}

        {/* CTA */}
        {!error && (
          <section className="mt-16 text-center">
            <div className="inline-block border border-border rounded-2xl p-8 bg-white">
              <p className="font-serif text-xl text-ink mb-2">T&apos;agrada el que llegeixes?</p>
              <p className="font-sans text-sm text-muted mb-6">
                Subscriu-te per rebre cada nou article directament al teu correu.
              </p>
              <a
                href="https://rdep.substack.com/subscribe"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-accent text-white font-sans font-medium px-6 py-3 rounded-full hover:bg-accent/90 transition-colors"
              >
                Subscriu-te ara
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  )
}
