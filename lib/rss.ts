export interface Post {
  title: string
  link: string
  pubDate: string
  description: string
  contentSnippet: string
  categories: string[]
  thumbnail?: string
  guid: string
}

export interface FeedMeta {
  title: string
  description: string
  link: string
  image?: string
}

export async function getFeed(): Promise<{ posts: Post[]; meta: FeedMeta }> {
  const res = await fetch('https://rdep.substack.com/feed', {
    next: { revalidate: 3600 },
  })

  if (!res.ok) throw new Error('No s\'ha pogut carregar el feed')

  const xml = await res.text()
  const posts = parseItems(xml)
  const meta = parseMeta(xml)

  return { posts, meta }
}

function parseMeta(xml: string): FeedMeta {
  const title = extractTag(xml, 'title') ?? 'El Racó de Pensar'
  const description = extractTag(xml, 'description') ?? ''
  const link = extractTag(xml, 'link') ?? 'https://rdep.substack.com'
  const image = extractNestedTag(xml, 'image', 'url')

  return { title, description, link, image }
}

function parseItems(xml: string): Post[] {
  const itemRegex = /<item>([\s\S]*?)<\/item>/g
  const items: Post[] = []
  let match

  while ((match = itemRegex.exec(xml)) !== null) {
    const item = match[1]
    const title = decodeEntities(extractTag(item, 'title') ?? '')
    const link = extractTag(item, 'link') ?? extractCData(item, 'link') ?? ''
    const pubDate = extractTag(item, 'pubDate') ?? ''
    const description = extractCData(item, 'description') ?? extractTag(item, 'description') ?? ''
    const contentSnippet = stripHtml(description).slice(0, 200).trim()
    const guid = extractCData(item, 'guid') ?? extractTag(item, 'guid') ?? link
    const thumbnail = extractAttr(item, 'enclosure', 'url') ?? extractOgImage(description)
    const categories = extractCategories(item)

    if (title && link) {
      items.push({ title, link, pubDate, description, contentSnippet, categories, thumbnail, guid })
    }
  }

  return items
}

function extractTag(xml: string, tag: string): string | undefined {
  const match = new RegExp(`<${tag}[^>]*>(?!\\[CDATA)([^<]*)<\/${tag}>`, 'i').exec(xml)
  return match?.[1]?.trim()
}

function extractCData(xml: string, tag: string): string | undefined {
  const match = new RegExp(`<${tag}[^>]*><!\\[CDATA\\[([\\s\\S]*?)\\]\\]><\/${tag}>`, 'i').exec(xml)
  return match?.[1]?.trim()
}

function extractNestedTag(xml: string, parent: string, child: string): string | undefined {
  const parentMatch = new RegExp(`<${parent}[^>]*>([\\s\\S]*?)<\/${parent}>`, 'i').exec(xml)
  if (!parentMatch) return undefined
  return extractTag(parentMatch[1], child)
}

function extractAttr(xml: string, tag: string, attr: string): string | undefined {
  const match = new RegExp(`<${tag}[^>]*${attr}="([^"]*)"`, 'i').exec(xml)
  return match?.[1]
}

function extractOgImage(html: string): string | undefined {
  const match = /<img[^>]+src="([^"]+)"/i.exec(html)
  return match?.[1]
}

function extractCategories(item: string): string[] {
  const regex = /<category[^>]*>(?:<!\[CDATA\[)?([^\]<]+)(?:\]\]>)?<\/category>/gi
  const cats: string[] = []
  let m
  while ((m = regex.exec(item)) !== null) cats.push(m[1].trim())
  return cats
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
}

function decodeEntities(str: string): string {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  if (isNaN(date.getTime())) return dateStr
  return date.toLocaleDateString('ca-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
