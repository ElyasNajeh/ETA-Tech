import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, resolve, sep } from 'node:path'
import { parseArgs } from 'node:util'

const { values } = parseArgs({ options: {
  port: { type: 'string', default: '4173' },
  host: { type: 'string', default: '127.0.0.1' },
} })
const root = resolve('dist')
const { routes } = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'))
const rules = routes.map(rule => ({ ...rule, pattern: rule.src && new RegExp(`^(?:${rule.src})$`) }))
const mime = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg',
  '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json; charset=utf-8',
}

async function existingFile(pathname) {
  const path = resolve(root, '.' + pathname)
  if (!path.startsWith(root + sep)) return undefined
  try {
    if ((await stat(path)).isFile()) return path
  } catch (error) {
    if (error.code !== 'ENOENT' && error.code !== 'ENOTDIR') throw error
  }
}

createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://preview.invalid').pathname)
    let file
    let status = 200
    for (const rule of rules) {
      if (rule.handle === 'filesystem') {
        file = await existingFile(pathname === '/' ? '/index.html' : pathname)
        if (file) break
      } else if (rule.pattern.test(pathname)) {
        for (const [key, value] of Object.entries(rule.headers ?? {})) response.setHeader(key, value)
        if (rule.dest) {
          file = await existingFile(pathname.replace(rule.pattern, rule.dest))
          status = rule.status ?? 200
          if (file) break
        }
      }
    }
    if (!file) {
      response.writeHead(404).end('Not found')
      return
    }

    response.writeHead(status, { 'Content-Type': mime[extname(file)] ?? 'application/octet-stream' })
    response.end(request.method === 'HEAD' ? undefined : await readFile(file))
  } catch (error) {
    const status = error instanceof URIError ? 400 : 500
    if (status === 500) console.error(error)
    if (response.headersSent) response.destroy()
    else response.writeHead(status).end(status === 400 ? 'Bad request' : 'Server error')
  }
}).listen(Number(values.port), values.host, () => console.log(`Preview at http://${values.host}:${values.port}`))
