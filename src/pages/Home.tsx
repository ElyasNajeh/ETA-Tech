import { ArrowDown } from 'lucide-react'
import { company, route } from '../config'
import { brandLogo, projects, services } from '../data'
import { useCopy } from '../i18n'
import { ProjectList } from '../components/ProjectList'
import { Action, ContactCta, LogoImage, TextLink } from '../components/Shared'
import type { PageProps } from '../components/Shared'

export function Home({ language }: PageProps) {
  const copy = useCopy(language)
  const { home, ui } = copy
  return <>
    <section className="home-hero">
      <div className="wrap hero-inner">
        <div className="hero-content">
          <p className="eyebrow">{home.specialty}</p>
          <h1>{home.lineOne}<br /><span>{home.lineTwo}</span></h1>
          <p className="hero-lead">{home.intro}</p>
          <div className="hero-actions">
            <Action to={route(language, 'work')}>{ui.exploreWork}</Action>
            <Action to={route(language, 'contact')} quiet>{ui.contact}</Action>
          </div>
        </div>
        <div className="hero-identity" aria-hidden="true">
          <div className="hero-orbit">
            <span className="hero-axis" />
            <div className="hero-emblem"><LogoImage asset={brandLogo} name={company.name} decorative eager priority fallback={<bdi>ETA</bdi>} /></div>
          </div>
          <div className="hero-caption"><bdi>{company.fullName}</bdi></div>
        </div>
        <a href="#introduction" className="hero-scroll" aria-label={copy.nav.about}><ArrowDown size={19} aria-hidden="true" /></a>
      </div>
    </section>
    <section className="company-intro" id="introduction">
      <div className="wrap intro-inner">
        <h2 className="eyebrow">{copy.nav.about}</h2>
        <div><p>{home.summary}</p><TextLink to={route(language, 'about')}>{ui.readAbout}</TextLink></div>
      </div>
    </section>
    <section className="section section-tinted">
      <div className="wrap">
        <div className="section-heading">
          <div><p className="eyebrow">{copy.nav.services}</p><h2>{home.serviceTitle}</h2></div>
          <TextLink to={route(language, 'services')}>{ui.allServices}</TextLink>
        </div>
        <ul className="service-preview">
          {services.map(({ id, icon: Icon }) => {
            const item = copy.services.items[id]
            return <li key={id}>
              <Icon size={26} strokeWidth={1.7} aria-hidden="true" />
              <h3>{item.title}</h3><p>{item.body}</p>
            </li>
          })}
        </ul>
      </div>
    </section>
    {projects.length > 0 && <>
      <section className="section work-preview">
        <div className="wrap">
          <div className="section-heading">
            <div><p className="eyebrow">{copy.nav.work}</p><h2>{home.workTitle}</h2></div>
            <TextLink to={route(language, 'work')}>{ui.allWork}</TextLink>
          </div>
          <ProjectList language={language} projects={projects.slice(0, 3)} />
        </div>
      </section>
      <section className="section clients-section">
        <div className="wrap">
          <div className="section-heading"><h2>{home.clientTitle}</h2></div>
          <ul className="client-grid">
            {projects.map(({ id, logo }) => <li key={id} data-project={id}><LogoImage asset={logo} name={copy.work.projects[id].title} /></li>)}
          </ul>
        </div>
      </section>
    </>}
    <ContactCta language={language} />
  </>
}
