// Pulls the inner pages of rainbowconnections.com.au into this project so they can be rebuilt in the
// new design. Run it by hand when the live site's copy changes:
//
//   node scripts/import-site.mjs ../rainbow-connections-website
//
// The live site is a static site whose pages are generated from one script, so every page has the same
// shape: a head, the old header, a <main>, the old footer. This script keeps each page's <main>, title,
// description and structured data (site/pages/*.json), and throws the old header and footer away.
// scripts/prerender.mjs then wraps each one in the new header, footer and dock.
//
// Easy Read pages and the printable price guide are copied as they are. They are deliberately plain,
// and restyling them would work against the people they are written for.
import { readFile, writeFile, mkdir, readdir, copyFile, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import postcss from "postcss";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const src = resolve(process.argv[2] || "../rainbow-connections-website");
if (!existsSync(resolve(src, "css/main.css"))) throw new Error(`import-site: ${src} is not the live site checkout`);

const all = (await readdir(src)).filter((f) => f.endsWith(".html"));
const asIs = all.filter((f) => f.startsWith("easy-read") || f === "price-guide.html");
const pages = all.filter((f) => f !== "index.html" && !asIs.includes(f));

const pick = (html, re) => (html.match(re) || [])[1] || "";
const out = resolve(root, "site/pages");
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

const used = new Set();
const note = (html) => {
  for (const m of html.matchAll(/(?:src|href|srcset|content)="(images\/[^"?# ]+)/g)) used.add(m[1]);
  for (const m of html.matchAll(/url\(["']?(?:\.\.\/)?(images\/[^"')?#]+)/g)) used.add(m[1]);
};

for (const file of pages) {
  const html = await readFile(resolve(src, file), "utf8");
  const main = pick(html, /<main[^>]*>([\s\S]*?)<\/main>/);
  if (!main.includes("<h1")) throw new Error(`import-site: ${file} has no <h1> in <main>`);
  note(main);
  const page = {
    slug: file.replace(/\.html$/, ""),
    title: pick(html, /<title>([^<]*)<\/title>/),
    description: pick(html, /<meta name="description" content="([^"]*)"/),
    robots: pick(html, /<meta name="robots" content="([^"]*)"/),
    bodyClass: pick(html, /<body class="([^"]*)"/),
    easyRead: pick(html, /<div class="access-bar"><a href="([^"]*)"/),
    jsonLd: [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]),
    scripts: [...html.matchAll(/<script src="(js\/[^"]+)" defer>/g)].map((m) => m[1]).filter((s) => !/main|silk/.test(s)),
    main,
  };
  await writeFile(resolve(out, `${page.slug}.json`), JSON.stringify(page, null, 2) + "\n");
}

// The cookie notice sits outside <main> on every live page. Keep one copy for the whole site.
const about = await readFile(resolve(src, "about.html"), "utf8");
const cookies = pick(about, /<\/footer>\s*([\s\S]*?)\s*<\/body>/).replace(/<script[\s\S]*?<\/script>/g, "").trim();
if (!cookies.includes('id="cookie-banner"')) throw new Error("import-site: cookie notice not found");
await writeFile(resolve(root, "site/cookies.html"), cookies + "\n");

// One word of each Easy Read and price guide heading is in rainbow lettering, like every other page heading.
const ER_RAINBOW = {
  "easy-read-about.html": "us",
  "easy-read-affirming-care.html": "yourself",
  "easy-read-child-safety.html": "safe",
  "easy-read-complaints.html": "complain",
  "easy-read-conflicts.html": "fair and honest",
  "easy-read-get-support.html": "get support",
  "easy-read-pricing.html": "costs",
  "easy-read-privacy.html": "information",
  "easy-read-safeguarding.html": "safe",
  "easy-read-services.html": "do",
  "easy-read-your-rights.html": "rights",
  "easy-read.html": "Easy Read",
  "price-guide.html": "Price guide"
};
const ER_RAINBOW_CSS = `
/* Easy Read and price guide headings: one word in rainbow lettering, in deep tones that hold 3:1 on the
   light page. Printed copies and forced-colour modes get plain text. */
.er-rainbow{background:linear-gradient(90deg,#d6246e,#d9480f,#b86e00,#2b8a3e,#1971c2,#862e9c);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;padding:.08em .04em .14em;margin:-.08em -.04em -.14em;-webkit-box-decoration-break:clone;box-decoration-break:clone}
@media print,(forced-colors:active){.er-rainbow{background:none;-webkit-text-fill-color:currentColor}}
`;
const erRainbow = (file, html) => {
  const word = ER_RAINBOW[file];
  if (!word) return html;
  const h1 = html.match(/<h1>(.*?)<\/h1>/);
  if (!h1 || h1[1].split(word).length !== 2) throw new Error(`import-site: no rainbow word found in the ${file} heading`);
  return html.replace(h1[0], `<h1>${h1[1].replace(word, `<span class="er-rainbow">${word}</span>`)}</h1>`);
};

// Static files the pages lean on.
const pub = resolve(root, "public");
for (const d of ["css", "js", "images", "images/team"]) await mkdir(resolve(pub, d), { recursive: true });
for (const f of asIs) {
  const html = await readFile(resolve(src, f), "utf8");
  note(html);
  await writeFile(resolve(pub, f), erRainbow(f, html.replace(/&family=JetBrains\+Mono:wght@[0-9;]*/, "")));
}
// The monospaced number face is not used here: codes and figures take the body face.
const css = (await readFile(resolve(src, "css/main.css"), "utf8")).replace(/--font-mono:[^;}]*/, "--font-mono:var(--font-body)");
note(css);
await writeFile(resolve(pub, "css/main.css"), css + ER_RAINBOW_CSS);
// main.js and enquiry.js have been changed here to use the consent tracker (public/js/consent.js), so a
// re-import must not put the live site's older copies back over them.
const keepOurs = new Set(["main.js", "enquiry.js"]);
for (const f of await readdir(resolve(src, "js"))) {
  if (!keepOurs.has(f)) await copyFile(resolve(src, "js", f), resolve(pub, "js", f));
}
for (const img of used) {
  if (!existsSync(resolve(src, img))) throw new Error(`import-site: ${img} is referenced but missing`);
  await mkdir(dirname(resolve(pub, img)), { recursive: true });
  await copyFile(resolve(src, img), resolve(pub, img));
}

// The old stylesheet styles the whole document. Here it may only touch the imported content, so every
// rule is fenced inside .legacy (the <main> and the cookie notice carry that class) and the rules for
// the old header, footer and backdrop are dropped.
const CHROME = /\.(site-header|nav(-[\w-]+)?|footer(-[\w-]+)?|access-bar|silk|aurora|spine(-[\w-]+)?|skip-link)\b/;
const fence = (sel) => {
  const s = sel.trim();
  const m = s.match(/^(?:html|:root|body)((?:[.:[][^\s>+~,]*)?)(.*)$/s);
  if (m) return `.legacy${m[1]}${m[2]}`;
  return `.legacy ${s}`;
};
const scoped = await postcss([
  (tree) => {
    tree.walkRules((rule) => {
      if (rule.parent.type === "atrule" && /keyframes$/.test(rule.parent.name)) return;
      const keep = rule.selectors.filter((s) => !CHROME.test(s));
      if (!keep.length) return rule.remove();
      rule.selectors = keep.map(fence);
    });
  },
]).process(css, { from: undefined });
await writeFile(resolve(pub, "css/legacy.css"), `/* Generated by scripts/import-site.mjs from the live site's css/main.css. Do not edit. */\n${scoped.css}`);

console.log(`imported ${pages.length} pages, copied ${asIs.length} as they are, ${used.size} images`);
