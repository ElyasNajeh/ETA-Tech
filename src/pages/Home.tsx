import { useEffect, useState } from 'react'
import { company, route } from '../config'
import { industryIds, projects, services } from '../data'
import { useCopy } from '../i18n'
import { DevelopmentCycle } from '../components/DevelopmentCycle'
import { EagleWingDivider, HeroEagleArrival, HeroNetworkBackground } from '../components/EagleMotion'
import { SavingsEstimator, SolutionFinder, WorkflowComparison } from '../components/InteractiveProof'
import { ProjectList } from '../components/ProjectList'
import { Action, ContactCta, TextLink } from '../components/Shared'
import type { PageProps } from '../components/Shared'
import { ArchitectureBlueprint, ClientMarquee } from '../components/SystemShowcase'
import { AnimatedNumber } from '../components/ui/animated-number'
import { Card, CardContent } from '../components/ui/card'
import { Reveal } from '../components/ui/reveal'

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
  const { home, ui, industries } = copy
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
            <Reveal variant="fade">
              <p>{home.summary}</p>
              <TextLink to={route(language, 'about')}>{ui.readAbout}</TextLink>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="stats-band" aria-label={home.statsTitle}>
        <div className="wrap">
          <ul className="stats-grid">
            {home.stats.map((stat, idx) => (
              <li key={stat.label}>
                <Reveal variant="scale" delay={idx * 60}>
                  <p className="stat-value">
                    <AnimatedNumber value={stat.value} suffix={stat.suffix} locale={numberLocale} />
                  </p>
                  <p className="stat-label">{stat.label}</p>
                  <p className="stat-detail">{stat.detail}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SolutionFinder language={language} />

      <EagleWingDivider />

      <WorkflowComparison language={language} />

      <SavingsEstimator language={language} />

      <section className="section section-tinted" id="capabilities">
        <div className="wrap">
          <Reveal variant="blur">
            <div className="section-heading">
              <div>
                <p className="eyebrow">{copy.nav.services}</p>
                <h2>{home.serviceTitle}</h2>
                <p className="section-subtitle">{home.serviceSubtitle}</p>
              </div>
              <TextLink to={route(language, 'services')}>{ui.allServices}</TextLink>
            </div>
          </Reveal>
          <ul className="service-preview">
            {services.map(({ id, icon: Icon }, idx) => {
              const item = copy.services.items[id]
              return (
                <li key={id}>
                  <Reveal variant="fade" delay={idx * 70}>
                    <Icon size={26} strokeWidth={1.7} aria-hidden="true" />
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </Reveal>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <ArchitectureBlueprint language={language} />

      <DevelopmentCycle language={language} />

      <section className="section" id="after-launch">
        <div className="wrap">
          <Reveal variant="blur">
            <div className="section-heading">
              <div>
                <p className="eyebrow">{home.supportEyebrow}</p>
                <h2>{home.supportTitle}</h2>
                <p className="section-subtitle">{home.supportSubtitle}</p>
              </div>
            </div>
          </Reveal>
          <div className="support-grid">
            {home.supportItems.map((item, idx) => (
              <Reveal key={item.title} variant="scale" delay={idx * 60} className="grid-card-reveal">
                <Card className="support-card equal-card">
                  <CardContent className="support-card-inner">
                    <span className="support-index" aria-hidden="true">
                      <bdi>0{idx + 1}</bdi>
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tinted" id="industries">
        <div className="wrap">
          <Reveal variant="blur">
            <div className="section-heading">
              <div>
                <p className="eyebrow">{industries.eyebrow}</p>
                <h2>{industries.title}</h2>
                <p className="section-subtitle">{industries.subtitle}</p>
              </div>
            </div>
          </Reveal>
          <div className="industries-grid">
            {industryIds.map((id, idx) => {
              const item = industries.items[id]
              return (
                <Reveal key={id} variant="scale" delay={idx * 50} className="grid-card-reveal">
                  <Card className="industry-card equal-card">
                    <CardContent className="industry-card-inner">
                      <h3>{item.title}</h3>
                      <p className="industry-challenge">{item.challenge}</p>
                      <p className="industry-solution">{item.solution}</p>
                    </CardContent>
                  </Card>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {projects.length > 0 && (
        <>
          <EagleWingDivider />
          <section className="section work-preview">
            <div className="wrap">
              <Reveal variant="blur">
                <div className="section-heading">
                  <div>
                    <p className="eyebrow">{copy.nav.work}</p>
                    <h2>{home.workTitle}</h2>
                    <p className="section-subtitle">{home.workSubtitle}</p>
                  </div>
                  <TextLink to={route(language, 'work')}>{ui.allWork}</TextLink>
                </div>
              </Reveal>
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
