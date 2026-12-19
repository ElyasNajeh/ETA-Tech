import { Users, Camera, Languages, Menu, X } from 'lucide-react'
import { useEffect, useRef, useSyncExternalStore } from 'react'
import type { MouseEvent, ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { alternateLocation, company, emailLink, mainPages, rememberLanguage, route, whatsAppLink } from '../config'
import type { Language } from '../config'
import { services } from '../data'
import { useCopy } from '../i18n'
import { Brand, ExternalLink } from './Shared'

function isPrimaryClick(event: MouseEvent) {
  return event.button === 0 && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey
}

const subscribeToHydration = () => () => {}

function LanguageSwitch({ language }: { language: Language }) {
  const copy = useCopy(language)
  const { pathname, search, hash } = useLocation()
  const hydrated = useSyncExternalStore(subscribeToHydration, () => true, () => false)
  const next = language === 'en' ? 'ar' : 'en'
  return <Link
    className="language-switch"
    to={{ pathname: alternateLocation(pathname, next), search: hydrated ? search : '', hash: hydrated ? hash : '' }}
    hrefLang={next} tabIndex={0}
    onClick={event => {
      if (isPrimaryClick(event)) rememberLanguage(next)
    }}
    aria-label={copy.ui.switchLanguage}
  >
    <Languages size={17} aria-hidden="true" />
    <span lang={next} dir={next === 'ar' ? 'rtl' : 'ltr'}>{next === 'ar' ? 'العربية' : 'English'}</span>
  </Link>
}

function Navigation({ language, mobile = false }: { language: Language; mobile?: boolean }) {
  const copy = useCopy(language)
  return <nav aria-label={copy.ui.navigation} className={mobile ? 'mobile-nav' : 'desktop-nav'}>
    <ul>{mainPages.map(page => <li key={page}>
      <NavLink to={route(language, page)} end tabIndex={0}>{copy.nav[page]}</NavLink>
    </li>)}</ul>
  </nav>
}

function Header({ language }: { language: Language }) {
  const copy = useCopy(language)
  const location = useLocation()
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)

  function closeMenu() {
    if (dialog.current?.open) dialog.current.close()
  }

  useEffect(() => {
    if (dialog.current?.open) dialog.current.close()
  }, [location.key])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 900px)')
    const closeOnDesktop = () => {
      if (desktop.matches && dialog.current?.open) dialog.current.close()
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  function closeAfterLink(event: MouseEvent<HTMLElement>) {
    if (isPrimaryClick(event) &&
        event.target instanceof Element && event.target.closest('a')) closeMenu()
  }

  return <header className="site-header">
    <div className="wrap header-inner">
      <Brand language={language} />
      <Navigation language={language} />
      <div className="header-tools flex items-center">
        <LanguageSwitch language={language} />
        <button ref={trigger} className="menu-toggle" type="button" aria-label={copy.ui.openMenu}
          aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
          <Menu aria-hidden="true" size={24} />
        </button>
      </div>
    </div>
    <dialog className="mobile-dialog" ref={dialog} aria-label={copy.ui.navigation}
      onClose={() => {
        if (!dialog.current?.open && document.activeElement === document.body) trigger.current?.focus()
      }}
      onClick={event => { if (event.target === event.currentTarget) closeMenu() }}>
      <div className="mobile-panel" onClick={closeAfterLink}>
        <div className="mobile-top">
          <Brand language={language} />
          <button className="menu-toggle" type="button" aria-label={copy.ui.closeMenu} onClick={closeMenu} autoFocus>
            <X aria-hidden="true" size={24} />
          </button>
        </div>
        <Navigation language={language} mobile />
      </div>
    </dialog>
  </header>
}

function Footer({ language }: { language: Language }) {
  const copy = useCopy(language)
  return <footer className="site-footer">
    <div className="wrap">
      <div className="footer-grid">
        <div className="footer-brand">
          <Brand language={language} />
          <p>{copy.home.intro}</p>
          <div className="social-links">
            <ExternalLink url={company.instagram} label={copy.ui.instagram} detail={copy.ui.external}><Camera size={18} aria-hidden="true" /></ExternalLink>
            <ExternalLink url={company.facebook} label={copy.ui.facebook} detail={copy.ui.external}><Users size={18} aria-hidden="true" /></ExternalLink>
          </div>
        </div>
        <nav aria-label={copy.ui.footerNav} className="footer-links">
          <h2>{copy.ui.exploreSite}</h2>
          <ul>{mainPages.map(page => <li key={page}><Link to={route(language, page)}>{copy.nav[page]}</Link></li>)}</ul>
        </nav>
        <div className="footer-links">
          <h2>{copy.nav.services}</h2>
          <ul>{services.map(service => <li key={service.id}>
            <Link to={`${route(language, 'services')}#${service.id}`}>{copy.services.items[service.id].title}</Link>
          </li>)}</ul>
        </div>
        <div className="footer-links">
          <h2>{copy.ui.reachUs}</h2>
          <ul>
            <li><a href={emailLink(company.email)}><bdi>{company.email}</bdi></a></li>
            <li><ExternalLink url={whatsAppLink(company.phone)} label={`${copy.ui.whatsapp} ${company.phone}`} detail={copy.ui.external}>
              {copy.ui.whatsapp}<br /><bdi>{company.phone}</bdi>
            </ExternalLink></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getUTCFullYear()} <bdi>{company.name}</bdi>. {copy.ui.rights}</p>
        <div><Link to={route(language, 'privacy')}>{copy.nav.privacy}</Link><Link to={route(language, 'terms')}>{copy.nav.terms}</Link></div>
      </div>
    </div>
  </footer>
}

export function Layout({ language, children }: { language: Language; children: ReactNode }) {
  const copy = useCopy(language)
  return <>
    <a className="skip-link" href="#main-content" tabIndex={0}>{copy.ui.skip}</a>
    <Header language={language} />
    <main id="main-content" tabIndex={-1}>{children}</main>
    <Footer language={language} />
  </>
}
