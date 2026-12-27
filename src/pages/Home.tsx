import { useEffect, useState } from 'react'
import { FolderKanban, GitBranch, LineChart, ShoppingCart } from 'lucide-react'
import { company, route } from '../config'
import { problemIds, projects, services } from '../data'
import type { ProblemId } from '../data'
import { useCopy } from '../i18n'
import { EagleWingDivider, HeroEagleArrival, HeroNetworkBackground } from '../components/EagleMotion'
import { ProjectList } from '../components/ProjectList'
import { Action, ContactCta, TextLink } from '../components/Shared'
import type { PageProps } from '../components/Shared'
import { ClientMarquee } from '../components/SystemShowcase'
import { AnimatedNumber } from '../components/ui/animated-number'

const problemIcons: Record<ProblemId, typeof FolderKanban> = {
  paper: FolderKanban,
  branches: GitBranch,
  orders: ShoppingCart,
  reporting: LineChart,
}

function RotatingStatement({ statements }: { statements: readonly string[] }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (statements.length <= 1) return
    const reduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const timer = window.setInterval(() => {
      setIndex(prev => (prev + 1) % statements.length)
    }, 4400)
    return () => window.clearInterval(timer)
  }, [statements.length])

  return (
    <p className="hero-rotating" aria-live="polite">
      <span key={index} className="hero-rotating-text">
        {statements[index]}
      </span>
    </p>
  )
}

export function Home({ language }: PageProps) {
  const copy = useCopy(language)
  const { home, ui, problems } = copy
  const numberLocale = language === 'ar' ? 'ar-EG' : 'en-US'

  return (
    <>
      <section className="home-hero">
        <HeroNetworkBackground />
        <div className="wrap hero-inner">
          <div className="hero-content">
            <p className="eyebrow">{home.specialty}</p>
            <h1 className="page-title-reveal">
              {home.lineOne}
              <br />
              <span>{home.lineTwo}</span>
            </h1>
            <p className="hero-lead">{home.intro}</p>
            <RotatingStatement statements={home.rotatingStatements} />
            <div className="hero-actions">
              <Action to={route(language, 'work')}>{ui.exploreWork}</Action>
              <Action to={route(language, 'contact')} quiet>
                {ui.contact}
              </Action>
            </div>
          </div>

          <HeroEagleArrival fullName={company.fullName} />
        </div>
      </section>

      <section className="company-intro" id="introduction">
        <div className="wrap intro-inner">
          <h2 className="eyebrow">{copy.nav.about}</h2>
          <div>
            <p>{home.summary}</p>
            <TextLink to={route(language, 'about')}>{ui.readAbout}</TextLink>
          </div>
        </div>
      </section>

      <section className="stats-band" aria-label={home.statsTitle}>
        <div className="wrap">
          <ul className="stats-grid">
            {home.stats.map(stat => (
              <li key={stat.label}>
                <p className="stat-value">
                  <AnimatedNumber value={stat.value} suffix={stat.suffix} locale={numberLocale} />
                </p>
                <p className="stat-label">{stat.label}</p>
                <p className="stat-detail">{stat.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="problems">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{problems.eyebrow}</p>
              <h2>{problems.title}</h2>
            </div>
          </div>

          <ul className="problems-simple-grid">
            {problemIds.map(id => {
              const Icon = problemIcons[id]
              const item = problems.items[id]
              return (
                <li key={id} className="problem-simple-item">
                  <Icon size={42} strokeWidth={1.5} className="problem-simple-icon" aria-hidden="true" />
                  <h3>{item.title}</h3>
                  <p>{item.short}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="section section-tinted" id="capabilities">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{copy.nav.services}</p>
              <h2>{home.serviceTitle}</h2>
            </div>
            <TextLink to={route(language, 'services')}>{ui.allServices}</TextLink>
          </div>
          <ul className="service-preview">
            {services.map(({ id, icon: Icon }) => {
              const item = copy.services.items[id]
              return (
                <li key={id}>
                  <Icon size={26} strokeWidth={1.7} aria-hidden="true" />
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {projects.length > 0 && (
        <>
          <EagleWingDivider />
          <section className="section work-preview">
            <div className="wrap">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">{copy.nav.work}</p>
                  <h2>{home.workTitle}</h2>
                </div>
                <TextLink to={route(language, 'work')}>{ui.allWork}</TextLink>
              </div>
              <ProjectList language={language} projects={projects.slice(0, 3)} enableDetails />
            </div>
          </section>
          <ClientMarquee language={language} />
        </>
      )}

      <ContactCta language={language} />
    </>
  )
}
