import { readFileSync, rmSync, writeFileSync } from 'node:fs'

const { render } = await import('../dist-ssr/entry-server.mjs')
const file = new URL('../dist/index.html', import.meta.url)
const template = readFileSync(file, 'utf8')
const marker = '<div id="app"></div>'
if (!template.includes(marker)) throw new Error(`prerender: ${marker} not found in dist/index.html`)

const html = await render()
writeFileSync(file, template.replace(marker, () => `<div id="app">${html}</div>`))
rmSync(new URL('../dist-ssr', import.meta.url), { recursive: true, force: true })
