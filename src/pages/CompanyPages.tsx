import { Users, Camera, Mail, MessageCircle } from 'lucide-react'
import { company, emailLink, whatsAppLink } from '../config'
import { projects, services } from '../data'
import { useCopy } from '../i18n'
import { ProjectList } from '../components/ProjectList'
import { ContactCta, DiagonalArrow, ExternalLink, PageIntro } from '../components/Shared'
import type { PageProps } from '../components/Shared'

export function About({ language }: PageProps) {
  const copy = useCopy(language)
  const { about } = copy
  return <>
    <PageIntro label={copy.nav.about} title={about.headline}>{about.lead}</PageIntro>
    <section className="section">
      <div className="wrap prose-split">
        <h2>{about.approach.title}</h2><p>{about.approach.body}</p>
      </div>
    </section>
    <section className="section section-tinted">
      <div className="wrap">
        <div className="section-heading"><h2>{about.principles}</h2></div>
        <ul className="principles">
          {about.values.map(value => <li key={value.title}><h3>{value.title}</h3><p>{value.body}</p></li>)}
        </ul>
      </div>
    </section>
    <ContactCta language={language} />
  </>
}

export function Services({ language }: PageProps) {
  const copy = useCopy(language)
  return <>
    <PageIntro label={copy.nav.services} title={copy.services.headline}>{copy.services.intro}</PageIntro>
    <div className="wrap service-details">
      {services.map(({ id, icon: Icon }) => {
        const service = copy.services.items[id]
        return <section key={id} className="service-detail" id={id} tabIndex={-1}>
          <div>
            <span className="service-icon"><Icon size={26} aria-hidden="true" strokeWidth={1.7} /></span>
            <h2>{service.title}</h2><p>{service.body}</p>
          </div>
          <div>
            <h3>{copy.services.solutions}</h3>
            <ul>{service.examples.map(example => <li key={example}>{example}</li>)}</ul>
          </div>
        </section>
      })}
    </div>
    <ContactCta language={language} />
  </>
}

export function Work({ language }: PageProps) {
  const copy = useCopy(language)
  return <>
    <PageIntro label={copy.nav.work} title={copy.work.headline}>{copy.work.intro}</PageIntro>
    <section className="section portfolio-section">
      <div className="wrap">
        <h2 className="sr-only">{copy.nav.work}</h2>
        <ProjectList language={language} projects={projects} />
      </div>
    </section>
    <ContactCta language={language} />
  </>
}

export function Contact({ language }: PageProps) {
  const copy = useCopy(language)
  const { ui } = copy
  return <>
    <PageIntro label={copy.nav.contact} title={copy.contact.headline}>{copy.contact.intro}</PageIntro>
    <section className="section">
      <div className="wrap">
        <h2 className="sr-only">{ui.reachUs}</h2>
        <div className="contact-grid">
          <article className="contact-method">
            <Mail size={24} aria-hidden="true" />
            <h3>{ui.email}</h3><p><bdi>{company.email}</bdi></p>
            <a className="text-link" href={emailLink(company.email)}>{ui.emailAction}<DiagonalArrow /></a>
          </article>
          <article className="contact-method">
            <MessageCircle size={24} aria-hidden="true" />
            <h3>{ui.whatsapp}</h3><p><bdi>{company.phone}</bdi></p>
            <ExternalLink className="text-link" url={whatsAppLink(company.phone)} label={`${ui.chatAction} · ${ui.whatsapp}`} detail={ui.external}>
              {ui.chatAction}<DiagonalArrow />
            </ExternalLink>
          </article>
          {([
            { label: ui.instagram, url: company.instagram, icon: Camera },
            { label: ui.facebook, url: company.facebook, icon: Users },
          ]).map(({ label, url, icon: Icon }) =>
            <ExternalLink key={label} className="contact-social" url={url} label={label} detail={ui.external}>
              <Icon size={22} aria-hidden="true" /><span>{label}</span><DiagonalArrow />
            </ExternalLink>,
          )}
        </div>
      </div>
    </section>
  </>
}
