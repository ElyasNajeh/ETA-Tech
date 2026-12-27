import { company, emailLink, route } from '../config'
import { useCopy } from '../i18n'
import { Action } from '../components/Shared'
import type { LegalPageProps, PageProps } from '../components/Shared'

const lastUpdated = '2026-12-27'

export function Legal({ language, page }: LegalPageProps) {
  const copy = useCopy(language)
  const legal = copy.legal[page]
  const date = new Intl.DateTimeFormat(language === 'ar' ? 'ar-PS' : 'en', {
    dateStyle: 'long',
    timeZone: 'UTC',
    calendar: 'gregory',
  }).format(new Date(lastUpdated))

  return (
    <article className="wrap legal-page">
      <header>
        <h1>{copy.nav[page]}</h1>
        <p className="legal-date">
          {copy.ui.updated} <time dateTime={lastUpdated}>{date}</time>
        </p>
        <p className="page-lead">{legal.intro}</p>
      </header>
      {legal.sections.map(section => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          <p>{section.body}</p>
        </section>
      ))}
      <a className="legal-email" href={emailLink(company.email)}>
        <bdi>{company.email}</bdi>
      </a>
    </article>
  )
}

export function NotFound({ language }: PageProps) {
  const { missing } = useCopy(language)
  return (
    <section className="wrap status-page">
      <p className="eyebrow">
        <bdi>404</bdi>
      </p>
      <h1>{missing.title}</h1>
      <p>{missing.body}</p>
      <Action to={route(language, 'home')}>{missing.action}</Action>
    </section>
  )
}
