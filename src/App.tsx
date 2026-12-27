import { Component, useEffect, useLayoutEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import type { Location } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Action } from './components/Shared'
import { brandName, localeDirection, readPreferredLanguage, rememberLanguage, route, routeLanguage, routePage } from './config'
import type { Language } from './config'
import { copy } from './i18n'
import { About, Contact, Services, Work } from './pages/CompanyPages'
import { Home } from './pages/Home'
import { Legal, NotFound } from './pages/UtilityPages'
import { syncHead } from './seo'

class ErrorBoundary extends Component<{ language: Language; pathname: string; children: ReactNode }, { failed: boolean; pathname: string }> {
  state = { failed: false, pathname: this.props.pathname }

  static getDerivedStateFromProps(props: { pathname: string }, state: { pathname: string }) {
    return props.pathname === state.pathname ? null : { failed: false, pathname: props.pathname }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    const { pathname, language } = this.props
    return <RenderError language={language} showHome={pathname !== '/' && routePage(pathname, language) !== 'home'} />
  }
}

function RenderError({ language, showHome }: { language: Language; showHome: boolean }) {
  const heading = useRef<HTMLHeadingElement>(null)
  const { error, missing } = copy[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = localeDirection(language)
    document.title = `${error.title} | ${brandName(language)}`
    heading.current?.focus()
  }, [error.title, language])

  return (
    <main id="main-content" className="wrap status-page" lang={language} dir={localeDirection(language)}>
      <h1 ref={heading} tabIndex={-1}>{error.title}</h1>
      <p>{error.body}</p>
      <div className="hero-actions">
        <button className="action" type="button" onClick={() => window.location.reload()}>{error.action}</button>
        {showHome && <Action to={route(language, 'home')} quiet>{missing.action}</Action>}
      </div>
    </main>
  )
}

const contentPages = { home: Home, about: About, services: Services, work: Work, contact: Contact, missing: NotFound }

function logicalPageOf(pathname: string) {
  return pathname.replace(/^\/(en|ar)(?=\/|$)/, '') || '/'
}

export default function App() {
  const location = useLocation()
  const language = routeLanguage(location.pathname) ?? 'en'
  return (
    <ErrorBoundary pathname={location.pathname} language={language}>
      <Site location={location} language={language} />
    </ErrorBoundary>
  )
}

function Site({ location: { pathname, search, hash, state }, language }: { location: Location; language: Language }) {
  const navigate = useNavigate()
  const root = pathname === '/'
  const explicitLanguage = routeLanguage(pathname)
  const page = root ? 'home' : routePage(pathname, language)
  const previousPath = useRef(pathname)
  const previousLogical = useRef(logicalPageOf(pathname))
  const previousHash = useRef<string | undefined>(undefined)

  useEffect(() => {
    if (root) void navigate({ pathname: route(readPreferredLanguage(), 'home'), search, hash }, { replace: true })
  }, [root, search, hash, navigate])

  useLayoutEffect(() => {
    if (explicitLanguage) rememberLanguage(explicitLanguage)
  }, [explicitLanguage])

  useLayoutEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = localeDirection(language)
    syncHead(language, page, root)
  }, [language, page, root])

  useEffect(() => {
    const changedPath = previousPath.current !== pathname
    const currentLogical = logicalPageOf(pathname)
    const changedLogicalPage = previousLogical.current !== currentLogical
    const changedHash = previousHash.current !== hash
    previousPath.current = pathname
    previousLogical.current = currentLogical
    previousHash.current = hash

    if (!changedPath && !changedHash) return

    const navState = state as { preserveScroll?: boolean; scrollY?: number } | null
    if (changedPath && !changedLogicalPage) {
      if (navState?.preserveScroll && typeof navState.scrollY === 'number') {
        window.scrollTo({ top: navState.scrollY, left: 0, behavior: 'instant' })
      }
      return
    }

    if (hash) {
      let id = hash.slice(1)
      try { id = decodeURIComponent(id) } catch { /* Use literal fragment if malformed. */ }
      const target = document.getElementById(id)
      if (target) {
        target.focus({ preventScroll: true })
        target.scrollIntoView({ behavior: 'instant', block: 'start' })
        return
      }
    }

    if (changedPath && changedLogicalPage) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      document.getElementById('main-content')?.focus({ preventScroll: true })
    }
  }, [pathname, hash, state])

  let content: ReactNode
  if (page === 'privacy' || page === 'terms') {
    content = <Legal language={language} page={page} />
  } else {
    const PageContent = contentPages[page]
    content = <PageContent language={language} />
  }

  return <Layout language={language}>{content}</Layout>
}
