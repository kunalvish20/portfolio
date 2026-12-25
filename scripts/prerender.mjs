// Runs after `vite build`. Turns the empty app shell into a complete HTML page so
// search engines and AI agents that do not run JavaScript can read the content,
// and visitors see the page before the JavaScript has loaded.
import { readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import path from 'node:path'

const dist = path.resolve('dist')
const ssr = path.resolve('dist-ssr')
const { render, createJsonLd, createLlmsTxt } = await import(
  pathToFileURL(path.join(ssr, 'entry-server.js')).href
)

const replace = (html, search, value) => {
  if (!html.match(search)) throw new Error(`Prerender: ${search} not found in dist/index.html`)
  return html.replace(search, () => value)
}

const today = new Date().toISOString().slice(0, 10)
const files = await readdir(path.join(dist, '_app'))
const font = files.find((file) => /^funnel-display-latin-wght.*\.woff2$/.test(file))
const css = files.find((file) => /^index-.*\.css$/.test(file))
if (!font || !css) throw new Error('Prerender: font or stylesheet not found in dist/_app')

const jsonLd = JSON.stringify(createJsonLd(today)).replaceAll('<', '\\u003c')
const styles = await readFile(path.join(dist, '_app', css), 'utf8')

let html = await readFile(path.join(dist, 'index.html'), 'utf8')
html = replace(html, '<!--app-html-->', render())
html = replace(
  html,
  '<!--app-head-->',
  `<link rel="preload" href="/_app/${font}" as="font" type="font/woff2" crossorigin />
    <script type="application/ld+json">${jsonLd}</script>`,
)
// Inlining the small stylesheet saves a render-blocking request.
html = replace(html, /<link rel="stylesheet"[^>]*>/, `<style>${styles}</style>`)

await writeFile(path.join(dist, 'index.html'), html)
await writeFile(path.join(dist, 'llms.txt'), createLlmsTxt())
await writeFile(
  path.join(dist, 'sitemap.xml'),
  (await readFile(path.join(dist, 'sitemap.xml'), 'utf8')).replace('</loc>', `</loc>\n    <lastmod>${today}</lastmod>`),
)
await rm(ssr, { recursive: true, force: true })
console.log(`Prerendered index.html (${Math.round(html.length / 1024)} kB), llms.txt and sitemap.xml`)
