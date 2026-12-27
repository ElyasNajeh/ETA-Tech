import { Mail, MessageCircle } from 'lucide-react'
import { useState } from 'react'
import { company, emailLink, whatsAppLink } from '../config'
import { projects, services } from '../data'
import type { Category } from '../data'
import { useCopy } from '../i18n'
import { DevelopmentCycle } from '../components/DevelopmentCycle'
import { EagleWingDivider } from '../components/EagleMotion'
import { ProjectList } from '../components/ProjectList'
import { ServiceRating } from '../components/ServiceRating'
import { ContactCta, DiagonalArrow, ExternalLink, PageIntro } from '../components/Shared'
import type { PageProps } from '../components/Shared'
import { FacebookIcon, InstagramIcon } from '../components/SocialIcons'
import { Button } from '../components/ui/button'
import { Card, CardContent } from '../components/ui/card'
import { CollapsibleItem } from '../components/ui/collapsible'
import { Reveal } from '../components/ui/reveal'

export function About({ language }: PageProps) {
  const copy = useCopy(language)
  const { about, standards } = copy
  const [openValue, setOpenValue] = useState<string | null>(about.values[0]?.title ?? null)

  return (
    <>
      <PageIntro label={copy.nav.about} title={about.headline}>
        {about.lead}
      </PageIntro>

      <section className="section">
        <div className="wrap prose-split">
          <Reveal variant="blur">
            <h2>{about.approach.title}</h2>
          </Reveal>
          <Reveal variant="fade" delay={70}>
            <p>{about.approach.body}</p>
          </Reveal>
        </div>
      </section>

      <section className="section section-tinted" id="our-values">
        <div className="wrap">
          <Reveal variant="blur">
            <div className="section-heading">
              <div>
                <p className="eyebrow">{about.principles}</p>
                <h2>{about.principles}</h2>
                <p className="section-subtitle">{about.principlesHint}</p>
              </div>
            </div>
          </Reveal>

          <div className="values-accordion">
            {about.values.map(value => {
              const isOpen = openValue === value.title
              return (
                <CollapsibleItem
                  key={value.title}
                  title={<span className="value-title">{value.title}</span>}
                  open={isOpen}
                  onToggle={() => setOpenValue(isOpen ? null : value.title)}
                  className="value-item"
                >
                  <p className="value-body">{value.body}</p>
                  <p className="value-practice">{value.practice}</p>
                </CollapsibleItem>
              )
            })}
          </div>
        </div>
      </section>

      <EagleWingDivider />

      <section className="section" id="standards">
        <div className="wrap">
          <Reveal variant="blur">
            <div className="section-heading">
              <div>
                <p className="eyebrow">{standards.eyebrow}</p>
                <h2>{standards.title}</h2>
                <p className="section-subtitle">{standards.subtitle}</p>
              </div>
            </div>
          </Reveal>
          <ul className="standards-grid">
            {standards.items.map((item, idx) => (
              <li key={item.title} className="grid-card-item">
                <Reveal variant="scale" delay={idx * 50} className="grid-card-reveal">
                  <Card className="standard-card equal-card">
                    <CardContent className="standard-card-inner">
                      <span className="support-index" aria-hidden="true">
                        <bdi>0{idx + 1}</bdi>
                      </span>
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                    </CardContent>
                  </Card>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <DevelopmentCycle language={language} />

      <ContactCta language={language} />
    </>
  )
}

export function Services({ language }: PageProps) {
  const copy = useCopy(language)
  return (
    <>
      <PageIntro label={copy.nav.services} title={copy.services.headline}>
        {copy.services.intro}
      </PageIntro>

      <div className="wrap service-details">
        {services.map(({ id, icon: Icon }) => {
          const service = copy.services.items[id]
          return (
            <section key={id} className="service-detail" id={id} tabIndex={-1}>
              <div className="service-detail-main">
                <div className="service-detail-top">
                  <span className="service-icon">
                    <Icon size={26} aria-hidden="true" strokeWidth={1.7} />
                  </span>
                  <span className="service-metric-summary">{service.metricSummary}</span>
                </div>
                <h2>{service.title}</h2>
                <p className="service-detail-lead">{service.body}</p>

                <dl className="service-spec-list">
                  <div>
                    <dt>{copy.services.problemLabel}</dt>
                    <dd>{service.problem}</dd>
                  </div>
                  <div>
                    <dt>{copy.services.implementationLabel}</dt>
                    <dd>{service.implementation}</dd>
                  </div>
                </dl>
              </div>

              <div className="service-detail-side">
                <h3>{copy.services.solutions}</h3>
                <ul className="service-examples">
                  {service.examples.map(example => (
                    <li key={example}>{example}</li>
                  ))}
                </ul>

                <ServiceRating language={language} serviceId={id} />
              </div>
            </section>
          )
        })}
      </div>

      <ContactCta language={language} />
    </>
  )
}

export function Work({ language }: PageProps) {
  const copy = useCopy(language)
  const [filter, setFilter] = useState<'all' | Category>('all')

  const presentCategories = Array.from(new Set(projects.map(p => p.category)))
  const filtered = filter === 'all' ? projects : projects.filter(p => p.category === filter)

  return (
    <>
      <PageIntro label={copy.nav.work} title={copy.work.headline}>
        {copy.work.intro}
      </PageIntro>

      <section className="section portfolio-section">
        <div className="wrap">
          <h2 className="sr-only">{copy.nav.work}</h2>

          {projects.length > 0 && (
            <div className="portfolio-filters" role="group" aria-label={copy.ui.filterLabel}>
              <Button
                variant={filter === 'all' ? 'default' : 'outline'}
                size="sm"
                aria-pressed={filter === 'all'}
                onClick={() => setFilter('all')}
              >
                {copy.ui.allCategories}
              </Button>
              {presentCategories.map(category => (
                <Button
                  key={category}
                  variant={filter === category ? 'default' : 'outline'}
                  size="sm"
                  aria-pressed={filter === category}
                  onClick={() => setFilter(category)}
                >
                  {copy.work.categories[category]}
                </Button>
              ))}
            </div>
          )}

          <ProjectList language={language} projects={filtered} enableDetails />
        </div>
      </section>

      <ContactCta language={language} />
    </>
  )
}

export function Contact({ language }: PageProps) {
  const copy = useCopy(language)
  const { ui, contact } = copy
  const [openFaq, setOpenFaq] = useState<string | null>(contact.faqs[0]?.q ?? null)

  return (
    <>
      <PageIntro label={copy.nav.contact} title={contact.headline}>
        {contact.intro}
      </PageIntro>

      <section className="section">
        <div className="wrap contact-layout">
          <div className="contact-channels">
            <h2 className="sr-only">{ui.reachUs}</h2>
            <div className="contact-grid">
              <article className="contact-method">
                <Mail size={24} aria-hidden="true" />
                <h3>{ui.email}</h3>
                <p>
                  <bdi>{company.email}</bdi>
                </p>
                <a className="text-link" href={emailLink(company.email)}>
                  {ui.emailAction}
                  <DiagonalArrow />
                </a>
              </article>

              <article className="contact-method">
                <MessageCircle size={24} aria-hidden="true" />
                <h3>{ui.whatsapp}</h3>
                <p>
                  <bdi>{company.phone}</bdi>
                </p>
                <ExternalLink
                  className="text-link"
                  url={whatsAppLink(company.phone)}
                  label={`${ui.chatAction} ${ui.whatsapp}`}
                  detail={ui.external}
                >
                  {ui.chatAction}
                  <DiagonalArrow />
                </ExternalLink>
              </article>

              {[
                { label: ui.facebook, url: company.facebook, icon: FacebookIcon },
                { label: ui.instagram, url: company.instagram, icon: InstagramIcon },
              ].map(({ label, url, icon: Icon }) => (
                <ExternalLink key={label} className="contact-social" url={url} label={label} detail={ui.external}>
                  <Icon size={20} />
                  <span>{label}</span>
                  <DiagonalArrow />
                </ExternalLink>
              ))}
            </div>
          </div>

          <aside className="next-steps-panel" aria-label={contact.nextStepsTitle}>
            <h2>{contact.nextStepsTitle}</h2>
            <p className="next-steps-subtitle">{contact.nextStepsSubtitle}</p>
            <ol className="next-steps-list">
              {contact.nextSteps.map(item => (
                <li key={item.step} className="next-step-item">
                  <span className="next-step-num" aria-hidden="true">
                    <bdi>{item.step}</bdi>
                  </span>
                  <div>
                    <div className="next-step-head">
                      <h3>{item.title}</h3>
                      <span className="next-step-timing">{item.timing}</span>
                    </div>
                    <p>{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>

      <section className="section section-tinted" id="faq">
        <div className="wrap faq-wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{contact.faqTitle}</p>
              <h2>{contact.faqTitle}</h2>
            </div>
          </div>
          <div className="values-accordion">
            {contact.faqs.map(faq => {
              const isOpen = openFaq === faq.q
              return (
                <CollapsibleItem
                  key={faq.q}
                  title={<span className="value-title">{faq.q}</span>}
                  open={isOpen}
                  onToggle={() => setOpenFaq(isOpen ? null : faq.q)}
                  className="value-item"
                >
                  <p className="value-body">{faq.a}</p>
                </CollapsibleItem>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
