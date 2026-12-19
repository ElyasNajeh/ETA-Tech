import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useCallback, useState } from 'react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { company, route, secureExternalUrl } from '../config'
import type { Language, Page } from '../config'
import { brandMark } from '../data'
import type { ImageAsset } from '../data'
import { useCopy } from '../i18n'

export function Arrow() {
  return <ArrowRight className="directional" size={18} aria-hidden="true" />
}

export function DiagonalArrow() {
  return <ArrowUpRight className="directional" size={17} aria-hidden="true" />
}

export function Action({ to, children, quiet = false }: { to: string; children: ReactNode; quiet?: boolean }) {
  return <Link className={quiet ? 'action action-quiet' : 'action'} to={to}>{children}<Arrow /></Link>
}

export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  return <Link className="text-link" to={to}>{children}<Arrow /></Link>
}

export function ExternalLink({ url, label, detail, className, children }: {
  url?: string; label: string; detail: string; className?: string; children: ReactNode
}) {
  const href = secureExternalUrl(url)
  if (!href) return null
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (${detail})`}>
    {children}
  </a>
}

type LogoImageProps = {
  asset?: ImageAsset
  name: string
  eager?: boolean
  decorative?: boolean
  priority?: boolean
  className?: string
  fallback?: ReactNode
}

export function LogoImage({ asset, fallback, ...props }: LogoImageProps) {
  const replacement = fallback ?? (props.decorative ? null : <bdi className="logo-text">{props.name}</bdi>)
  if (!asset?.src) return replacement
  return <ImageSource key={asset.src} asset={asset} fallback={replacement} {...props} />
}

function ImageSource({ asset, name, eager, decorative, priority, className, fallback }: LogoImageProps & { asset: ImageAsset }) {
  const [failed, setFailed] = useState(false)
  const checkImage = useCallback((image: HTMLImageElement | null) => {
    // An image in prerendered HTML can fail before React attaches its handlers.
    if (image?.complete && image.naturalWidth === 0) setFailed(true)
  }, [])

  if (failed) return fallback
  return <img
    ref={checkImage} className={className}
    src={asset.src} width={asset.width} height={asset.height} alt={decorative ? '' : name}
    loading={eager ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding={eager ? 'auto' : 'async'}
    onError={() => setFailed(true)}
  />
}

export function Brand({ language }: { language: Language }) {
  return <Link className="brand" to={route(language, 'home')}>
    <span className="brand-image" aria-hidden="true">
      <LogoImage asset={brandMark} name={company.name} eager decorative fallback={<bdi>ETA</bdi>} />
    </span>
    <bdi>{company.name}</bdi>
  </Link>
}

export function PageIntro({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return <section className="page-intro">
    <div className="wrap">
      <p className="eyebrow">{label}</p>
      <h1>{title}</h1>
      <p className="page-lead">{children}</p>
    </div>
  </section>
}

export function ContactCta({ language }: { language: Language }) {
  const content = useCopy(language)
  return <section className="contact-cta">
    <div className="wrap contact-cta-inner">
      <h2>{content.home.cta}</h2>
      <Action to={route(language, 'contact')}>{content.ui.contact}</Action>
    </div>
  </section>
}

export type PageProps = { language: Language }
export type LegalPageProps = PageProps & { page: Extract<Page, 'privacy' | 'terms'> }
