// Renders cv/cv.html to a print-ready PDF plus page previews for the site.
// Usage: npm run cv   (set CHROME_PATH if Chrome/Edge lives somewhere unusual)
import { existsSync, mkdirSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"
import puppeteer from "puppeteer-core"

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const pdfOut = resolve(root, "public/docs/ahmed-abdirizak-cv.pdf")
const previewDir = resolve(root, "public/images/cv")

const executablePath =
  process.env.CHROME_PATH ??
  [
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
  ].find(existsSync)

if (!executablePath) throw new Error("Chrome/Edge not found — set CHROME_PATH")

mkdirSync(dirname(pdfOut), { recursive: true })
mkdirSync(previewDir, { recursive: true })

const browser = await puppeteer.launch({ executablePath, headless: true, args: ["--allow-file-access-from-files"] })
const page = await browser.newPage()
await page.goto(pathToFileURL(resolve(root, "cv/cv.html")).href, { waitUntil: "networkidle0" })
await page.evaluate(() => document.fonts.ready)

await page.pdf({ path: pdfOut, format: "A4", printBackground: true, preferCSSPageSize: true })

// 2x previews of each A4 page for the on-site viewer
await page.setViewport({ width: 900, height: 1200, deviceScaleFactor: 2 })
const pages = await page.$$(".page")
for (const [i, el] of pages.entries()) {
  await el.screenshot({ path: resolve(previewDir, `page-${i + 1}.webp`), type: "webp", quality: 82 })
}

await browser.close()
console.log(`CV → ${pdfOut} (${pages.length} pages + previews)`)
