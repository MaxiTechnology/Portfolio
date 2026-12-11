import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { pages, siteUrl } from '../src/data/pages.js'

function escapeHtml(text) {
  return text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function renderPage(template, route) {
  const page = pages[route]
  return template
    .replaceAll('{{title}}', escapeHtml(page.title))
    .replaceAll('{{description}}', escapeHtml(page.description))
    .replaceAll('{{url}}', siteUrl + route)
}

// Each public route gets its own HTML head before React starts.
export default function pageHtml() {
  return {
    name: 'portfolio-page-html',
    transformIndexHtml(html, context) {
      if (context.server) {
        const path = new URL(context.originalUrl || '/', siteUrl).pathname
        const route = path.replace(/\/$/, '') || '/'
        return renderPage(html, Object.hasOwn(pages, route) ? route : '/')
      }
      return html
    },
    writeBundle(options) {
      const template = readFileSync(join(options.dir, 'index.html'), 'utf8')
      for (const route of Object.keys(pages)) {
        const name = route === '/' ? 'index' : route.slice(1)
        const file = join(options.dir, name + '.html')
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, renderPage(template, route))
      }
    },
  }
}
