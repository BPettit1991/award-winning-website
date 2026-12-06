// Renders every page to static HTML after the client build, so search engines and AI answer engines
// (most of which do not run JavaScript) receive the full content and the structured data.
// Run by `npm run build`. Pass another output folder as the first argument to prerender a build
// made with `vite build --outDir`.
//
// dist/index.html is the home page. Every other page is one of site/pages/*.json (imported from the
// live site by scripts/import-site.mjs) stamped into dist/page.html, the shared template.
import {
  readFile,
  writeFile,
  readdir,
  rm,
  mkdir,
  copyFile,
} from "node:fs/promises";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { buildServicePages } from "./service-pages.mjs";
import { buildEasyReadPages } from "./easy-read-pages.mjs";
import { loadEasyReadIcons } from "./easy-read-icons.mjs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { resolve, dirname } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, process.argv[2] || "dist");
const { render, renderPage, jsonLd } = await import(
  pathToFileURL(resolve(root, "dist-ssr/entry-server.js"))
);
const SITE = "https://rainbowconnections.com.au";

const attr = (s) =>
  s
    .replace(/&(?!\w+;|#\d+;)/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");
const need = (template, markers, name) => {
  for (const m of markers)
    if (!template.includes(m))
      throw new Error(`prerender: ${m} is missing from ${name}`);
};
const fill = (template, values) =>
  Object.entries(values).reduce(
    (html, [marker, value]) => html.replaceAll(marker, () => value),
    template,
  );

// The live site's stylesheet (fenced to .legacy), its cookie notice and the script that runs both.
// The inner <div> stands in for the old <body class="theme-dark interior">.
const legacyCss = '<link rel="stylesheet" href="css/legacy.css" />';
// The three font files every page draws its first screen with. The browser only learns about them
// once the stylesheet has arrived, so they are named in the page itself and fetched alongside it.
const fontPreload = (await readdir(resolve(dist, "assets")))
  .filter((f) =>
    /^(hanken-grotesk-latin-wght-normal|poppins-latin-(600|800)-normal)-.*\.woff2$/.test(
      f,
    ),
  )
  .map(
    (f) =>
      `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`,
  )
  .join("\n    ");
if (fontPreload.split("\n").length !== 3)
  throw new Error("prerender: expected three font files to preload");
const cookies = await readFile(resolve(root, "site/cookies.html"), "utf8");
const tail = (scripts) =>
  [
    `<div class="legacy cookie-host"><div class="theme-dark interior">\n${cookies}</div></div>`,
    ...["js/consent.js", "js/main.js", ...scripts].map(
      (src) => `<script src="${src}" defer></script>`,
    ),
  ].join("\n    ");

// The enquiry form collects personal details, so it carries a consent box that must be ticked before
// anything is sent (js/enquiry.js enforces it and js/consent.js records it). It is added here, not in the
// imported page, so a fresh import cannot drop it. The build fails if the form has moved.
const consentBox = `<div class="consent-check">
            <label for="f-consent"><input id="f-consent" name="consent" type="checkbox" required aria-describedby="err-consent"> <span>I agree to Rainbow Connections collecting and using the details in this form to reply to my enquiry, as set out in the <a href="privacy.html">privacy policy</a>. If I am sharing someone else's details, I have their OK to do so. <span style="color:var(--berry)">*</span></span></label>
            <p class="field-error" id="err-consent" role="alert" hidden></p>
          </div>

          `;
// Google once built this page's search snippet from the hidden "thanks" message and the spam trap's
// label. Both stay in the page for the form to use, marked so they are never quoted in results.
const withoutSnippetLeaks = (main) => {
  const marks = [
    '<div class="form-success" id="enquiry-success"',
    '<div class="hp-field"',
  ];
  for (const m of marks)
    if (main.split(m).length !== 2)
      throw new Error("prerender: the enquiry form's hidden parts have moved");
  return marks.reduce(
    (html, m) => html.replace(m, `${m} data-nosnippet`),
    main,
  );
};
const withConsentBox = (main) => {
  const anchor = '<p class="form-error" id="enquiry-error"';
  if (main.split(anchor).length !== 2)
    throw new Error(
      "prerender: could not place the consent box on the enquiry form",
    );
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
  if (!words || h1[0].split(words).length !== 2)
    throw new Error(`prerender: no rainbow phrase set for the ${slug} heading`);
  return main.replace(
    h1[0],
    h1[0].replace(words, `<span class="grad-text">${words}</span>`),
  );
};

// Search and sharing. Every image carries its real size (site/image-sizes.json, written by
// scripts/images.py) so nothing jumps as photos arrive, and every page shares the same 1200x630 card.
const sizes = JSON.parse(
  await readFile(resolve(root, "site/image-sizes.json"), "utf8"),
);
const sized = (html) =>
  html.replace(/<img\b[^>]*>/g, (tag) => {
    if (/\swidth=/.test(tag)) return tag;
    const size = sizes[tag.match(/\ssrc="\/?([^"]+)"/)?.[1]];
    return size
      ? tag.replace(/\s*\/?>$/, ` width="${size[0]}" height="${size[1]}">`)
      : tag;
  });
const OG_IMAGE = [
  `<meta property="og:image" content="${SITE}/img/rc/og-image.jpg" />`,
  '<meta property="og:image:width" content="1200" />',
  '<meta property="og:image:height" content="630" />',
  '<meta property="og:image:alt" content="The Rainbow Connections team standing together under the Rainbow Connections logo, with two dogs at the front" />',
];

// Titles and descriptions that ran past what a search result shows.
const SHORT_NAME = [
  " | Rainbow Connections Disability Services",
  " | Rainbow Connections",
];
const TITLES = {
  about: "About Us: LGBTIQA+ Inclusive NDIS Provider | Rainbow Connections",
  services:
    "NDIS Support Services Central Coast & Newcastle | Rainbow Connections",
  "affirming-care":
    "Gender-Affirming & Neuro-Affirming NDIS Support | Rainbow Connections",
  team: "Meet the Team: NDIS Support Workers | Rainbow Connections",
  pricing: "NDIS Pricing and Price Guide | Rainbow Connections",
  "get-support":
    "Get NDIS Support, Central Coast & Newcastle | Rainbow Connections",
  contact: "Contact Us: Central Coast & Newcastle | Rainbow Connections",
  careers: "NDIS Support Worker Careers | Rainbow Connections",
  "ndis-telehealth-support":
    "How NDIS Telehealth Support Works | Rainbow Connections",
  "ndis-participant-rights-and-safety":
    "Your Rights and Safety on the NDIS | Rainbow Connections",
};
const DESCRIPTIONS = {
  "ndis-support-categories":
    "A plain-language guide to NDIS support budgets: Core, Capacity Building, Capital and Recurring. What each one funds, who benefits, and where we fit in.",
};
const withSearchText = (page) => {
  page.title =
    TITLES[page.slug] ||
    (page.title.length > 62 ? page.title.replace(...SHORT_NAME) : page.title);
  page.description = DESCRIPTIONS[page.slug] || page.description;
  if (page.title.length > 70 || page.description.length > 160)
    throw new Error(`prerender: ${page.slug} title or description is too long`);
};

// Each person's gallery came across with one alt repeated on all three photos. These say what is in each.
const TEAM_ALTS = {
  "natalie-rainbow":
    "Natalie in a rainbow striped dress, holding a sparkly rainbow above their head",
  "natalie-fan":
    "Natalie smiling in front of balloons, holding a Rainbow Connections fan",
  "natalie-sitting":
    "Natalie sitting on the floor in a rainbow dress, with balloons and streamers behind",
  "ben-flag":
    "Ben standing barefoot and smiling, holding a rainbow pride flag at one side",
  "ben-hug":
    "Ben sitting cross-legged in front of a wall of balloons as confetti falls",
  "ben-ball":
    "Ben sitting cross-legged on the floor, holding a rainbow striped ball",
  "cheyenne-wrap":
    "Cheyenne wrapped in a rainbow pride flag, wearing a green frog hat",
  "cheyenne-flag":
    "Cheyenne holding a rainbow pride flag stretched out behind their shoulders",
  "cheyenne-plushies":
    "Cheyenne sitting on the floor with a handheld game, surrounded by three plush toys",
  "indo-fan": "Indo sitting on the floor, holding up a Rainbow Connections fan",
  "indo-confetti": "Indo sitting on the floor and looking up as confetti falls",
  "indo-kneel": "Indo kneeling and smiling as bubbles float past",
  "juno-bugs": "Juno laughing and holding up a book",
  "juno-twilight":
    "Juno holding a red and white felt mushroom out towards the camera",
  "juno-confetti": "Juno smiling and holding a framed display of beetles",
  "nic-dog": "Nic crouching beside a black and tan dog, one arm around it",
  "nic-cape": "Nic holding a dark cape open wide with both arms",
  "nic-portrait":
    "Nic standing with a green coat draped over their arms, wearing layered necklaces and rings",
  "tab-dog": "Tab crouching to pat a black dog",
  "tab-rainbow":
    "Tab smiling in a bright patterned shirt, with balloons behind",
  "tab-fan":
    "Tab holding an open Rainbow Connections fan in front of a wall of balloons",
  "wendy-cape":
    "Wendy holding a transgender pride flag up behind them with both arms",
  "wendy-shark": "Wendy lifting a large plush shark into the air",
  "wendy-fan":
    "Wendy holding an open Rainbow Connections fan in front of balloons",
};
const withGalleryAlts = (main) => {
  const seen = new Set();
  const out = main.replace(
    /<img src="images\/team\/([a-z0-9-]+)\.jpg" alt="[^"]+ photo shoot"/g,
    (tag, file) => {
      if (!TEAM_ALTS[file])
        throw new Error(
          `prerender: no alt text written for team photo ${file}`,
        );
      seen.add(file);
      return `<img src="images/team/${file}.jpg" alt="${attr(TEAM_ALTS[file])}"`;
    },
  );
  if (seen.size !== Object.keys(TEAM_ALTS).length)
    throw new Error(
      "prerender: the team gallery no longer matches its alt text list",
    );
  return out;
};

// Team cards: the photo sits beside the person's name, so the import leaves its alt empty. Name it for
// image search, and drop the inline error handler, which the site's content security policy refuses.
const withTeamAlts = (main) =>
  main
    .replace(/<button class="member-card"[\s\S]*?<\/button>/g, (card) => {
      const name = card.match(/class="member-name">([^<]+)</)?.[1];
      const role = card.match(/class="member-role">([^<]+)</)?.[1];
      if (!name || !role)
        throw new Error("prerender: a team card has no name or role");
      return card.replace(
        /alt="" loading="lazy" onerror="this.remove\(\)"/,
        `alt="${attr(`${name}, ${role} at Rainbow Connections`)}" loading="lazy"`,
      );
    })
    .replaceAll(' onerror="this.remove()"', "");

// Last change of a source file, for the sitemap. Falls back to today outside a full git checkout.
const today = new Date().toISOString().slice(0, 10);
const lastChanged = (path) => {
  try {
    return (
      execFileSync("git", ["log", "-1", "--format=%cs", "--", path], {
        cwd: root,
        encoding: "utf8",
      }).trim() || today
    );
  } catch {
    return today;
  }
};
const PRIORITY = {
  services: 0.9,
  "get-support": 0.9,
  about: 0.8,
  team: 0.8,
  "affirming-care": 0.8,
  pricing: 0.8,
  contact: 0.7,
  careers: 0.7,
};
const sitemap = [{ loc: `${SITE}/`, lastmod: lastChanged("src"), priority: 1 }];

// Corrections to the imported pages, as confirmed by the business. Kept here so a fresh import cannot
// undo them; the build fails if the original wording has moved.
const tel = (number, label, extra = "") =>
  `<a href="tel:${number}" class="mono"${extra}>${label}</a>`;
const BOLD = ' style="font-weight:600"';
const CORRECTIONS = {
  team: [
    // Tab is accredited in art therapy, but art therapy is not a service we offer.
    [
      "Tab is a compassionate and creative art therapist who brings",
      "Tab is a compassionate and creative support worker, and an accredited art therapist, who brings",
    ],
    [
      'expressing themselves.</p>\n        <h3>Things I love</h3>\n        <ul class="love-list" role="list">\n          <li>My dogs Toast and Niles</li>',
      'expressing themselves. Rainbow Connections does not offer art therapy as a service, but Tab\'s training shapes how she supports people every day.</p>\n        <h3>Things I love</h3>\n        <ul class="love-list" role="list">\n          <li>My dogs Toast and Niles</li>',
    ],
    // A start date does not go out of date the way a length of service does.
    [
      "With three years at the company, Ben began his journey as a support worker",
      "Ben joined at the beginning of 2024 as a support worker",
    ],
  ],
  // Say whose number each one is.
  contact: [
    [
      `${tel("+61243131690", "02 4313 1690", BOLD)}<br>${tel("+61422590867", "0422 590 867", BOLD)}<br>${tel("+61422590938", "0422 590 938", BOLD)}`,
      `Office ${tel("+61243131690", "02 4313 1690", BOLD)}<br>Natalie ${tel("+61422590867", "0422 590 867", BOLD)}<br>Ben ${tel("+61422590938", "0422 590 938", BOLD)}`,
    ],
  ],
  "get-support": [
    [
      `${tel("+61243131690", "02 4313 1690")} or ${tel("+61422590867", "0422 590 867")}`,
      `Office ${tel("+61243131690", "02 4313 1690")}<br>Natalie ${tel("+61422590867", "0422 590 867")}<br>Ben ${tel("+61422590938", "0422 590 938")}`,
    ],
  ],
  // The site keeps a record of consent (public/js/consent.js), so the policy has to say so.
  privacy: [
    [
      `any time via <button type="button" class="footer-cookie-btn" id="open-cookie-settings-inline" style="text-decoration:underline;font-weight:600;color:var(--link-rose)">Cookie settings</button>.</p>`,
      `any time via <button type="button" class="footer-cookie-btn" id="open-cookie-settings-inline" style="text-decoration:underline;font-weight:600;color:var(--link-rose)">Cookie settings</button>.</p>

    <h2>Our record of your consent</h2>
    <p>When you make a cookie choice, or tick the consent box and send an enquiry, we keep a record that you did. It holds a random reference created in your browser, what you agreed to, which version of the wording you saw, the page you were on, and the date and time. It does not hold your name, email, phone number or IP address. An enquiry carries the same reference, so we can match it to the consent you gave. A copy of your own record stays on your device, where you can read it under Cookie settings. We keep these records so we can show what was agreed to, and we handle them under this policy.</p>`,
    ],
    ["Last updated: July 2026", "Last updated: December 2026"],
  ],
  // We are not a Supported Independent Living provider, whatever outside directories say.
  services: [
    [
      "We are registered across eight NDIS registration groups.</p>",
      "We are registered across eight NDIS registration groups. We do not offer Supported Independent Living (SIL).</p>",
    ],
  ],
};
const corrected = (slug, main) =>
  (CORRECTIONS[slug] || []).reduce((html, [from, to]) => {
    if (html.split(from).length !== 2)
      throw new Error(
        `prerender: a correction for ${slug} no longer matches: ${from.slice(0, 60)}`,
      );
    return html.replace(from, () => to);
  }, main);

// The pricing page shows the whole price table, read from the printable price guide so the two always
// carry the same figures. It is a real table, so screen readers and search engines can read it in place.
const priceTable = async () => {
  const guide = await readFile(
    resolve(root, "public/price-guide.html"),
    "utf8",
  );
  const rows = [
    ...guide.matchAll(
      /<div class="grp">\s*<span class="code">([^<]+)<\/span>\s*<div>\s*<p class="name">([^<]+)<\/p>\s*<p class="desc">([^<]+)<\/p>\s*<\/div>\s*<span class="rate">([^<]+)<\/span>/g,
    ),
  ];
  const note = guide
    .match(/<strong>Please note:<\/strong>([^<]+)</)?.[1]
    .trim();
  const small = guide.match(/<footer[^>]*>\s*<p[^>]*>([^<]+)<\/p>/)?.[1].trim();
  if (
    rows.length < 8 ||
    guide.split('<div class="grp">').length - 1 !== rows.length ||
    !note ||
    !small
  )
    throw new Error(
      "prerender: could not read the price table from price-guide.html",
    );
  return `<section class="section" aria-labelledby="table-h">
    <div class="section-inner" style="max-width:980px">
      <h2 id="table-h" class="faq-title">The full price table.</h2>
      <p class="faq-intro">These are the national NDIS price limits for 2026\u201327, the most any provider can charge. Your actual supports depend on your plan, and you approve a service agreement before we begin.</p>
      <div class="price-table-wrap">
        <table class="price-table">
          <caption class="visually-hidden">NDIS price limits for each support Rainbow Connections is registered to provide, 2026\u201327</caption>
          <thead><tr><th scope="col">Support</th><th scope="col">Price limit</th></tr></thead>
          <tbody>
            ${rows.map(([, code, name, desc, rate]) => `<tr><th scope="row"><span class="price-code">NDIS ${code}</span>${name.trim()}<span class="price-desc">${desc.trim()}</span></th><td>${rate.trim()}</td></tr>`).join("\n            ")}
          </tbody>
        </table>
      </div>
      <p class="price-note"><strong>Please note:</strong> ${note}</p>
      <p class="price-note">${small}</p>
    </div>
  </section>

  `;
};
const withPriceTable = async (main) => {
  const anchor = '<section class="section" aria-labelledby="dl-h">';
  const old = [
    "Download the full price guide",
    "A clean, printable summary of our supports",
    "View &amp; download price guide",
  ];
  if (main.split(anchor).length !== 2 || old.some((t) => !main.includes(t)))
    throw new Error("prerender: the pricing page's download block has moved");
  // The PDF is made by scripts/price-guide-pdf.mjs. Refuse to build if the guide has changed since.
  const pdf = JSON.parse(
    await readFile(resolve(root, "site/price-guide-pdf.json"), "utf8"),
  );
  const guide = createHash("sha256")
    .update(await readFile(resolve(root, "public/price-guide.html")))
    .digest("hex");
  if (guide !== pdf.source)
    throw new Error(
      "prerender: public/price-guide.html has changed since the PDF was made. Run scripts/price-guide-pdf.mjs.",
    );
  let linked = false;
  const out = main
    .replace(anchor, (await priceTable()) + anchor)
    .replace(old[0], "Want a copy to keep?")
    .replace(old[1], "A clean, printable copy of the table above")
    .replace(old[2], "Open the printable price guide")
    .replace(
      /(<div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center">\s*)<a class="btn-gold" href="price-guide.html"/,
      (m, open) => {
        linked = true;
        return `${open}<a class="btn-gold" href="price-guide.pdf" download>Download the price guide (PDF, ${Math.round(pdf.bytes / 1024)} KB)</a>\n        <a class="btn-gold" href="price-guide.html"`;
      },
    )
    .replace(/<p[^>]*>Opens a print-ready page\.[^<]*<\/p>/, "");
  if (!linked || out.includes("Save as PDF"))
    throw new Error(
      "prerender: could not add the PDF download to the pricing page",
    );
  return out;
};

// Easy Read pages used to be a dead end: one link back to the matching page and nothing else. Each now
// ends with the main menu, in the same card style as the Easy Read topic list.
// The Easy Read privacy page says, in plain words, that we keep a record of consent (the full policy
// says the same). Its "Email us" button also dialled the phone on the live site; it now opens an email.
const withConsentCard = (html) => {
  const before =
    '<section class="er-card">\n    <h2><span class="er-icon er-gold"';
  const button = '<a class="er-btn" href="tel:+61243131690">';
  if (
    html.split(before).length !== 2 ||
    html.split(button).length !== 2 ||
    !html.includes("You can see it</h2>")
  )
    throw new Error(
      "prerender: the Easy Read privacy page has changed, so the consent card has no place to go",
    );
  const card = `<section class="er-card">
    <h2>${easyReadIcons.headingIcon("tick the box", 0)}What you said yes to</h2>
    <p>Cookies are small files a website saves on your device.</p>
    <p>You choose which cookies are OK.</p>
    <p>We keep a note of what you chose.</p>
    <p>We also keep a note when you tick the box on our enquiry form.</p>
    <p>The note does not have your name in it.</p>
    <p>It does not have your phone number or email.</p>
    <p>You can see your note on our main website, under Cookie settings.</p>
  </section>

  `;
  return html
    .replace(before, () => card + before)
    .replace(
      button,
      '<a class="er-btn" href="mailto:info@rainbowconnections.com.au">',
    );
};
const EASY_READ_SITE_NAV = `
  <section class="er-card" data-nosnippet>
    <h2>Our main website</h2>
    <p>These pages have more information.</p>
    <p>They use harder words.</p>
    <nav class="er-topics" aria-label="Main website">
      ${[
        ["Home", "index.html"],
        ["About us", "about.html"],
        ["Meet the team", "team.html"],
        ["Our services", "services.html"],
        ["Affirming care", "affirming-care.html"],
        ["Pricing", "pricing.html"],
        ["NDIS guides", "ndis-support-categories.html"],
        ["Careers", "careers.html"],
        ["Contact us", "contact.html"],
        ["Get support", "get-support.html"],
      ]
        .map(
          ([label, href]) => `<a class="er-topic" href="${href}">${label}</a>`,
        )
        .join("\n      ")}
    </nav>
  </section>
`;

// Home page
const homePath = resolve(dist, "index.html");
const home = await readFile(homePath, "utf8");
need(
  home,
  ["<!--app-->", "<!--jsonld-->", "<!--head-->", "<!--tail-->"],
  "index.html",
);
const body = render();
if (!body.includes("<h1"))
  throw new Error("prerender: rendered home page has no <h1>");
const ld = `<script type="application/ld+json">${jsonLd().replace(/</g, "\\u003c")}</script>`;
await writeFile(
  homePath,
  fill(home, {
    "<!--app-->": body,
    "<!--jsonld-->": ld,
    "<!--head-->": `${fontPreload}\n    ${legacyCss}`,
    "<!--tail-->": tail([]),
  }),
);

// Every other page
const templatePath = resolve(dist, "page.html");
const template = await readFile(templatePath, "utf8");
need(
  template,
  [
    "__TITLE__",
    "__DESCRIPTION__",
    "__ROOT__",
    "<!--app-->",
    "<!--head-->",
    "<!--tail-->",
  ],
  "page.html",
);
const files = (await readdir(resolve(root, "site/pages"))).filter((f) =>
  f.endsWith(".json"),
);
const services = await buildServicePages({ root, site: SITE, attr });
const pages = [
  ...(await Promise.all(
    files.map(async (file) => ({
      ...JSON.parse(await readFile(resolve(root, "site/pages", file), "utf8")),
      source: `site/pages/${file}`,
    })),
  )),
  ...services.pages,
];
if (new Set(pages.map((p) => p.slug)).size !== pages.length)
  throw new Error("prerender: two pages share an address");
const easyReadIcons = await loadEasyReadIcons(root);
await mkdir(resolve(dist, "css"), { recursive: true });
await copyFile(
  resolve(root, "site/easy-read-icons.css"),
  resolve(dist, "css/easy-read-icons.css"),
);
const easyRead = await buildEasyReadPages({
  root,
  dist,
  site: SITE,
  attr,
  icons: easyReadIcons,
});
for (const page of pages) {
  page.easyRead = easyRead.easyReadFor[page.slug] || page.easyRead;
  if (page.slug === "services")
    page.main = services.withServiceLinks(page.main);
  if (page.slug === "pricing") page.main = await withPriceTable(page.main);
  if (page.slug === "get-support")
    page.main = withoutSnippetLeaks(withConsentBox(page.main));
  page.main = sized(
    withRainbowWord(page.slug, corrected(page.slug, page.main)),
  );
  if (page.slug === "services") {
    const said = "We are registered across eight NDIS registration groups.";
    if (!page.jsonLd.some((j) => j.includes(said)))
      throw new Error("prerender: the services FAQ record has moved");
    page.jsonLd = page.jsonLd.map((j) =>
      j.replace(
        said,
        `${said} We do not offer Supported Independent Living (SIL).`,
      ),
    );
  }
  if (page.slug === "team")
    page.main = withGalleryAlts(withTeamAlts(page.main));
  if (page.main.includes("onerror="))
    throw new Error(
      `prerender: ${page.slug} still has an inline event handler`,
    );
  withSearchText(page);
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
    ...OG_IMAGE,
    '<meta name="twitter:card" content="summary_large_image" />',
    ...page.jsonLd.map(
      (json) => `<script type="application/ld+json">${json}</script>`,
    ),
  ].join("\n    ");
  const rootAttrs = `data-slug="${page.slug}" data-body-class="${page.bodyClass}" data-easy-read="${page.easyRead}"`;
  const html = fill(template, {
    __TITLE__: page.title,
    __DESCRIPTION__: attr(page.description),
    __ROOT__: rootAttrs,
    "<!--app-->": renderPage(page),
    "<!--head-->": `${fontPreload}\n    ${head}`,
    "<!--tail-->": tail(page.scripts),
  });
  if (!html.includes("<h1"))
    throw new Error(`prerender: ${page.slug} has no <h1>`);
  await writeFile(resolve(dist, `${page.slug}.html`), html);
  if (!page.robots?.includes("noindex"))
    sitemap.push({
      loc: url,
      lastmod: lastChanged(page.source),
      priority:
        page.priority ||
        PRIORITY[page.slug] ||
        (page.slug.startsWith("ndis-") ? 0.6 : 0.4),
    });
}

// The Easy Read pages and the price guide are whole files copied from public/. Give them the same
// share card, image sizes and a WebPage record as the rest.
const statics = [
  ...(await readdir(resolve(root, "public"))).filter((f) =>
    f.endsWith(".html"),
  ),
  ...easyRead.files,
];
for (const file of statics) {
  const path = resolve(dist, file);
  let html = await readFile(path, "utf8");
  const url = `${SITE}/${file}`;
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(
    /<meta name="description" content="([^"]+)"/,
  )?.[1];
  if (
    !title ||
    !description ||
    !html.includes(`<link rel="canonical" href="${url}">`)
  )
    throw new Error(
      `prerender: ${file} is missing a title, description or canonical`,
    );
  const extra = [...OG_IMAGE];
  if (!html.includes('name="robots"'))
    extra.push(
      '<meta name="robots" content="index, follow, max-image-preview:large" />',
    );
  if (!html.includes("twitter:card"))
    extra.push('<meta name="twitter:card" content="summary_large_image" />');
  if (!html.includes("application/ld+json")) {
    const record = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: title.replace(/&amp;/g, "&"),
      description: description.replace(/&amp;/g, "&"),
      inLanguage: "en-AU",
      isPartOf: { "@id": `${SITE}/#website` },
      publisher: { "@id": `${SITE}/#organization` },
    };
    extra.push(
      `<script type="application/ld+json">${JSON.stringify(record).replace(/</g, "\\u003c")}</script>`,
    );
  }
  html = html.replace(/<meta property="og:image" content="[^"]*">\n/, "");
  if (html.includes('property="og:image"'))
    throw new Error(`prerender: ${file} kept its old share image`);
  if (file === "easy-read.html") html = easyRead.withTopics(html);
  if (file.startsWith("easy-read")) {
    if (html.split("</main>").length !== 2)
      throw new Error(`prerender: ${file} has no single <main>`);
    if (file === "easy-read-privacy.html") html = withConsentCard(html);
    html = easyReadIcons.withLineIcons(html);
    if (!html.includes("er-pic"))
      throw new Error(`prerender: ${file} got no Easy Read pictures`);
    if (!html.includes("</head>"))
      throw new Error(`prerender: ${file} has no <head>`);
    html = html.replace(
      "</head>",
      '<link rel="stylesheet" href="css/easy-read-icons.css">\n</head>',
    );
    html = html.replace("</main>", `${EASY_READ_SITE_NAV}</main>`);
  }
  html = sized(html)
    .replace(
      /<footer class="er-foot"/,
      '<footer class="er-foot" data-nosnippet',
    )
    .replace("</head>", `${extra.join("\n")}\n</head>`);
  await writeFile(path, html);
  sitemap.push({
    loc: url,
    lastmod: lastChanged(
      easyRead.files.includes(file)
        ? "site/easy-read-pages.mjs"
        : `public/${file}`,
    ),
    priority: 0.5,
  });
}

await writeFile(
  resolve(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap
    .map(
      (u) =>
        `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod><priority>${u.priority.toFixed(1)}</priority></url>`,
    )
    .join("\n")}\n</urlset>\n`,
);

// Server rules for the Apache host: HTTPS, one hostname, security headers and caching. The content
// security policy only lets inline scripts through by fingerprint, so those are worked out from the
// pages just written.
const hashes = new Set();
for (const file of (await readdir(dist)).filter((f) => f.endsWith(".html"))) {
  const html = await readFile(resolve(dist, file), "utf8");
  for (const [, attrs, code] of html.matchAll(
    /<script([^>]*)>([\s\S]*?)<\/script>/g,
  ))
    if (code.trim() && !attrs.includes("application/ld+json"))
      hashes.add(
        `'sha256-${createHash("sha256").update(code).digest("base64")}'`,
      );
}
const htaccess = await readFile(resolve(root, "site/htaccess.txt"), "utf8");
need(htaccess, ["__SCRIPT_HASHES__"], "site/htaccess.txt");
await writeFile(
  resolve(dist, ".htaccess"),
  htaccess.replace("__SCRIPT_HASHES__", [...hashes].join(" ")),
);
await rm(templatePath);
await rm(resolve(root, "dist-ssr"), { recursive: true });
console.log(
  `prerendered the home page and ${pages.length} other pages into ${dist}; sitemap lists ${sitemap.length} pages`,
);
