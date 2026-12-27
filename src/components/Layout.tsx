import {
  BriefcaseBusiness,
  FolderKanban,
  Home,
  Info,
  Languages,
  Mail,
  Moon,
  PanelLeft,
  Sun,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { MouseEvent, ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { alternateLocation, brandName, company, emailLink, mainPages, rememberLanguage, route, whatsAppLink } from '../config'
import type { Language, Page } from '../config'
import { services } from '../data'
import { useCopy } from '../i18n'
import { ColorScheme, useColorScheme } from '../theme'
import { Action, Brand, ExternalLink } from './Shared'
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './SocialIcons'

function isPrimaryClick(event: MouseEvent) {
  return event.button === 0 && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey
}

const subscribeToHydration = () => () => {}

const sidebarIcons: Record<'home' | 'about' | 'services' | 'work' | 'contact', typeof Home> = {
  home: Home,
  services: BriefcaseBusiness,
  work: FolderKanban,
  about: Info,
  contact: Mail,
}

function ScrollProgress({ label }: { label: string }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let ticking = false
    function update() {
      const scrollTop = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(100, Math.max(0, (scrollTop / max) * 100)) : 0)
      ticking = false
    }
    function onScroll() {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div
      className="scroll-progress-track"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress)}
    >
      <span className="scroll-progress-bar" style={{ transform: `scaleX(${progress / 100})` }} />
    </div>
  )
}

function ThemeToggle({ language }: { language: Language }) {
  const copy = useCopy(language)
  const { resolvedTheme, toggleTheme } = useColorScheme()
  const isDark = resolvedTheme === ColorScheme.Dark
  const label = isDark ? copy.ui.switchToLight : copy.ui.switchToDark

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >
      {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
    </button>
  )
}

function LanguageSwitch({ language, onSwitch }: { language: Language; onSwitch?: () => void }) {
  const copy = useCopy(language)
  const { pathname, search, hash } = useLocation()
  const hydrated = useSyncExternalStore(subscribeToHydration, () => true, () => false)
  const next = language === 'en' ? 'ar' : 'en'
  return (
    <Link
      className="language-switch"
      to={{ pathname: alternateLocation(pathname, next), search: hydrated ? search : '', hash: hydrated ? hash : '' }}
      state={{ preserveScroll: true, scrollY: typeof window !== 'undefined' ? window.scrollY : 0 }}
      hrefLang={next}
      tabIndex={0}
      onClick={event => {
        if (isPrimaryClick(event)) {
          rememberLanguage(next)
          onSwitch?.()
        }
      }}
      aria-label={copy.ui.switchLanguage}
    >
      <Languages size={16} aria-hidden="true" />
      <span lang={next} dir={next === 'ar' ? 'rtl' : 'ltr'}>
        {next === 'ar' ? 'العربية' : 'English'}
      </span>
    </Link>
  )
}

function HeaderSocials({ language }: { language: Language }) {
  const copy = useCopy(language)
  return (
    <div className="header-socials">
      <ExternalLink
        url={company.facebook}
        label={copy.ui.facebook}
        detail={copy.ui.external}
        className="header-social-link"
      >
        <FacebookIcon size={17} />
      </ExternalLink>
      <ExternalLink
        url={company.instagram}
        label={copy.ui.instagram}
        detail={copy.ui.external}
        className="header-social-link"
      >
        <InstagramIcon size={17} />
      </ExternalLink>
      <ExternalLink
        url={whatsAppLink(company.phone)}
        label={`${copy.ui.whatsapp} ${company.phone}`}
        detail={copy.ui.external}
        className="header-social-link"
      >
        <WhatsAppIcon size={17} />
      </ExternalLink>
    </div>
  )
}

function DesktopNavigation({ language }: { language: Language }) {
  const copy = useCopy(language)
  return (
    <nav aria-label={copy.ui.navigation} className="desktop-nav">
      <ul>
        {mainPages.map(page => (
          <li key={page}>
            <NavLink to={route(language, page)} end tabIndex={0}>
              {copy.nav[page]}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function SidebarLinkItem({
  language,
  page,
  onNavigate,
}: {
  language: Language
  page: Extract<Page, 'home' | 'about' | 'services' | 'work' | 'contact'>
  onNavigate: () => void
}) {
  const copy = useCopy(language)
  const Icon = sidebarIcons[page]
  return (
    <li>
      <NavLink
        to={route(language, page)}
        end
        className="eta-sidebar-link"
        onClick={onNavigate}
      >
        <Icon size={18} aria-hidden="true" />
        <span>{copy.nav[page]}</span>
      </NavLink>
    </li>
  )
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

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <div className="header-start">
          <button
            ref={trigger}
            className="menu-toggle"
            type="button"
            aria-label={copy.ui.openMenu}
            aria-haspopup="dialog"
            onClick={() => dialog.current?.showModal()}
          >
            <PanelLeft aria-hidden="true" size={20} />
          </button>
          <Brand language={language} />
        </div>

        <DesktopNavigation language={language} />

        <div className="header-tools">
          <HeaderSocials language={language} />
          <span className="header-divider" aria-hidden="true" />
          <LanguageSwitch language={language} />
          <ThemeToggle language={language} />
        </div>
      </div>

      <ScrollProgress label={copy.ui.scrollProgress} />

      {/* Unique ETA mobile sidebar drawer anchored to reading start edge */}
      <dialog
        className="eta-sidebar-dialog"
        ref={dialog}
        aria-label={copy.ui.navigation}
        onClose={() => {
          if (!dialog.current?.open && document.activeElement === document.body) trigger.current?.focus()
        }}
        onClick={event => {
          if (event.target === event.currentTarget) closeMenu()
        }}
      >
        <div className="eta-sidebar-panel">
          <div className="eta-sidebar-header">
            <Brand language={language} />
            <button
              className="menu-toggle eta-sidebar-close"
              type="button"
              aria-label={copy.ui.closeMenu}
              onClick={closeMenu}
              autoFocus
            >
              <X aria-hidden="true" size={20} />
            </button>
          </div>

          <div className="eta-sidebar-content">
            <nav aria-label={copy.ui.navigation} className="eta-sidebar-nav">
              <div className="eta-sidebar-group">
                <p className="eta-sidebar-label">{language === 'ar' ? 'تصفّح' : 'Browse'}</p>
                <ul>
                  <SidebarLinkItem language={language} page="home" onNavigate={closeMenu} />
                  <SidebarLinkItem language={language} page="services" onNavigate={closeMenu} />
                  <SidebarLinkItem language={language} page="work" onNavigate={closeMenu} />
                </ul>
              </div>

              <div className="eta-sidebar-sep" aria-hidden="true" />

              <div className="eta-sidebar-group">
                <p className="eta-sidebar-label">{language === 'ar' ? 'الشركة' : 'Company'}</p>
                <ul>
                  <SidebarLinkItem language={language} page="about" onNavigate={closeMenu} />
                  <SidebarLinkItem language={language} page="contact" onNavigate={closeMenu} />
                </ul>
              </div>
            </nav>

            <div className="eta-sidebar-sep" aria-hidden="true" />

            <div className="eta-sidebar-group">
              <p className="eta-sidebar-label">{language === 'ar' ? 'تابعنا' : 'Follow'}</p>
              <div className="eta-sidebar-socials">
                <ExternalLink
                  url={company.facebook}
                  label={copy.ui.facebook}
                  detail={copy.ui.external}
                  className="eta-sidebar-social-btn"
                >
                  <FacebookIcon size={17} />
                  <span>{copy.ui.facebook}</span>
                </ExternalLink>
                <ExternalLink
                  url={company.instagram}
                  label={copy.ui.instagram}
                  detail={copy.ui.external}
                  className="eta-sidebar-social-btn"
                >
                  <InstagramIcon size={17} />
                  <span>{copy.ui.instagram}</span>
                </ExternalLink>
                <ExternalLink
                  url={whatsAppLink(company.phone)}
                  label={`${copy.ui.whatsapp} ${company.phone}`}
                  detail={copy.ui.external}
                  className="eta-sidebar-social-btn"
                >
                  <WhatsAppIcon size={17} />
                  <span>{copy.ui.whatsapp}</span>
                </ExternalLink>
              </div>
            </div>
          </div>

          <div className="eta-sidebar-footer">
            <div className="eta-sidebar-controls">
              <LanguageSwitch language={language} onSwitch={closeMenu} />
              <ThemeToggle language={language} />
            </div>
            <div className="eta-sidebar-cta" onClick={closeMenu}>
              <Action to={route(language, 'contact')}>{copy.ui.contact}</Action>
            </div>
          </div>
        </div>
      </dialog>
    </header>
  )
}

function Footer({ language }: { language: Language }) {
  const copy = useCopy(language)
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand language={language} />
            <p>{copy.home.intro}</p>
            <div className="social-links">
              <ExternalLink url={company.facebook} label={copy.ui.facebook} detail={copy.ui.external}>
                <FacebookIcon size={17} />
              </ExternalLink>
              <ExternalLink url={company.instagram} label={copy.ui.instagram} detail={copy.ui.external}>
                <InstagramIcon size={17} />
              </ExternalLink>
              <ExternalLink url={whatsAppLink(company.phone)} label={`${copy.ui.whatsapp} ${company.phone}`} detail={copy.ui.external}>
                <WhatsAppIcon size={17} />
              </ExternalLink>
            </div>
          </div>
          <nav aria-label={copy.ui.footerNav} className="footer-links">
            <h2>{copy.ui.exploreSite}</h2>
            <ul>
              {mainPages.map(page => (
                <li key={page}>
                  <Link to={route(language, page)}>{copy.nav[page]}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="footer-links">
            <h2>{copy.nav.services}</h2>
            <ul>
              {services.map(service => (
                <li key={service.id}>
                  <Link to={`${route(language, 'services')}#${service.id}`}>
                    {copy.services.items[service.id].title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-links">
            <h2>{copy.ui.reachUs}</h2>
            <ul>
              <li>
                <a href={emailLink(company.email)}>
                  <span className="footer-whatsapp-line">
                    <Mail size={15} aria-hidden="true" />
                    <bdi>{company.email}</bdi>
                  </span>
                </a>
              </li>
              <li>
                <ExternalLink
                  url={whatsAppLink(company.phone)}
                  label={`${copy.ui.whatsapp} ${company.phone}`}
                  detail={copy.ui.external}
                >
                  <span className="footer-whatsapp-line">
                    <WhatsAppIcon size={15} />
                    <span>{copy.ui.whatsapp}</span>
                    <bdi dir="ltr">{company.phone}</bdi>
                  </span>
                </ExternalLink>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getUTCFullYear()} <bdi>{brandName(language)}</bdi>. {copy.ui.rights}
          </p>
          <div>
            <Link to={route(language, 'privacy')}>{copy.nav.privacy}</Link>
            <Link to={route(language, 'terms')}>{copy.nav.terms}</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export function Layout({ language, children }: { language: Language; children: ReactNode }) {
  const copy = useCopy(language)
  const { pathname } = useLocation()
  const logicalPage = pathname.replace(/^\/(en|ar)(?=\/|$)/, '') || '/'
  return (
    <>
      <a className="skip-link" href="#main-content" tabIndex={0}>
        {copy.ui.skip}
      </a>
      <Header language={language} />
      <main id="main-content" tabIndex={-1}>
        <div key={logicalPage} className="page-transition">
          {children}
        </div>
      </main>
      <Footer language={language} />
    </>
  )
}
