// Renders every page to static HTML after the client build, so search engines and AI answer engines
// (most of which do not run JavaScript) receive the full content and the structured data.
// Run by `npm run build`. Pass another output folder as the first argument to prerender a build
// made with `vite build --outDir`.
//
// dist/index.html is the home page. Every other page is one of site/pages/*.json (imported from the
// live site by scripts/import-site.mjs) stamped into dist/page.html, the shared template.
import { readFile, writeFile, readdir, rm } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import { resolve, dirname } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, process.argv[2] || "dist");
const { render, renderPage, jsonLd } = await import(pathToFileURL(resolve(root, "dist-ssr/entry-server.js")));
const SITE = "https://rainbowconnections.com.au";

const attr = (s) => s.replace(/&(?!\w+;|#\d+;)/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const need = (template, markers, name) => {
  for (const m of markers) if (!template.includes(m)) throw new Error(`prerender: ${m} is missing from ${name}`);
};
const fill = (template, values) =>
  Object.entries(values).reduce((html, [marker, value]) => html.replaceAll(marker, () => value), template);

// The live site's stylesheet (fenced to .legacy), its cookie notice and the script that runs both.
// The inner <div> stands in for the old <body class="theme-dark interior">.
const legacyCss = '<link rel="stylesheet" href="css/legacy.css" />';
const cookies = await readFile(resolve(root, "site/cookies.html"), "utf8");
const tail = (scripts) =>
  [
    `<div class="legacy cookie-host"><div class="theme-dark interior">\n${cookies}</div></div>`,
    ...["js/consent.js", "js/main.js", ...scripts].map((src) => `<script src="${src}" defer></script>`),
  ].join("\n    ");

// The enquiry form collects personal details, so it carries a consent box that must be ticked before
// anything is sent (js/enquiry.js enforces it and js/consent.js records it). It is added here, not in the
// imported page, so a fresh import cannot drop it. The build fails if the form has moved.
const consentBox = `<div class="consent-check">
            <label for="f-consent"><input id="f-consent" name="consent" type="checkbox" required aria-describedby="err-consent"> <span>I agree to Rainbow Connections collecting and using the details in this form to reply to my enquiry, as set out in the <a href="privacy.html">privacy policy</a>. If I am sharing someone else's details, I have their OK to do so. <span style="color:var(--berry)">*</span></span></label>
            <p class="field-error" id="err-consent" role="alert" hidden></p>
          </div>

          `;
const withConsentBox = (main) => {
  const anchor = '<p class="form-error" id="enquiry-error"';
  if (main.split(anchor).length !== 2) throw new Error("prerender: could not place the consent box on the enquiry form");
  return main.replace(anchor, consentBox + anchor);
};

// Every page heading carries one phrase in rainbow lettering, as the home page does. Most imported pages
// already mark theirs with .grad-text; the policy pages do not, so theirs is picked here.
const RAINBOW_WORDS = {
  accessibility: "not by afterthought.",
  "child-safety": "safe, heard and believed.",
  complaints: "Tell us",
  "conflict-of-interest": "Nothing else.",
  "participant-rights": "Always.",
  privacy: "handled with care.",
  safeguarding: "No exceptions.",
};
const withRainbowWord = (slug, main) => {
  const h1 = main.match(/<h1[^>]*>[\s\S]*?<\/h1>/);
  if (!h1) throw new Error(`prerender: ${slug} has no <h1>`);
  if (h1[0].includes("grad-text")) return main;
  const words = RAINBOW_WORDS[slug];
  if (!words || h1[0].split(words).length !== 2) throw new Error(`prerender: no rainbow phrase set for the ${slug} heading`);
  return main.replace(h1[0], h1[0].replace(words, `<span class="grad-text">${words}</span>`));
};

// Home page
const homePath = resolve(dist, "index.html");
const home = await readFile(homePath, "utf8");
need(home, ["<!--app-->", "<!--jsonld-->", "<!--head-->", "<!--tail-->"], "index.html");
const body = render();
if (!body.includes("<h1")) throw new Error("prerender: rendered home page has no <h1>");
const ld = `<script type="application/ld+json">${jsonLd().replace(/</g, "\\u003c")}</script>`;
await writeFile(
  homePath,
  fill(home, { "<!--app-->": body, "<!--jsonld-->": ld, "<!--head-->": legacyCss, "<!--tail-->": tail([]) })
);

// Every other page
const templatePath = resolve(dist, "page.html");
const template = await readFile(templatePath, "utf8");
need(template, ["__TITLE__", "__DESCRIPTION__", "__ROOT__", "<!--app-->", "<!--head-->", "<!--tail-->"], "page.html");
const files = (await readdir(resolve(root, "site/pages"))).filter((f) => f.endsWith(".json"));
for (const file of files) {
  const page = JSON.parse(await readFile(resolve(root, "site/pages", file), "utf8"));
  if (page.slug === "get-support") page.main = withConsentBox(page.main);
  page.main = withRainbowWord(page.slug, page.main);
  const url = `${SITE}/${page.slug}.html`;
  const head = [
    legacyCss,
    `<link rel="canonical" href="${url}" />`,
    `<meta name="robots" content="${page.robots || "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="en_AU" />',
    '<meta property="og:site_name" content="Rainbow Connections Disability Services" />',
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${attr(page.title)}" />`,
    `<meta property="og:description" content="${attr(page.description)}" />`,
    `<meta property="og:image" content="${SITE}/img/rc/team-full.jpg" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    ...page.jsonLd.map((json) => `<script type="application/ld+json">${json}</script>`),
  ].join("\n    ");
  const rootAttrs = `data-slug="${page.slug}" data-body-class="${page.bodyClass}" data-easy-read="${page.easyRead}"`;
  const html = fill(template, {
    __TITLE__: page.title,
    __DESCRIPTION__: attr(page.description),
    __ROOT__: rootAttrs,
    "<!--app-->": renderPage(page),
    "<!--head-->": head,
    "<!--tail-->": tail(page.scripts),
  });
  if (!html.includes("<h1")) throw new Error(`prerender: ${page.slug} has no <h1>`);
  await writeFile(resolve(dist, `${page.slug}.html`), html);
}
await rm(templatePath);
await rm(resolve(root, "dist-ssr"), { recursive: true });
console.log(`prerendered the home page and ${files.length} other pages into ${dist}`);
