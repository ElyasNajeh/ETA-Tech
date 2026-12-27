import { dirname } from 'node:path'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { build, loadEnv } from 'vite'

const config = loadEnv('production', process.cwd(), ['VITE_', 'VERCEL_'])
const renderDirectory = 'node_modules/.tmp/eta-prerender'
await build({
  build: { ssr: 'src/prerender.tsx', outDir: renderDirectory, emptyOutDir: true, copyPublicDir: false },
})
const { getSeo, localeDirection, productionOrigin, publicRoutes, render, routeLanguage, routePage } =
  await import(new URL(`../${renderDirectory}/prerender.js`, import.meta.url))

const configured = config.VITE_SITE_URL || (config.VERCEL_PROJECT_PRODUCTION_URL && `https://${config.VERCEL_PROJECT_PRODUCTION_URL}`)
const origin = productionOrigin(configured)
if (configured && !origin) throw new Error('VITE_SITE_URL must be a public HTTPS origin without a path, query, or fragment.')
if (config.VERCEL_ENV === 'production' && !origin) throw new Error('Enable Vercel system variables or configure VITE_SITE_URL for the production build.')
const indexable = Boolean(origin && (!config.VERCEL_ENV || config.VERCEL_ENV === 'production'))

const template = await readFile('dist/index.html', 'utf8')
if (!template.includes('<title>ETA Technology</title>') || !template.includes('<div id="root"></div>')) {
  throw new Error('Expected a fresh Vite HTML template. Run npm run build to regenerate it.')
}
const escape = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character])

function renderHead(entry) {
  const attributes = Object.entries(entry.attributes).map(([key, value]) => `${key}="${escape(value)}"`).join(' ')
  const tag = `<${entry.tag} data-page-head ${attributes}>`
  return entry.tag === 'script' ? `${tag}${entry.text}</script>` : tag
}

const htmlTemplate = template
  .replace(/^[ \t]*<meta\s+data-page-head\b[^>]*>\r?\n?/gm, '')
  .replace(/^[ \t]*<script\s+data-page-head\b[^>]*>[\s\S]*?<\/script>\r?\n?/gm, '')

async function renderFile(pathname, filename) {
  const language = routeLanguage(pathname) ?? 'en'
  const page = pathname === '/' ? 'home' : routePage(pathname, language)
  const { title, entries } = getSeo(language, page, origin, indexable, pathname === '/')
  const html = htmlTemplate
    .replace('<html lang="en" dir="ltr">', `<html lang="${language}" dir="${localeDirection(language)}">`)
    .replace('<title>ETA Technology</title>', () => [
      `<title>${escape(title)}</title>`,
      `<meta name="eta-site-origin" content="${escape(origin ?? '')}">`,
      `<meta name="eta-indexable" content="${indexable}">`,
      ...entries.map(renderHead),
    ].join('\n    '))
    .replace('<div id="root"></div>', () => `<div id="root" data-rendered-path="${pathname}">${render(pathname)}</div>`)
  await mkdir(dirname(`dist/${filename}`), { recursive: true })
  await writeFile(`dist/${filename}`, html)
}

await Promise.all([
  ...publicRoutes.map(pathname => renderFile(pathname, `${pathname.slice(1)}.html`).catch(error => {
    throw new Error(`Failed to render ${pathname}`, { cause: error })
  })),
  renderFile('/', 'index.html'),
  renderFile('/en/404', '404.html'),
  renderFile('/ar/404', 'ar-404.html'),
])

const xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
const urls = origin ? publicRoutes.map(pathname => `  <url><loc>${escape(origin + pathname)}</loc></url>`).join('\n') : ''
await writeFile('dist/sitemap.xml', `${xml}<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
await writeFile('dist/robots.txt', indexable ? `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n')
console.log(`Prerendered ${publicRoutes.length} localized pages, the language entry point, and two error documents.`)
