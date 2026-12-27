export const languages = ['en', 'ar'] as const
export type Language = (typeof languages)[number]

export const pageSlugs = {
  home: '',
  about: 'about',
  services: 'services',
  work: 'work',
  contact: 'contact',
  privacy: 'privacy-policy',
  terms: 'terms-of-service',
} as const
export type Page = keyof typeof pageSlugs
export const pages = Object.keys(pageSlugs) as Page[]
export const mainPages = ['home', 'about', 'services', 'work', 'contact'] as const
export const languageStorageKey = 'eta-language'

export function isLanguage(value: string | null | undefined): value is Language {
  return value === 'en' || value === 'ar'
}

export function route(language: Language, page: Page) {
  const slug = pageSlugs[page]
  return slug ? `/${language}/${slug}` : `/${language}`
}

export function routeLanguage(pathname: string) {
  const segment = pathname.split('/')[1]
  return isLanguage(segment) ? segment : undefined
}

export function routePage(pathname: string, language: Language) {
  const normalized = pathname.replace(/\/$/, '')
  return pages.find(page => route(language, page) === normalized) ?? 'missing'
}

export function localeDirection(language: Language) {
  return language === 'ar' ? 'rtl' : 'ltr'
}

export function alternateLocation(pathname: string, language: Language) {
  return routeLanguage(pathname)
    ? pathname.replace(/^\/(en|ar)(?=\/|$)/, `/${language}`)
    : `/${language}${pathname === '/' ? '' : pathname}`
}

export function preferredLanguage(stored: string | null, browserLanguages: readonly string[]): Language {
  if (isLanguage(stored)) return stored
  for (const locale of browserLanguages) {
    const base = locale.toLowerCase().split('-')[0]
    if (isLanguage(base)) return base
  }
  return 'en'
}

export function rememberLanguage(language: Language) {
  try {
    localStorage.setItem(languageStorageKey, language)
  } catch {
    // The route remains authoritative when browser storage is unavailable.
  }
}

export function readPreferredLanguage() {
  let stored: string | null = null
  try {
    stored = localStorage.getItem(languageStorageKey)
  } catch {
    // Storage may be blocked in private or restricted browsing contexts.
  }
  return preferredLanguage(stored, navigator.languages || [navigator.language])
}

export const company = {
  name: 'ETA Technology',
  shortName: 'ETA',
  arabicName: 'إيتا للتقنية',
  arabicShortName: 'إيتا',
  fullName: 'Effective Technology Area',
  email: 'eta.tech.sol@gmail.com',
  phone: '+972 566080310',
  instagram: 'https://www.instagram.com/eta.technology?jplx=MXd6c3Z4bmp3NHhscQ==',
  facebook: 'https://www.facebook.com/share/1FghooXmn2/?mibextid=wwXIfr',
} as const

export function brandName(language: Language) {
  return language === 'ar' ? company.arabicName : company.name
}

export function brandShortName(language: Language) {
  return language === 'ar' ? company.arabicShortName : company.shortName
}

export const emailLink = (email: string) => `mailto:${email}`
export const whatsAppLink = (phone: string) => `https://wa.me/${phone.replace(/[^0-9]/g, '')}`

export function secureExternalUrl(value: string | undefined) {
  if (!value) return undefined
  try {
    const url = new URL(value)
    if (url.protocol === 'https:' && !url.username && !url.password) return value
  } catch {
    return undefined
  }
}

export function productionOrigin(value: string | undefined) {
  const safe = secureExternalUrl(value)
  if (!safe) return undefined
  const url = new URL(safe)
  if (url.hostname.includes('.') && !url.hostname.endsWith('.localhost') &&
      !url.port && url.pathname === '/' && !url.search && !url.hash) return url.origin
}
