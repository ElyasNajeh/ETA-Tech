import { fireEvent, render, screen, within } from '@testing-library/react'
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

describe('theme, localization, and interactive features', () => {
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

  it('supports Solution Finder tabs, Workflow toggle, ROI estimator sliders, and clean marquee without pause button', async () => {
    renderRoute('/en')
    const user = userEvent.setup()

    expect(document.querySelector('.hero-scroll')).toBeNull()
    expect(screen.queryByRole('button', { name: /pause client slider/i })).not.toBeInTheDocument()

    const ordersTab = screen.getByRole('tab', { name: copy.en.problems.items.orders.title })
    await user.click(ordersTab)
    expect(ordersTab).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByText(copy.en.problems.items.orders.solution)).toBeVisible()

    const workflowSwitch = screen.getByRole('switch')
    expect(workflowSwitch).toHaveAttribute('aria-checked', 'true')
    expect(document.querySelector('table')).toBeNull()
    await user.click(workflowSwitch)
    expect(workflowSwitch).toHaveAttribute('aria-checked', 'false')
    expect(screen.getByText(copy.en.workflowCompare.rows[0].manual)).toBeVisible()

    const banner = within(screen.getByRole('banner'))
    expect(banner.getByRole('link', { name: /Facebook/i })).toBeInTheDocument()
    expect(banner.getByRole('link', { name: /Instagram/i })).toBeInTheDocument()

    const teamSlider = screen.getByLabelText(copy.en.roi.teamLabel)
    fireEvent.change(teamSlider, { target: { value: '10' } })
    expect(teamSlider).toHaveValue('10')
  })

  it('renders interactive development cycle without LaTeX source toggle and collapsible Our Values', async () => {
    renderRoute('/en/about')
    const user = userEvent.setup()

    const launchButton = screen.getByRole('button', { name: /Launch and Support/i })
    await user.click(launchButton)
    expect(launchButton).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText(copy.en.devCycle.stages.launch.deliverable)).toBeVisible()
    expect(screen.queryByText(/View LaTeX/i)).not.toBeInTheDocument()

    const reliabilityBtn = screen.getByRole('button', { name: 'Reliability' })
    await user.click(reliabilityBtn)
    expect(reliabilityBtn).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(copy.en.about.values[3].body)).toBeVisible()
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

  it('features Dot Pharm, IHMOM Store, and Legend Motors as Selected deployments on Home', () => {
    renderRoute('/en')
    const workSection = document.querySelector('.work-preview')
    expect(workSection).not.toBeNull()
    const featured = within(workSection as HTMLElement).getAllByRole('heading', { level: 3 }).map(h => h.textContent)
    expect(featured).toEqual(['Dot Pharm', 'IHMOM Store', 'Legend Motors'])
  })
})
