import { brandName, company, languages, pages, route } from './config'
import type { Language, Page } from './config'
import { services } from './data'
import { copy } from './i18n'

export const publicRoutes = languages.flatMap(language => pages.map(page => route(language, page)))

export type HeadEntry = {
  tag: 'meta' | 'link' | 'script'
  attributes: Record<string, string>
  text?: string
}

export function getSeo(language: Language, page: Page | 'missing', origin?: string, indexable = false, root = false) {
  const content = copy[language]
  const name = brandName(language)
  const title = page === 'home'
    ? name
    : `${page === 'missing' ? content.missing.title : content.nav[page]} | ${name}`
  const description = page === 'missing' ? content.missing.body : content.seo[page]
  const canonical = origin && page !== 'missing' && !root ? origin + route(language, page) : undefined
  const entries: HeadEntry[] = []
  const meta = (metaName: string, value: string) => entries.push({ tag: 'meta', attributes: { name: metaName, content: value } })
  const og = (property: string, value: string) => entries.push({ tag: 'meta', attributes: { property, content: value } })
  const link = (rel: string, href: string, attributes = {}) => entries.push({ tag: 'link', attributes: { rel, href, ...attributes } })

  meta('description', description)
  meta('robots', indexable && canonical ? 'index, follow' : 'noindex, follow')
  og('og:title', title)
  og('og:description', description)
  og('og:site_name', name)
  og('og:type', 'website')
  og('og:locale', language === 'ar' ? 'ar_PS' : 'en_US')
  og('og:locale:alternate', language === 'ar' ? 'en_US' : 'ar_PS')
  meta('twitter:card', origin ? 'summary_large_image' : 'summary')
  meta('twitter:title', title)
  meta('twitter:description', description)

  if (origin) {
    const image = `${origin}/eta-social.jpg`
    og('og:image', image)
    og('og:image:width', '1200')
    og('og:image:height', '630')
    og('og:image:alt', name)
    meta('twitter:image', image)
    meta('twitter:image:alt', name)
  }

  if (canonical && page !== 'missing') {
    link('canonical', canonical)
    og('og:url', canonical)
    for (const alternate of languages) link('alternate', origin + route(alternate, page), { hreflang: alternate })
    link('alternate', origin + route('en', page), { hreflang: 'x-default' })

    const organization = {
      '@type': 'Organization',
      '@id': `${origin}/#organization`,
      name: company.name,
      alternateName: [company.fullName, company.arabicName, company.arabicShortName],
      url: origin,
      logo: `${origin}/eta-social.jpg`,
      email: company.email,
      telephone: company.phone,
      sameAs: [company.instagram, company.facebook],
    }
    const graph: Record<string, unknown>[] = [organization, {
      '@type': 'WebSite',
      '@id': `${origin}/#website`,
      url: origin,
      name,
      publisher: { '@id': organization['@id'] },
      inLanguage: languages,
    }]
    if (page === 'services') {
      for (const service of services) {
        const { title: serviceName, body } = content.services.items[service.id]
        graph.push({ '@type': 'Service', name: serviceName, description: body, url: `${canonical}#${service.id}`, provider: { '@id': organization['@id'] } })
      }
    }
    if (page !== 'home') {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: content.nav.home, item: origin + route(language, 'home') },
          { '@type': 'ListItem', position: 2, name: content.nav[page], item: canonical },
        ],
      })
    }
    entries.push({
      tag: 'script',
      attributes: { type: 'application/ld+json' },
      text: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c'),
    })
  }

  return { title, entries }
}

export function syncHead(language: Language, page: Page | 'missing', root: boolean) {
  const origin = document.querySelector<HTMLMetaElement>('meta[name="eta-site-origin"]')?.content
  const indexable = document.querySelector<HTMLMetaElement>('meta[name="eta-indexable"]')?.content === 'true'
  const { title, entries } = getSeo(language, page, origin || undefined, indexable, root)
  document.title = title
  document.head.querySelectorAll('[data-page-head]').forEach(node => node.remove())
  for (const entry of entries) {
    const element = document.createElement(entry.tag)
    element.setAttribute('data-page-head', '')
    for (const [key, value] of Object.entries(entry.attributes)) element.setAttribute(key, value)
    if (entry.text) element.textContent = entry.text
    document.head.append(element)
  }
}
