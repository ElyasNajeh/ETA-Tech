import type { Page } from '../config'
import type { Category, ProjectId, ServiceId } from '../data'

type Section = { title: string; body: string }
export type Copy = {
  nav: Record<Page, string>
  ui: Record<'navigation' | 'footerNav' | 'exploreSite' | 'openMenu' | 'closeMenu' | 'skip' | 'switchLanguage' | 'contact' | 'exploreWork' | 'readAbout' | 'allServices' | 'allWork' | 'visit' | 'privateProject' | 'reachUs' | 'rights' | 'updated' | 'email' | 'whatsapp' | 'instagram' | 'facebook' | 'external' | 'emailAction' | 'chatAction', string>
  home: Record<'lineOne' | 'lineTwo' | 'specialty' | 'intro' | 'summary' | 'serviceTitle' | 'workTitle' | 'clientTitle' | 'cta', string>
  about: { headline: string; lead: string; approach: Section; principles: string; values: Section[] }
  services: { headline: string; intro: string; solutions: string; items: Record<ServiceId, Section & { examples: string[] }> }
  work: { headline: string; intro: string; empty: string; categories: Record<Category, string>; projects: Record<ProjectId, Section> }
  contact: { headline: string; intro: string }
  legal: Record<'privacy' | 'terms', { intro: string; sections: Section[] }>
  missing: Section & { action: string }
  error: Section & { action: string }
  seo: Record<Page, string>
}
