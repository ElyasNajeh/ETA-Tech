import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import App from '../App'
import { languages, pages } from '../config'
import { copy } from '../i18n'
import { ColorScheme, resolveColorScheme, themeStorageKey } from '../theme'

function renderRoute(path: string) {
  return render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>)
}

describe('theme, localization, and streamlined site', () => {
  beforeEach(() => {
    localStorage.clear()
    delete document.documentElement.dataset.theme
  })

  it('uses ColorScheme.System strictly as default and toggles only between light and dark', async () => {
    expect(resolveColorScheme(ColorScheme.System, 'dark')).toBe(ColorScheme.Dark)
    expect(resolveColorScheme(ColorScheme.System, 'light')).toBe(ColorScheme.Light)
    expect(resolveColorScheme(ColorScheme.Light, 'dark')).toBe(ColorScheme.Light)
    expect(resolveColorScheme(ColorScheme.Dark, 'light')).toBe(ColorScheme.Dark)

    renderRoute('/en')
    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: copy.en.ui.switchToDark }))
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(localStorage.getItem(themeStorageKey)).toBe('dark')

    await user.click(screen.getByRole('button', { name: copy.en.ui.switchToLight }))
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(localStorage.getItem(themeStorageKey)).toBe('light')
    expect(within(screen.getByRole('banner')).queryByText(/system/i)).not.toBeInTheDocument()
  })

  it('uses إيتا in Arabic copy and omits em dashes, middle dots, and LONG - prefixes', () => {
    const arText = JSON.stringify(copy.ar)
    const enText = JSON.stringify(copy.en)
    expect(arText).toContain('إيتا')
    expect(arText).not.toContain('إي تي إيه')
    expect(arText).not.toMatch(/—|·/)
    expect(enText).not.toMatch(/—|·/)

    for (const language of languages) {
      for (const page of pages) {
        expect(copy[language].nav[page]).not.toMatch(/^LONG\s*-/i)
        expect(copy[language].seo[page]).not.toMatch(/^LONG\s*-/i)
      }
    }
  })

  it('keeps the homepage streamlined with a cardless 2x2 problems grid and Featured deployments', () => {
    renderRoute('/en')
    expect(document.querySelector('#workflow-comparison')).toBeNull()
    expect(document.querySelector('#savings-estimator')).toBeNull()
    expect(document.querySelector('#architecture')).toBeNull()
    expect(document.querySelector('#development-cycle')).toBeNull()
    expect(document.querySelector('#after-launch')).toBeNull()
    expect(document.querySelector('#industries')).toBeNull()

    const problems = document.querySelector('.problems-simple-grid')
    expect(problems).not.toBeNull()
    expect(within(problems as HTMLElement).getAllByRole('listitem')).toHaveLength(4)

    const banner = within(screen.getByRole('banner'))
    expect(banner.getByRole('link', { name: /Facebook/i })).toBeInTheDocument()
    expect(banner.getByRole('link', { name: /Instagram/i })).toBeInTheDocument()
    expect(banner.getByRole('link', { name: /WhatsApp/i })).toBeInTheDocument()

    const workSection = document.querySelector('.work-preview')
    const featured = within(workSection as HTMLElement).getAllByRole('heading', { level: 3 }).map(h => h.textContent)
    expect(featured).toEqual(['Dot Pharm', 'IHMOM Store', 'Legend Motors'])
  })

  it('renders Dot Pharm accurately as cosmetics and beauty in English and Arabic', () => {
    expect(copy.en.work.projects.dotPharm.body.toLowerCase()).toContain('cosmetics')
    expect(copy.ar.work.projects.dotPharm.body).toContain('التجميل')
    expect(copy.ar.work.projects.dotPharm.body).not.toContain('صيدلية')
  })

  it('renders collapsible Our Values without crowded sections on About page', async () => {
    renderRoute('/en/about')
    expect(document.querySelector('#standards')).toBeNull()
    expect(document.querySelector('#development-cycle')).toBeNull()
    const user = userEvent.setup()
    const qualityBtn = screen.getByRole('button', { name: 'Quality' })
    await user.click(qualityBtn)
    expect(qualityBtn).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(copy.en.about.values[2].body)).toBeVisible()
  })

  it('shows clickable review project links for delivered services and hides mobile rating', async () => {
    const servicesView = renderRoute('/ar/services')
    const main = within(screen.getByRole('main'))
    expect(main.getByText(new RegExp(copy.ar.services.items.web.quoteAuthor))).toBeVisible()
    expect(main.getByText(new RegExp(copy.ar.services.items.business.quoteAuthor))).toBeVisible()
    const webSection = document.getElementById('web')
    expect(webSection).not.toBeNull()
    const arkanLink = within(webSection!).getByRole('link', { name: new RegExp(copy.ar.work.projects.arkanTravel.title) })
    expect(arkanLink).toHaveAttribute('href', 'https://arkan-travel.vercel.app/')
    const crmLink = main.getByRole('link', { name: copy.ar.work.projects.arkanCrm.title })
    expect(crmLink).toHaveAttribute('href', '/ar/work#arkanCrm')
    const mobileSection = document.getElementById('mobile')
    expect(mobileSection?.querySelector('.service-feedback-card')).toBeNull()
    servicesView.unmount()

    renderRoute('/en/work')
    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: copy.en.work.categories.commerce }))
    expect(within(screen.getByRole('main')).getAllByRole('heading', { level: 3 })).toHaveLength(2)
  })
})
