/* Renders scripts/og.html to public/og.png (1200x630). */
import { chromium as pw } from 'playwright-core'
import chromium from '@sparticuz/chromium'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const browser = await pw.launch({
  executablePath: await chromium.executablePath(),
  args: chromium.args,
  headless: true,
})
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
const url = pathToFileURL(resolve('scripts/og.html')).href
await page.goto(url, { waitUntil: 'networkidle' })
await page.waitForTimeout(800)
await page.screenshot({ path: 'public/og.png' })
await browser.close()
console.log('saved public/og.png')
