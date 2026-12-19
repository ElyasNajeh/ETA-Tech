import { Globe, Layers3, ShoppingBag, Smartphone } from 'lucide-react'
import etaLogo from './assets/optimized/eta.webp'
import etaMark from './assets/optimized/eta-mark.webp'
import emElyas from './assets/optimized/em-elyas-dates.webp'
import ihmom from './assets/optimized/ihmom-store.webp'
import turmusayya from './assets/optimized/turmusayya-sweet.webp'
import legend from './assets/optimized/legend-motors.webp'
import tomoor from './assets/optimized/tomoor-cafe.svg'
import dotPharm from './assets/optimized/dot-pharm.webp'
import flock from './assets/optimized/flock360.webp'
import anesa from './assets/optimized/anesa-kids-center.webp'

export type ImageAsset = Readonly<{ src: string; width: number; height: number }>
export const brandLogo: ImageAsset = { src: etaLogo, width: 600, height: 600 }
export const brandMark: ImageAsset = { src: etaMark, width: 112, height: 112 }

export const services = [
  { id: 'web', icon: Globe },
  { id: 'commerce', icon: ShoppingBag },
  { id: 'business', icon: Layers3 },
  { id: 'mobile', icon: Smartphone },
] as const

export type ServiceId = (typeof services)[number]['id']
export type ProjectId = 'emElyas' | 'ihmom' | 'turmusayya' | 'legend' | 'tomoor' | 'dotPharm' | 'anesa' | 'flock'
export type Category = 'showcase' | 'commerce' | 'automotive' | 'menu' | 'corporate' | 'management'
type Project = Readonly<{
  id: ProjectId
  category: Category
  logo?: ImageAsset
  screenshot?: ImageAsset
  url?: string
  isPrivate?: boolean
}>

export const projects: readonly Project[] = [
  { id: 'emElyas', category: 'showcase', logo: { src: emElyas, width: 480, height: 477 }, url: 'https://emelyasdates.pages.dev' },
  { id: 'ihmom', category: 'commerce', logo: { src: ihmom, width: 358, height: 480 }, url: 'https://www.ihmom-store.com' },
  { id: 'turmusayya', category: 'showcase', logo: { src: turmusayya, width: 480, height: 480 }, url: 'https://turmusayyasweet.com' },
  { id: 'legend', category: 'automotive', logo: { src: legend, width: 480, height: 480 }, url: 'https://legendmotorsps.com' },
  { id: 'tomoor', category: 'menu', logo: { src: tomoor, width: 800, height: 800 }, url: 'https://tomoorcafe.com' },
  { id: 'dotPharm', category: 'commerce', logo: { src: dotPharm, width: 480, height: 480 }, url: 'https://dotpharam.ps' },
  { id: 'anesa', category: 'corporate', logo: { src: anesa, width: 458, height: 480 }, url: 'https://anesa-kids-center.com' },
  { id: 'flock', category: 'management', logo: { src: flock, width: 480, height: 475 }, isPrivate: true },
]
export type { Project }
