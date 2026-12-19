import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { company, languages, mainPages, pages, route, whatsAppLink } from '../src/config'
import { copy } from '../src/i18n'

const moreWidths = [320, 360, 375, 390, 414, 768, 820, 1024, 1280, 1440, 1920]
const destinations = [
  'https://emelyasdates.pages.dev', 'https://www.ihmom-store.com', 'https://turmusayyasweet.com',
  'https://legendmotorsps.com', 'https://tomoorcafe.com', 'https://dotpharam.ps', 'https://anesa-kids-center.com',
]

function deferred() {
  let resolve: () => void = () => {}
  const promise = new Promise<void>(done => { resolve = done })
  return { promise, resolve }
}

for (const language of languages) {
  const content = copy[language]
  const alternate = language === 'en' ? 'ar' : 'en'
  test.describe(language, () => {
    for (const name of pages) {
      test(`prerenders, refreshes and switches language on ${name}`, async ({ page, request }) => {
        const path = route(language, name)
        const other = route(alternate, name)
        const errors: string[] = []
        page.on('pageerror', error => errors.push(error.message))
        page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
        page.on('requestfailed', request => {
          if (new URL(request.url()).hostname === '127.0.0.1' && request.failure()?.errorText !== 'net::ERR_ABORTED') errors.push(request.url())
        })
        page.on('response', response => {
          if (response.status() >= 400 && new URL(response.url()).hostname === '127.0.0.1') errors.push(response.url())
        })
        const response = await request.get(path)
        expect(response.status()).toBe(200)
        expect(response.headers()['content-security-policy']).toContain("script-src 'self'")
        const html = await response.text()
        expect(html).toContain(`lang="${language}" dir="${language === 'ar' ? 'rtl' : 'ltr'}"`)
        expect(html).toContain('<h1')
        expect(html).toContain('data-page-head name="description"')
        await page.goto(path + '?source=browser#main-content')
        await page.reload()
        await expect(page.locator('html')).toHaveAttribute('lang', language)
        await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
        await page.getByRole('link', { name: content.ui.switchLanguage }).click()
        await expect(page).toHaveURL(other + '?source=browser#main-content')
        await expect(page.locator('html')).toHaveAttribute('dir', alternate === 'ar' ? 'rtl' : 'ltr')
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
        expect(errors).toEqual([])
      })
    }

    test('navigates with the header, shows contact links and routes a localized 404', async ({ page }) => {
      await page.goto(route(language, 'home'))
      const nav = page.getByRole('navigation', { name: content.ui.navigation })
      for (const name of mainPages) {
        await nav.getByRole('link', { name: content.nav[name], exact: true }).click()
        await expect(page).toHaveURL(route(language, name))
        await expect(nav.getByRole('link', { name: content.nav[name], exact: true })).toHaveAttribute('aria-current', 'page')
      }
      const main = page.getByRole('main')
      await expect(main.locator(`a[href="mailto:${company.email}"]`)).toBeVisible()
      for (const href of [whatsAppLink(company.phone), company.instagram, company.facebook]) {
        const link = main.locator(`a[href="${href}"]`)
        await expect(link).toBeVisible()
        await expect(link).toHaveAttribute('rel', 'noopener noreferrer')
      }
      const footer = page.getByRole('contentinfo')
      for (const name of ['privacy', 'terms'] as const) {
        await footer.getByRole('link', { name: content.nav[name] }).click()
        await expect(page).toHaveURL(route(language, name))
      }
      const missing = await page.goto(`/${language}/unknown/nested`)
      expect(missing?.status()).toBe(404)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(content.missing.title)
      await main.getByRole('link', { name: content.missing.action }).click()
      await expect(page).toHaveURL(route(language, 'home'))
      const home = page.getByRole('main')
      for (const img of await home.getByRole('img').all()) {
        await img.scrollIntoViewIfNeeded()
        await expect.poll(() => img.evaluate(element => element instanceof HTMLImageElement && element.naturalWidth > 0)).toBe(true)
      }
    })

    test('supports mobile keyboard navigation, Escape, focus restoration and scrolling', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto(route(language, 'home'))
      await page.keyboard.press('Tab')
      await expect(page.getByRole('link', { name: content.ui.skip })).toBeFocused()
      const toggle = page.getByRole('button', { name: content.ui.openMenu })
      await toggle.focus()
      await page.keyboard.press('Enter')
      const dialog = page.getByRole('dialog')
      await expect(dialog).toBeVisible()
      await expect(dialog.getByRole('button', { name: content.ui.closeMenu })).toBeFocused()
      expect(await page.locator('html').evaluate(element => getComputedStyle(element).overflow)).toBe('hidden')
      await page.keyboard.press('Escape')
      await expect(dialog).toBeHidden()
      await expect(toggle).toBeFocused()
      await page.keyboard.press('Enter')
      await expect(dialog.getByRole('button', { name: content.ui.closeMenu })).toBeFocused()
      for (const name of ['home', 'about', 'services'] as const) {
        await page.keyboard.press('Tab')
        await expect(dialog.getByRole('link', { name: content.nav[name], exact: true })).toBeFocused()
      }
      await page.keyboard.press('Enter')
      await expect(page).toHaveURL(route(language, 'services'))
      await expect(dialog).toBeHidden()
      await expect(page.getByRole('main')).toBeFocused()
      expect(await page.locator('html').evaluate(element => getComputedStyle(element).overflow)).not.toBe('hidden')
    })

    test('presents eight projects, working logos and secure destinations', async ({ page }) => {
      await page.goto(route(language, 'work'))
      const main = page.getByRole('main')
      const links = main.getByRole('link', { name: new RegExp('^' + content.ui.visit) })
      await expect(links).toHaveCount(7)
      expect(await links.evaluateAll(items => items.map(item => item.getAttribute('href')))).toEqual(destinations)
      for (const link of await links.all()) await expect(link).toHaveAttribute('rel', 'noopener noreferrer')
      await expect(main.getByRole('heading', { level: 3 })).toHaveCount(8)
      const privateProject = main.getByRole('listitem').filter({ has: page.getByRole('heading', { name: 'Flock360', exact: true }) })
      await expect(privateProject.getByText(content.ui.privateProject)).toBeVisible()
      await expect(privateProject.getByRole('link')).toHaveCount(0)
      await expect(main.getByRole('img')).toHaveCount(8)
      for (const logo of await main.getByRole('img').all()) {
        await logo.scrollIntoViewIfNeeded()
        await expect.poll(() => logo.evaluate(element => element instanceof HTMLImageElement && element.naturalWidth > 0)).toBe(true)
      }
    })

    test('renders the supplied Anesa logo in the client wall and portfolio', async ({ page }) => {
      const anesa = content.work.projects.anesa.title
      await page.goto(route(language, 'home'))
      const clients = page.locator('.client-grid')
      await expect(clients.getByRole('img')).toHaveCount(8)
      const clientLogo = clients.getByRole('img', { name: anesa, exact: true })
      await clientLogo.scrollIntoViewIfNeeded()
      await expect(clientLogo).toHaveAttribute('src', /\/assets\/anesa-kids-center-.+\.webp$/)
      await expect.poll(() => clientLogo.evaluate(image => image instanceof HTMLImageElement && image.naturalWidth)).toBe(458)
      await page.goto(route(language, 'work'))
      const workLogo = page.getByRole('main').getByRole('img', { name: anesa, exact: true })
      await workLogo.scrollIntoViewIfNeeded()
      await expect.poll(() => workLogo.evaluate(image => image instanceof HTMLImageElement && image.naturalHeight)).toBe(480)
    })

    test('keeps the brand mark circular and the hero usable with reduced motion', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.setViewportSize({ width: 320, height: 790 })
      await page.goto(route(language, 'home'))
      const mark = page.getByRole('banner').locator('.brand-image').first()
      await expect(mark).toHaveCSS('border-radius', '50%')
      const dimensions = await mark.evaluate(element => ({ width: element.clientWidth, height: element.clientHeight }))
      expect(dimensions.width).toBe(dimensions.height)
      const header = page.locator('.header-inner')
      const brandText = await header.locator('.brand > bdi').boundingBox()
      const tools = await header.locator('.header-tools').boundingBox()
      expect(brandText).not.toBeNull()
      expect(tools).not.toBeNull()
      if (!brandText || !tools) throw new Error('Expected visible header contents')
      const gap = Math.max(brandText.x - tools.x - tools.width, tools.x - brandText.x - brandText.width)
      expect(gap).toBeGreaterThanOrEqual(5)
      await expect(page.getByRole('link', { name: content.ui.exploreWork })).toBeInViewport()
      await expect(page.locator('.hero-emblem')).toHaveCSS('border-radius', '50%')
      await expect(page.locator('.hero-orbit')).toHaveCSS('animation-name', 'none')
      await page.emulateMedia({ reducedMotion: 'no-preference' })
      await expect(page.locator('.hero-orbit')).toHaveCSS('animation-name', 'hero-in')
    })

    test('keeps project content visible and preserves the media frame when an image fails', async ({ page }) => {
      const requested = deferred()
      const release = deferred()
      await page.route('**/assets/em-elyas-dates-*.webp', async request => {
        requested.resolve()
        await release.promise
        await request.abort()
      })
      const project = content.work.projects.emElyas
      try {
        await page.goto(route(language, 'work'), { waitUntil: 'domcontentloaded' })
        const card = page.getByRole('listitem').filter({
          has: page.getByRole('heading', { name: project.title, exact: true }),
        })
        const asset = card.getByRole('img', { name: project.title })
        await asset.scrollIntoViewIfNeeded()
        await requested.promise
        await expect(card.getByText(project.body)).toBeVisible()
        await expect(card.getByRole('link', { name: new RegExp(content.ui.visit) })).toBeVisible()
        const frame = card.locator('.project-image')
        const pending = await frame.evaluate(element => ({ width: element.clientWidth, height: element.clientHeight }))
        release.resolve()
        await expect(asset).toHaveCount(0)
        await expect(frame.getByText(project.title)).toBeVisible()
        expect(await frame.evaluate(element => ({ width: element.clientWidth, height: element.clientHeight }))).toEqual(pending)
      } finally {
        release.resolve()
      }
    })

    test('serves visible page content and recovers a brand image that fails before hydration', async ({ page }) => {
      const release = deferred()
      await page.route('**/assets/*.js', async request => {
        await release.promise
        await request.continue()
      })
      await page.route('**/assets/eta-mark-*.webp', request => request.abort())
      try {
        await page.goto(route(language, 'about'), { waitUntil: 'commit' })
        const mark = page.getByRole('banner').locator('.brand-image').first()
        await expect(page.getByRole('heading', { name: content.about.headline })).toBeVisible()
        await expect(page.getByRole('link', { name: content.ui.switchLanguage })).toHaveAttribute('href', route(alternate, 'about'))
        await expect.poll(() => mark.locator('img').evaluate(image =>
          image instanceof HTMLImageElement && image.complete && image.naturalWidth === 0,
        )).toBe(true)
        release.resolve()
        await expect(mark.getByText('ETA', { exact: true })).toBeVisible()
        await expect(mark.locator('img')).toHaveCount(0)
      } finally {
        release.resolve()
      }
    })

    test('fits all requested viewport widths across all content pages', async ({ page }) => {
      test.setTimeout(90000)
      for (const name of pages) {
        await page.goto(route(language, name))
        for (const width of moreWidths) {
          await page.setViewportSize({ width, height: 920 })
          await page.evaluate(() => document.fonts.ready)
          const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
          expect(overflow, `${language} ${name} at ${width}px`).toBe(false)
        }
      }
    })

    test('passes axe WCAG A and AA checks on all pages and the open mobile menu', async ({ page }) => {
      test.setTimeout(90000)
      async function scan() {
        const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
        expect(results.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) }))).toEqual([])
      }
      for (const name of pages) {
        await page.goto(route(language, name))
        await scan()
      }
      await page.goto(`/${language}/missing`)
      await scan()
      await page.setViewportSize({ width: 390, height: 844 })
      await page.getByRole('button', { name: content.ui.openMenu }).click()
      await scan()
    })
  })
}

test('uses browser preferences on first visit and remembers an explicit choice', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'ar-PS' })
  try {
    const page = await context.newPage()
    await page.goto('/')
    await expect(page).toHaveURL('/ar')
    await page.getByRole('link', { name: copy.ar.ui.switchLanguage }).click()
    await expect(page).toHaveURL('/en')
    await page.goto('/?entry=home')
    await expect(page).toHaveURL('/en?entry=home')
    await page.goto('/ar/about')
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar')
  } finally {
    await context.close()
  }
})

test('serves internal links, crawler files and missing URLs with appropriate status', async ({ request }) => {
  for (const language of languages) {
    for (const name of pages) {
      const html = await (await request.get(route(language, name))).text()
      const paths = new Set([...html.matchAll(/href="(\/(?:en|ar)(?:\/[^"#?]+)?)(?:[#?][^"]*)?"/g)].map(match => match[1]))
      for (const path of paths) expect((await request.head(path)).status(), path).toBe(200)
    }
  }
  expect((await request.get('/robots.txt')).status()).toBe(200)
  expect((await request.get('/sitemap.xml')).headers()['content-type']).toContain('application/xml')
  expect((await request.get('/assets/missing.webp')).status()).toBe(404)
  expect((await request.get('/unknown')).status()).toBe(404)
})
