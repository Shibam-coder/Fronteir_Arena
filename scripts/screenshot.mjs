/* Visual QA: screenshots the dev server at desktop + mobile widths.
   Scrolls through the page first so scroll-reveal animations trigger. */
import { chromium as pw } from 'playwright-core'
import chromium from '@sparticuz/chromium'
import { mkdirSync } from 'node:fs'

const URL = process.env.SHOT_URL ?? 'http://localhost:5173/'
const OUT = 'shots'
mkdirSync(OUT, { recursive: true })

const executablePath = await chromium.executablePath()
const browser = await pw.launch({
  executablePath,
  args: chromium.args,
  headless: true,
})

async function settleAll(page) {
  // Step-scroll through the whole page to trigger every whileInView reveal
  await page.evaluate(async () => {
    const h = document.body.scrollHeight
    for (let y = 0; y < h; y += 400) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 60))
    }
    window.scrollTo(0, h)
  })
  await page.waitForTimeout(1200)
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(700)
}

async function shoot(name, width, height, opts = {}) {
  const page = await browser.newPage({ viewport: { width, height } })
  await page.goto(URL, { waitUntil: 'networkidle', timeout: 30000 })
  await page.waitForTimeout(1500)
  if (opts.sections) {
    // per-section viewport shots
    for (const id of opts.sections) {
      await page.evaluate((sel) => {
        document.querySelector(sel)?.scrollIntoView({ behavior: 'instant', block: 'start' })
      }, id)
      await page.waitForTimeout(1100)
      await page.screenshot({ path: `${OUT}/${name}${id.replace('#', '-')}.png` })
      console.log(`saved ${OUT}/${name}${id.replace('#', '-')}.png`)
    }
    await page.close()
    return
  }
  await settleAll(page)
  await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: opts.full ?? false })
  console.log(`saved ${OUT}/${name}.png`)
  await page.close()
}

await shoot('desktop-hero', 1440, 900, { full: false })
await shoot('desktop-full', 1440, 900, { full: true })
await shoot('desktop-sec', 1440, 900, {
  sections: ['#brief', '#timeline', '#prizes', '#rules', '#faq'],
})
await shoot('mobile-full', 390, 844, { full: true })
await shoot('tablet-full', 820, 1180, { full: true })

await browser.close()
console.log('done')
