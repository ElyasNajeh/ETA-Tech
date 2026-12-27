import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, expect, it, vi } from 'vitest'
import App from '../App'
import { ProjectList } from '../components/ProjectList'
import { LogoImage } from '../components/Shared'
import { languages, localeDirection, route } from '../config'
import type { Project } from '../data'
import { copy } from '../i18n'
import { syncHead } from '../seo'

vi.mock('../data', async importOriginal => {
  const original = await importOriginal<typeof import('../data')>()
  return { ...original, projects: [] }
})

vi.mock('../seo', async importOriginal => {
  const original = await importOriginal<typeof import('../seo')>()
  return { ...original, syncHead: vi.fn(original.syncHead) }
})

afterEach(() => vi.mocked(syncHead).mockReset())

const logo = { src: '/client.webp', width: 120, height: 80 }
const screenshot = { src: '/screenshot.webp', width: 640, height: 320 }
const project: Project = { id: 'emElyas', category: 'showcase', serviceId: 'web' }

it.each(languages)('shows a localized empty portfolio in %s', language => {
  render(<ProjectList language={language} projects={[]} />)
  expect(screen.getByText(copy[language].work.empty)).toBeVisible()
  expect(screen.queryByRole('list')).not.toBeInTheDocument()
})

it('omits empty homepage showcases and keeps the portfolio route usable', async () => {
  const { home, ui, work } = copy.en
  render(<MemoryRouter initialEntries={['/en']}><App /></MemoryRouter>)
  expect(screen.queryByRole('heading', { name: home.workTitle })).not.toBeInTheDocument()
  expect(screen.queryByRole('heading', { name: home.clientTitle })).not.toBeInTheDocument()
  await userEvent.click(screen.getByRole('link', { name: ui.exploreWork }))
  expect(screen.getByRole('heading', { name: work.headline })).toBeVisible()
  expect(screen.getByText(work.empty)).toBeVisible()
})

it('falls back from a screenshot to the client logo and then the localized project name', () => {
  const title = copy.ar.work.projects.emElyas.title
  render(<ProjectList language="ar" projects={[{ ...project, screenshot, logo, url: 'https://emelyasdates.pages.dev' }]} />)
  const image = () => screen.getByRole('img', { name: title })
  expect(image()).toHaveAttribute('src', screenshot.src)
  expect(image()).toHaveAttribute('width', '640')
  expect(image()).toHaveAttribute('loading', 'lazy')
  fireEvent.error(image())
  expect(image()).toHaveAttribute('src', logo.src)
  fireEvent.error(image())
  expect(screen.queryByRole('img')).not.toBeInTheDocument()
  expect(within(screen.getByRole('listitem')).getAllByText(title)).toHaveLength(2)
  expect(screen.getByRole('link')).toHaveAttribute('href', 'https://emelyasdates.pages.dev')
})

it('renders an unillustrated project without a media panel, a visit link, or a private label', () => {
  const { container } = render(<ProjectList language="en" projects={[project]} />)
  expect(screen.getByRole('heading', { name: copy.en.work.projects.emElyas.title })).toBeVisible()
  expect(container.querySelector('.project-image')).toBeNull()
  expect(screen.queryByRole('link')).not.toBeInTheDocument()
  expect(screen.queryByText(copy.en.ui.privateProject)).not.toBeInTheDocument()
})

it('withholds the URL of a private project even if a URL is present in its data', () => {
  render(<ProjectList language="en" projects={[{ ...project, isPrivate: true, url: 'https://example.com' }]} />)
  expect(screen.getByText(copy.en.ui.privateProject)).toBeVisible()
  expect(screen.queryByRole('link')).not.toBeInTheDocument()
})

it('displays the new image after replacing a failed source', () => {
  const { rerender } = render(<LogoImage asset={logo} name="Client" />)
  fireEvent.error(screen.getByRole('img'))
  expect(screen.getByText('Client')).toBeVisible()
  rerender(<LogoImage asset={screenshot} name="Client" />)
  expect(screen.getByRole('img', { name: 'Client' })).toHaveAttribute('src', screenshot.src)
  expect(screen.queryByText('Client')).not.toBeInTheDocument()
})

it.each(languages)('shows a focused %s error page and recovers by navigating home', async language => {
  vi.mocked(syncHead).mockImplementationOnce(() => {
    throw new Error('Internal test details')
  })
  render(<MemoryRouter initialEntries={[route(language, 'work')]}><App /></MemoryRouter>, { onCaughtError: () => {} })

  const { error, home, missing } = copy[language]
  expect(screen.getByRole('heading', { name: error.title })).toHaveFocus()
  expect(screen.getByRole('main')).toHaveAttribute('dir', localeDirection(language))
  expect(screen.getByRole('button', { name: error.action })).toBeVisible()
  expect(screen.queryByText('Internal test details')).not.toBeInTheDocument()
  await userEvent.click(screen.getByRole('link', { name: missing.action }))
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(home.lineOne)
  expect(screen.queryByText(error.body)).not.toBeInTheDocument()
})

it('offers reload when the homepage itself fails', () => {
  vi.mocked(syncHead).mockImplementationOnce(() => { throw new Error('Internal test details') })
  render(<MemoryRouter initialEntries={['/en']}><App /></MemoryRouter>, { onCaughtError: () => {} })
  expect(screen.getByRole('button', { name: copy.en.error.action })).toBeVisible()
  expect(screen.queryByRole('link', { name: copy.en.missing.action })).not.toBeInTheDocument()
})
