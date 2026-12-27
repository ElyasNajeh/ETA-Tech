import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { brandName, route, secureExternalUrl } from '../config'
import type { Language, Page } from '../config'
import { brandMark } from '../data'
import { useCopy } from '../i18n'
import { ImageWithFade } from './ui/image-with-fade'
import type { ImageWithFadeProps } from './ui/image-with-fade'

export function Arrow() {
  return <ArrowRight className="directional" size={18} aria-hidden="true" />
}

export function DiagonalArrow() {
  return <ArrowUpRight className="directional" size={17} aria-hidden="true" />
}

export function Action({ to, children, quiet = false }: { to: string; children: ReactNode; quiet?: boolean }) {
  return (
    <Link className={quiet ? 'action action-quiet' : 'action'} to={to}>
      {children}
      <Arrow />
    </Link>
  )
}

export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link className="text-link" to={to}>
      {children}
      <Arrow />
    </Link>
  )
}

export function ExternalLink({
  url,
  label,
  detail,
  className,
  children,
}: {
  url?: string
  label: string
  detail: string
  className?: string
  children: ReactNode
}) {
  const href = secureExternalUrl(url)
  if (!href) return null
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (${detail})`}>
      {children}
    </a>
  )
}

export function LogoImage(props: ImageWithFadeProps) {
  return <ImageWithFade {...props} />
}

export function Brand({ language }: { language: Language }) {
  const name = brandName(language)
  return (
    <Link className="brand" to={route(language, 'home')}>
      <span className="brand-image" aria-hidden="true">
        <ImageWithFade asset={brandMark} name={name} eager decorative fallback={<bdi>ETA</bdi>} />
      </span>
      <bdi>{name}</bdi>
    </Link>
  )
}

export function PageIntro({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <section className="page-intro">
      <div className="wrap">
        <p className="eyebrow">{label}</p>
        <h1 className="page-title-reveal">{title}</h1>
        <p className="page-lead">{children}</p>
      </div>
    </section>
  )
}

export function ContactCta({ language }: { language: Language }) {
  const content = useCopy(language)
  return (
    <section className="contact-cta">
      <div className="wrap contact-cta-inner">
        <div>
          <h2>{content.home.cta}</h2>
          <p className="contact-cta-detail">{content.home.ctaDetail}</p>
        </div>
        <Action to={route(language, 'contact')}>{content.ui.contact}</Action>
      </div>
    </section>
  )
}

export type PageProps = { language: Language }
export type LegalPageProps = PageProps & { page: Extract<Page, 'privacy' | 'terms'> }
