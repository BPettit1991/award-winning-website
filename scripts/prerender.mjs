// Renders the page to static HTML after the client build, so search engines and
// AI answer engines (most of which do not run JavaScript) receive the full content
// and the structured data. Run by `npm run build`.
import { readFile, writeFile, rm } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import { resolve, dirname } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const htmlPath = resolve(root, "dist/index.html");
const { render, jsonLd } = await import(pathToFileURL(resolve(root, "dist-ssr/entry-server.js")));

const template = await readFile(htmlPath, "utf8");
for (const marker of ["<!--app-->", "<!--jsonld-->"]) {
  if (!template.includes(marker)) throw new Error(`prerender: ${marker} is missing from index.html`);
}

const body = render();
if (!body.includes("<h1")) throw new Error("prerender: rendered page has no <h1>");

const ld = `<script type="application/ld+json">${jsonLd().replace(/</g, "\\u003c")}</script>`;
await writeFile(htmlPath, template.replace("<!--app-->", body).replace("<!--jsonld-->", ld));
await rm(resolve(root, "dist-ssr"), { recursive: true });
console.log(`prerendered dist/index.html (${(body.length / 1024).toFixed(1)} kB of HTML)`);
