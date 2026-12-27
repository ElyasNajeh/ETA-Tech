import { describe, expect, it } from 'vitest'
import { alternateLocation, company, emailLink, languages, pages, preferredLanguage, productionOrigin, route, routeLanguage, routePage, secureExternalUrl, whatsAppLink } from '../config'
import { projects, services } from '../data'
import { copy } from '../i18n'
import { getSeo, publicRoutes } from '../seo'

describe('localized routing and contact data', () => {
  it('maps all content routes back to the correct language and page', () => {
    expect(new Set(publicRoutes).size).toBe(14)
    for (const language of languages) {
      for (const page of pages) {
        const path = route(language, page)
        const alternate = language === 'en' ? 'ar' : 'en'
        expect(routeLanguage(path)).toBe(language)
        expect(routePage(path, language)).toBe(page)
        expect(alternateLocation(path, alternate)).toBe(route(alternate, page))
      }
    }
    expect(routeLanguage('/english')).toBeUndefined()
    expect(routePage('/ar/missing', 'ar')).toBe('missing')
  })

  it('prefers saved supported languages and falls back through browser preferences', () => {
    expect(preferredLanguage('ar', ['en-US'])).toBe('ar')
    expect(preferredLanguage('fr', ['es', 'AR-PS', 'en-US'])).toBe('ar')
    expect(preferredLanguage(null, ['fr'])).toBe('en')
  })

  it('generates official contact links and rejects unsafe external destinations', () => {
    expect(emailLink(company.email)).toBe('mailto:eta.tech.sol@gmail.com')
    expect(whatsAppLink(company.phone)).toBe('https://wa.me/972566080310')
    for (const unsafe of ['javascript:alert(1)', 'data:text/html,hello', '//external.test', 'https://user:pass@external.test', 'http://external.test', '/en', undefined]) {
      expect(secureExternalUrl(unsafe)).toBeUndefined()
    }
    expect(secureExternalUrl(company.instagram)).toBe(company.instagram)
    expect(productionOrigin('https://eta.example/')).toBe('https://eta.example')
    expect(productionOrigin('https://localhost')).toBeUndefined()
    expect(productionOrigin('https://eta.example/work')).toBeUndefined()
  })

  it('uses exactly four services and ten ordered projects with bilingual content', () => {
    expect(services.map(service => service.id)).toEqual(['web', 'commerce', 'business', 'mobile'])
    expect(projects.map(project => project.id)).toEqual([
      'dotPharm',
      'ihmom',
      'legend',
      'tomoor',
      'arkanTravel',
      'anesa',
      'turmusayya',
      'emElyas',
      'flock',
      'arkanCrm',
    ])
    expect(new Set(projects.map(project => project.id)).size).toBe(10)
    expect(projects.filter(project => project.url)).toHaveLength(8)
    expect(projects.find(project => project.id === 'dotPharm')?.url).toBe('https://dotpharam.ps')
    expect(projects.find(project => project.id === 'arkanTravel')?.url).toBe('https://arkan-travel.vercel.app/')
    expect(projects.find(project => project.id === 'flock')?.url).toBeUndefined()
    expect(projects.find(project => project.id === 'arkanCrm')?.url).toBeUndefined()
    for (const language of languages) {
      for (const service of services) expect(copy[language].services.items[service.id].examples.length).toBeGreaterThanOrEqual(3)
      for (const project of projects) {
        expect(copy[language].work.projects[project.id].body).toBeTruthy()
        expect(copy[language].work.categories[project.category]).toBeTruthy()
      }
    }
  })

  it('generates distinct localized metadata, alternate URLs and structured data', () => {
    const origin = 'https://eta.example'
    const results = languages.flatMap(language => pages.map(page => getSeo(language, page, origin, true)))
    expect(new Set(results.map(result => result.title)).size).toBe(14)
    expect(new Set(results.map(result => result.entries.find(entry => entry.attributes.name === 'description')?.attributes.content)).size).toBe(14)
    const arabic = getSeo('ar', 'services', origin, true)
    expect(arabic.entries.find(entry => entry.attributes.rel === 'canonical')?.attributes.href).toBe(origin + '/ar/services')
    expect(arabic.entries.filter(entry => entry.attributes.rel === 'alternate').map(entry => entry.attributes.hreflang)).toEqual(['en', 'ar', 'x-default'])
    const schema = JSON.parse(arabic.entries.find(entry => entry.tag === 'script')?.text ?? '{}')
    expect(schema['@graph'].map((node: { '@type': string }) => node['@type'])).toEqual([
      'Organization', 'WebSite', 'Service', 'Service', 'Service', 'Service', 'BreadcrumbList',
    ])
    expect(getSeo('en', 'missing', origin, true).entries).toContainEqual({
      tag: 'meta', attributes: { name: 'robots', content: 'noindex, follow' },
    })
    expect(getSeo('en', 'home').entries.some(entry => entry.attributes.rel === 'canonical')).toBe(false)
  })
})
