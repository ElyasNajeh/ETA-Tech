import type { Page } from '../config'
import type {
  ArchitectureNodeId,
  Category,
  DevStageId,
  IndustryId,
  ProblemId,
  ProjectId,
  ServiceId,
} from '../data'

type Section = { title: string; body: string }

export type ServiceCopy = Section & {
  problem: string
  implementation: string
  deliverablesTitle: string
  examples: string[]
  metricSummary: string
  quote: string
  quoteAuthor: string
  quoteRole: string
  ratingLabel: string
}

export type ProjectCopy = Section & {
  problem: string
  solution: string
  outcome: string
  modules: string[]
  integrations: string
  automation: string
  infrastructure: string
}

export type DevStageCopy = {
  code: string
  title: string
  duration: string
  summary: string
  deliverable: string
  clientInput: string
}

export type ProblemCopy = {
  title: string
  bottleneck: string
  solution: string
  capabilities: string[]
  relatedService: ServiceId
  exampleProjectId: ProjectId
}

export type Copy = {
  nav: Record<Page, string>
  ui: Record<
    | 'navigation'
    | 'footerNav'
    | 'exploreSite'
    | 'openMenu'
    | 'closeMenu'
    | 'skip'
    | 'switchLanguage'
    | 'switchToLight'
    | 'switchToDark'
    | 'contact'
    | 'exploreWork'
    | 'readAbout'
    | 'allServices'
    | 'allWork'
    | 'visit'
    | 'privateProject'
    | 'reachUs'
    | 'rights'
    | 'updated'
    | 'email'
    | 'whatsapp'
    | 'instagram'
    | 'facebook'
    | 'external'
    | 'emailAction'
    | 'chatAction'
    | 'viewDetails'
    | 'closeDialog'
    | 'allCategories'
    | 'filterLabel'
    | 'scrollProgress'
    | 'scrollHint',
    string
  >
  home: {
    specialty: string
    lineOne: string
    lineTwo: string
    rotatingStatements: string[]
    intro: string
    summary: string
    statsTitle: string
    stats: { value: number; suffix: string; label: string; detail: string }[]
    serviceTitle: string
    serviceSubtitle: string
    supportTitle: string
    supportEyebrow: string
    supportSubtitle: string
    supportItems: Section[]
    workTitle: string
    workSubtitle: string
    clientTitle: string
    clientSubtitle: string
    cta: string
    ctaDetail: string
  }
  problems: {
    eyebrow: string
    title: string
    subtitle: string
    finderEyebrow: string
    finderTitle: string
    finderSubtitle: string
    exampleLabel: string
    ctaLabel: string
    items: Record<ProblemId, ProblemCopy>
  }
  workflowCompare: {
    eyebrow: string
    title: string
    subtitle: string
    manualLabel: string
    withEtaLabel: string
    columns: { area: string; state: string; impact: string }
    rows: { area: string; manual: string; manualImpact: string; eta: string; etaImpact: string }[]
  }
  roi: {
    eyebrow: string
    title: string
    subtitle: string
    teamLabel: string
    hoursLabel: string
    hoursUnit: string
    peopleUnit: string
    annualHoursLabel: string
    annualCostLabel: string
    weeklySavedLabel: string
    ctaLabel: string
  }
  architecture: {
    eyebrow: string
    title: string
    subtitle: string
    previewLabel: string
    roleLabel: string
    detailsLabel: string
    stackLabel: string
    nodes: Record<ArchitectureNodeId, { title: string; short: string; role: string; details: string; practices: string[] }>
  }
  devCycle: {
    eyebrow: string
    title: string
    subtitle: string
    feedbackLabel: string
    deliverableLabel: string
    durationLabel: string
    clientInputLabel: string
    stages: Record<DevStageId, DevStageCopy>
  }
  industries: {
    eyebrow: string
    title: string
    subtitle: string
    items: Record<IndustryId, { title: string; challenge: string; solution: string }>
  }
  standards: {
    eyebrow: string
    title: string
    subtitle: string
    items: Section[]
  }
  about: {
    headline: string
    lead: string
    approach: Section
    principles: string
    principlesHint: string
    values: (Section & { practice: string })[]
  }
  services: {
    headline: string
    intro: string
    problemLabel: string
    implementationLabel: string
    solutions: string
    feedbackTitle: string
    linkedProjectsLabel: string
    reviewsLabel: string
    items: Record<ServiceId, ServiceCopy>
  }
  work: {
    headline: string
    intro: string
    empty: string
    problemLabel: string
    solutionLabel: string
    outcomeLabel: string
    modulesLabel: string
    integrationsLabel: string
    automationLabel: string
    infrastructureLabel: string
    categories: Record<Category, string>
    projects: Record<ProjectId, ProjectCopy>
  }
  contact: {
    headline: string
    intro: string
    nextStepsTitle: string
    nextStepsSubtitle: string
    nextSteps: { step: string; title: string; timing: string; body: string }[]
    faqTitle: string
    faqs: { q: string; a: string }[]
  }
  legal: Record<'privacy' | 'terms', { intro: string; sections: Section[] }>
  missing: Section & { action: string }
  error: Section & { action: string }
  seo: Record<Page, string>
}
