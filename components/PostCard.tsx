import { Post, formatDate } from '@/lib/rss'

interface PostCardProps {
  post: Post
  featured?: boolean
}

export default function PostCard({ post, featured = false }: PostCardProps) {
  const isPodcast = post.title.startsWith('RdP_') || post.categories.some(c =>
    c.toLowerCase().includes('podcast') || c.toLowerCase().includes('episodi')
  )
  const isLectura = post.title.toLowerCase().includes('lectures al marge')

  const tag = isPodcast ? 'Podcast' : isLectura ? 'Lectures al Marge' : 'Article'
  const tagColor = isPodcast
    ? 'bg-blue-50 text-blue-700'
    : isLectura
    ? 'bg-accent-light text-accent'
    : 'bg-gray-100 text-gray-600'

  if (featured) {
    return (
      <a
        href={post.link}
        target="_blank"
        rel="noopener noreferrer"
        className="group block p-8 rounded-2xl bg-white border border-border hover:border-accent/30 hover:shadow-lg transition-all duration-300"
      >
        <div className="flex items-center gap-3 mb-4">
          <span className={`text-xs font-sans font-medium px-2.5 py-1 rounded-full ${tagColor}`}>
            {tag}
          </span>
          <time className="text-xs text-muted font-sans">
            {formatDate(post.pubDate)}
          </time>
        </div>
        <h2 className="font-serif text-2xl font-bold text-ink leading-snug mb-3 group-hover:text-accent transition-colors">
          {cleanTitle(post.title)}
        </h2>
        {post.contentSnippet && (
          <p className="font-sans text-muted text-sm leading-relaxed line-clamp-3">
            {post.contentSnippet}…
          </p>
        )}
        <span className="inline-flex items-center gap-1 mt-4 text-sm font-sans text-accent font-medium">
          Llegir a Substack
          <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </span>
      </a>
    )
  }

  return (
    <a
      href={post.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-start gap-4 py-5 border-b border-border last:border-0 hover:bg-white hover:-mx-6 hover:px-6 rounded-lg transition-all duration-200"
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1.5">
          <span className={`text-xs font-sans font-medium px-2 py-0.5 rounded-full ${tagColor}`}>
            {tag}
          </span>
          <time className="text-xs text-muted font-sans">
            {formatDate(post.pubDate)}
          </time>
        </div>
        <h3 className="font-serif text-lg font-semibold text-ink leading-snug group-hover:text-accent transition-colors">
          {cleanTitle(post.title)}
        </h3>
        {post.contentSnippet && (
          <p className="font-sans text-sm text-muted mt-1 leading-relaxed line-clamp-2">
            {post.contentSnippet}
          </p>
        )}
      </div>
      <svg className="w-5 h-5 text-border group-hover:text-accent flex-shrink-0 mt-1 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
      </svg>
    </a>
  )
}

function cleanTitle(title: string): string {
  return title
    .replace(/^RdP_\d+_/, '')
    .replace(/_/g, ' ')
    .trim()
}
