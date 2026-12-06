// Makes public/price-guide.pdf from the printable price guide, so people get a real file to download
// instead of having to use their browser's "Save as PDF". Run it by hand after changing
// public/price-guide.html:
//
//   npm run build && NODE_PATH=$(npm root -g) node scripts/price-guide-pdf.mjs
//
// It needs Playwright with Chromium on the machine. It also records a fingerprint of the page it
// printed (site/price-guide-pdf.json), and the build refuses to go on if the page has changed since,
// so the PDF can never quietly show old prices.
import { readFile, writeFile, stat } from "node:fs/promises";
import { createHash } from "node:crypto";
import { fileURLToPath, pathToFileURL } from "node:url";
import { resolve, dirname } from "node:path";
import { createRequire } from "node:module";

// require(), not import, so a Playwright installed for the whole machine is found too.
const { chromium } = createRequire(import.meta.url)("playwright");

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = resolve(root, "public/price-guide.html");
const built = resolve(root, "dist/price-guide.html");
const out = resolve(root, "public/price-guide.pdf");

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(pathToFileURL(built).href, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.emulateMedia({ media: "print" });
// The on-screen sheet has wide padding; the paper margins do that job here, so it fits one page.
await page.addStyleTag({ content: ".sheet{padding:0 !important} .grp{padding-block:10px !important}" });
await page.pdf({
  path: out,
  format: "A4",
  scale: 0.78,
  printBackground: true,
  tagged: true,
  outline: true,
  margin: { top: "12mm", right: "12mm", bottom: "12mm", left: "12mm" },
});
await browser.close();

const sha = createHash("sha256").update(await readFile(source)).digest("hex");
const { size } = await stat(out);
await writeFile(resolve(root, "site/price-guide-pdf.json"), JSON.stringify({ source: sha, bytes: size }, null, 2) + "\n");
console.log(`wrote public/price-guide.pdf (${Math.round(size / 1024)} KB)`);
