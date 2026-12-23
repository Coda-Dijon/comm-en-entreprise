// Génère artefacts/09-cloture-et-evaluation/ressources.pdf à partir de ressources.html
// (même contenu, liens cliquables). À relancer après chaque modification de la page : npm run ressources
import { chromium } from 'playwright-chromium'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'artefacts', '09-cloture-et-evaluation')
const browser = await chromium.launch()
const page = await browser.newPage()
await page.goto('file://' + join(dir, 'ressources.html'), { waitUntil: 'networkidle' })
await page.evaluate(() => document.fonts.ready)
const broken = await page.$$eval('img', imgs => imgs.filter(i => !i.naturalWidth).map(i => i.getAttribute('src')))
if (broken.length) { console.error('Images introuvables :', broken); process.exit(1) }
await page.pdf({ path: join(dir, 'ressources.pdf'), preferCSSPageSize: true, printBackground: true })
await browser.close()
console.log('ressources.pdf généré')
