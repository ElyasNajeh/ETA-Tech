import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from '../App'
import { ExternalLink, LogoImage } from '../components/Shared'
import { languageStorageKey, pages, route } from '../config'
import { copy } from '../i18n'

function Location() {
  const { pathname, search, hash } = useLocation()
  return <output aria-label="Browser location">{pathname}{search}{hash}</output>
}

function renderRoute(path: string) {
  return render(<MemoryRouter initialEntries={[path]}><App /><Location /></MemoryRouter>)
}

describe('site integration', () => {
  it.each(pages)('switches language on %s and preserves the equivalent route, query and fragment', async page => {
    localStorage.setItem(languageStorageKey, 'ar')
    renderRoute(route('en', page) + '?source=test#main-content')
    expect(document.documentElement).toHaveAttribute('lang', 'en')
    expect(document.documentElement).toHaveAttribute('dir', 'ltr')
    await userEvent.click(screen.getByRole('link', { name: copy.en.ui.switchLanguage }))
    expect(screen.getByLabelText('Browser location')).toHaveTextContent(route('ar', page) + '?source=test#main-content')
    expect(document.documentElement).toHaveAttribute('lang', 'ar')
    expect(document.documentElement).toHaveAttribute('dir', 'rtl')
    expect(localStorage.getItem(languageStorageKey)).toBe('ar')
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByRole('contentinfo')).toHaveTextContent(copy.ar.nav.privacy)
  })

  it('links to legal pages from the footer and to the four service sections', async () => {
    renderRoute('/en')
    const user = userEvent.setup()
    const footer = within(screen.getByRole('contentinfo'))
    await user.click(footer.getByRole('link', { name: 'Business Software' }))
    expect(screen.getByLabelText('Browser location')).toHaveTextContent('/en/services#business')
    expect(screen.getByRole('heading', { name: 'Business Software' })).toBeVisible()
    await user.click(footer.getByRole('link', { name: copy.en.nav.privacy }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(copy.en.nav.privacy)
    await user.click(footer.getByRole('link', { name: copy.en.nav.terms }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(copy.en.nav.terms)
  })

  it('presents ten projects in priority order with private systems last and no website links', () => {
    renderRoute('/en/work')
    const main = within(screen.getByRole('main'))
    const headings = main.getAllByRole('heading', { level: 3 })
    expect(headings).toHaveLength(10)
    expect(headings.map(h => h.textContent)).toEqual([
      'Dot Pharm',
      'IHMOM Store',
      'Legend Motors',
      'Tomoor Cafe',
      'Arkan Travel',
      'Anesa Kids Center',
      'Turmusayya Sweet',
      'Em Elyas Dates',
      'Flock360',
      'Arkan Travel CRM',
    ])
    const privateCard = main.getByRole('heading', { name: 'Flock360' }).closest('li')
    expect(privateCard).toHaveTextContent('Private Business System')
    expect(privateCard?.querySelector('a')).toBeNull()
    const crmCard = main.getByRole('heading', { name: 'Arkan Travel CRM' }).closest('li')
    expect(crmCard).toHaveTextContent('Private Business System')
    expect(crmCard).not.toHaveTextContent(/development/i)
    expect(crmCard?.querySelector('a')).toBeNull()
    const projectLinks = main.getAllByRole('link', { name: /^Visit website/ })
    expect(projectLinks).toHaveLength(8)
    for (const link of projectLinks) {
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    }
  })

  it('uses the stored language on the entry route and recovers from an Arabic 404', async () => {
    localStorage.setItem(languageStorageKey, 'ar')
    const entry = renderRoute('/')
    expect(screen.getByLabelText('Browser location')).toHaveTextContent('/ar')
    entry.unmount()
    renderRoute('/ar/does-not-exist')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(copy.ar.missing.title)
    await userEvent.click(screen.getByRole('link', { name: copy.ar.missing.action }))
    expect(screen.getByLabelText('Browser location')).toHaveTextContent('/ar')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(copy.ar.home.lineOne)
  })

  it('replaces a failed logo with accessible text and renders no unsafe link', () => {
    render(<>
      <LogoImage name="Client name" asset={{ src: '/failed.webp', width: 40, height: 40 }} />
      <ExternalLink url="data:text/html,test" label="Bad link" detail="New tab">Unsafe</ExternalLink>
    </>)
    fireEvent.error(screen.getByRole('img', { name: 'Client name' }))
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(screen.getByText('Client name')).toBeVisible()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })
})
