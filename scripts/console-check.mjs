import { chromium as pw } from 'playwright-core'
import chromium from '@sparticuz/chromium'
const browser = await pw.launch({ executablePath: await chromium.executablePath(), args: chromium.args, headless: true })
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
const msgs = []
page.on('console', (m) => { if (['error','warning'].includes(m.type())) msgs.push(`[${m.type()}] ${m.text()}`) })
page.on('pageerror', (e) => msgs.push(`[pageerror] ${e.message}`))
await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' })
await page.waitForTimeout(1500)
await page.evaluate(async () => { for (let y=0; y<document.body.scrollHeight; y+=500){window.scrollTo(0,y); await new Promise(r=>setTimeout(r,50))} })
await page.waitForTimeout(800)
console.log(msgs.length ? msgs.join('\n') : 'NO CONSOLE ERRORS/WARNINGS')
await browser.close()
