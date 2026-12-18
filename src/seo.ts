// Per-route <head> tags. index.html holds the portfolio defaults; this keeps
// title, description, canonical and Open Graph in step when the SPA switches route.
// Keep the 'portfolio' entry identical to index.html.
// The canonical link is added here only, not in index.html: / and /foundry share one
// HTML file, and Google advises against a raw canonical that JS then changes.

export type SeoRoute = 'portfolio' | 'foundry'

const siteOrigin = 'https://adam-montgomery.ca'

const routeSeo: Record<SeoRoute, { path: string; title: string; description: string }> = {
  portfolio: {
    path: '/',
    title: 'Adam Montgomery | Software Engineer',
    description:
      'Adam Montgomery is a software engineer. See his experience, projects including Timber, skills, resume, and contact links.',
  },
  foundry: {
    path: '/foundry',
    title: 'Montgomery Software Foundry Inc. | Custom Software for Small Businesses',
    description:
      'Practical custom software for small businesses that need dependable tools, cleaner operations, and to move away from fragile manual workflows.',
  },
}

function setMeta(selector: string, attribute: 'content', value: string) {
  document.head.querySelector(selector)?.setAttribute(attribute, value)
}

function setCanonical(url: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.rel = 'canonical'
    document.head.appendChild(link)
  }
  link.href = url
}

export function applyRouteSeo(route: SeoRoute) {
  const { path, title, description } = routeSeo[route]
  const url = `${siteOrigin}${path}`

  document.title = title
  setMeta('meta[name="description"]', 'content', description)
  setCanonical(url)
  setMeta('meta[property="og:title"]', 'content', title)
  setMeta('meta[property="og:description"]', 'content', description)
  setMeta('meta[property="og:url"]', 'content', url)
}
