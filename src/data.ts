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
import arkanTravel from './assets/optimized/arkan-travel.webp'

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
export type ProjectId =
  | 'dotPharm'
  | 'ihmom'
  | 'legend'
  | 'tomoor'
  | 'arkanTravel'
  | 'anesa'
  | 'turmusayya'
  | 'emElyas'
  | 'flock'
  | 'arkanCrm'
export type Category = 'showcase' | 'commerce' | 'automotive' | 'menu' | 'corporate' | 'management' | 'travel'
export type DevStageId = 'discovery' | 'architecture' | 'build' | 'qa' | 'launch'
export type ProblemId = 'paper' | 'branches' | 'orders' | 'reporting'
export type ArchitectureNodeId = 'client' | 'api' | 'auth' | 'database' | 'reports'
export type IndustryId = 'retail' | 'agriculture' | 'automotive' | 'hospitality' | 'pharmacy' | 'childcare' | 'travel'

export type Project = Readonly<{
  id: ProjectId
  category: Category
  serviceId: ServiceId
  clientKey?: string
  logo?: ImageAsset
  screenshot?: ImageAsset
  url?: string
  isPrivate?: boolean
}>

export const projects: readonly Project[] = [
  { id: 'dotPharm', category: 'commerce', serviceId: 'commerce', logo: { src: dotPharm, width: 480, height: 480 }, url: 'https://dotpharam.ps' },
  { id: 'ihmom', category: 'commerce', serviceId: 'commerce', logo: { src: ihmom, width: 358, height: 480 }, url: 'https://www.ihmom-store.com' },
  { id: 'legend', category: 'automotive', serviceId: 'web', logo: { src: legend, width: 480, height: 480 }, url: 'https://legendmotorsps.com' },
  { id: 'tomoor', category: 'menu', serviceId: 'web', logo: { src: tomoor, width: 800, height: 800 }, url: 'https://tomoorcafe.com' },
  { id: 'arkanTravel', clientKey: 'arkan', category: 'travel', serviceId: 'web', logo: { src: arkanTravel, width: 480, height: 309 }, url: 'https://arkan-travel.vercel.app/' },
  { id: 'anesa', category: 'corporate', serviceId: 'web', logo: { src: anesa, width: 458, height: 480 }, url: 'https://anesa-kids-center.com' },
  { id: 'turmusayya', category: 'showcase', serviceId: 'web', logo: { src: turmusayya, width: 480, height: 480 }, url: 'https://turmusayyasweet.com' },
  { id: 'emElyas', category: 'showcase', serviceId: 'web', logo: { src: emElyas, width: 480, height: 477 }, url: 'https://emelyasdates.pages.dev' },
  { id: 'flock', category: 'management', serviceId: 'business', logo: { src: flock, width: 480, height: 475 }, isPrivate: true },
  { id: 'arkanCrm', clientKey: 'arkan', category: 'management', serviceId: 'business', logo: { src: arkanTravel, width: 480, height: 309 }, isPrivate: true },
]

export const clientLogos: readonly Project[] = projects.filter(
  (project, index, all) =>
    all.findIndex(item => (item.clientKey ?? item.id) === (project.clientKey ?? project.id)) === index,
)

export const devStageIds: readonly DevStageId[] = ['discovery', 'architecture', 'build', 'qa', 'launch']
export const problemIds: readonly ProblemId[] = ['paper', 'branches', 'orders', 'reporting']
export const architectureNodeIds: readonly ArchitectureNodeId[] = ['client', 'api', 'auth', 'database', 'reports']
export const industryIds: readonly IndustryId[] = ['pharmacy', 'retail', 'automotive', 'travel', 'hospitality', 'agriculture', 'childcare']

export const serviceFeedbackConfig: Record<ServiceId, {
  rating: number | null
  reviewCount: number
  referenceProjectIds: readonly ProjectId[]
}> = {
  web: { rating: 5, reviewCount: 6, referenceProjectIds: ['legend', 'tomoor', 'arkanTravel'] },
  commerce: { rating: 4.9, reviewCount: 2, referenceProjectIds: ['dotPharm', 'ihmom'] },
  business: { rating: 5, reviewCount: 2, referenceProjectIds: ['flock', 'arkanCrm'] },
  mobile: { rating: null, reviewCount: 0, referenceProjectIds: [] },
}

export const roiDefaults = {
  teamSizeMin: 1,
  teamSizeMax: 40,
  teamSizeDefault: 6,
  hoursMin: 2,
  hoursMax: 25,
  hoursDefault: 8,
  reductionRatio: 0.45,
  assumedHourlyRateUsd: 12,
  weeksPerYear: 50,
} as const
