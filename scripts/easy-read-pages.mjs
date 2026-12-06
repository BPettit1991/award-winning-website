// Builds the Easy Read pages listed in site/easy-read-pages.mjs. An existing Easy Read page is the
// mould: its head, header and footer are kept and only the words between are replaced, so the new
// pages cannot drift from the old ones in look or behaviour. Used by scripts/prerender.mjs.
import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const ICONS = [
  [
    "er-rose",
    '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z"/>',
  ],
  [
    "er-blue",
    '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  ],
  ["er-green", '<polyline points="20 6 9 17 4 12"/>'],
  ["er-gold", '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'],
];
const icon = (i) => {
  const [colour, path] = ICONS[i % ICONS.length];
  return `<span class="er-icon ${colour}" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${path}</svg></span>`;
};
const MOULD = "easy-read-about.html";

export const buildEasyReadPages = async ({ root, dist, site, attr, icons }) => {
  const { EASY_READ_PAGES, EASY_READ_FOR } = await import(
    pathToFileURL(resolve(root, "site/easy-read-pages.mjs"))
  );
  const mould = await readFile(resolve(root, "public", MOULD), "utf8");
  const swap = (html, pattern, value, what) => {
    const count = html.match(new RegExp(pattern.source, "g"))?.length || 0;
    if (!count)
      throw new Error(`prerender: the Easy Read mould has no ${what}`);
    return html.replace(new RegExp(pattern.source, "g"), () => value);
  };
  for (const page of EASY_READ_PAGES) {
    const title = `${page.title} | Rainbow Connections`;
    if (title.length > 70 || page.description.length > 160)
      throw new Error(
        `prerender: ${page.file} title or description is too long`,
      );
    const main = `<main id="main" class="er-main">

  <h1>${page.heading[0]} <span class="er-rainbow">${page.heading[1]}</span></h1>
  <p class="er-lede">${page.lede}</p>
${page.cards
  .map(
    (card, i) => `
  <section class="er-card">
    <h2>${icons.headingIcon(card.title, i) || icon(i)}${card.title}</h2>
    ${card.lines.map((line) => `<p>${line}</p>`).join("\n    ")}${
      card.buttons
        ? `\n    <p class="er-actions">${card.buttons.map(([label, href]) => `<a class="er-btn er-btn-soft" href="${href}">${label}</a>`).join(" ")}</p>`
        : ""
    }
  </section>`,
  )
  .join("\n")}
</main>`;
    let html = mould;
    html = swap(
      html,
      /<title>[^<]*<\/title>/,
      `<title>${title}</title>`,
      "title",
    );
    html = swap(
      html,
      /(<meta property="og:title" content=")[^"]*"/,
      `<meta property="og:title" content="${attr(title)}"`,
      "og:title",
    );
    html = swap(
      html,
      /<meta name="description" content="[^"]*"/,
      `<meta name="description" content="${attr(page.description)}"`,
      "description",
    );
    html = swap(
      html,
      /<meta property="og:description" content="[^"]*"/,
      `<meta property="og:description" content="${attr(page.description)}"`,
      "og:description",
    );
    html = swap(
      html,
      new RegExp(`${site}/${MOULD}`.replace(/[.]/g, "\\.")),
      `${site}/${page.file}`,
      "address",
    );
    html = swap(
      html,
      /<a class="er-standard" href="[^"]*">[^<]*<\/a>/,
      `<a class="er-standard" href="${page.full[1]}">${page.full[0]}</a>`,
      "link to the full page",
    );
    html = swap(html, /<main[\s\S]*<\/main>/, main, "main");
    if (html.includes('href="about.html"') || html.includes("About page"))
      throw new Error(
        `prerender: ${page.file} still carries words from the mould`,
      );
    await writeFile(resolve(dist, page.file), html);
  }
  // The Easy Read home page lists every topic.
  const withTopics = (html) => {
    const last = [...html.matchAll(/<a class="er-topic" [^\n]*<\/a>/g)].at(-1);
    if (!last)
      throw new Error("prerender: the Easy Read home page has no topic list");
    const more = EASY_READ_PAGES.map(
      (p, i) =>
        `<a class="er-topic" href="${p.file}">${icons.headingIcon(p.topic, i) || icon(i)}${p.topic}</a>`,
    ).join("\n      ");
    return html.replace(last[0], `${last[0]}\n      ${more}`);
  };
  return {
    files: EASY_READ_PAGES.map((p) => p.file),
    easyReadFor: EASY_READ_FOR,
    withTopics,
  };
};
