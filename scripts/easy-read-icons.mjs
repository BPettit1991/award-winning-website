// Gives each Easy Read line the picture that matches it (rules in site/easy-read-icons.mjs, drawings
// from lucide-static). Used by scripts/prerender.mjs on every Easy Read page, old and new.
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const TINTS = ["er-rose", "er-blue", "er-green", "er-gold"];

export const loadEasyReadIcons = async (root) => {
  const { EASY_READ_ICONS } = await import(
    pathToFileURL(resolve(root, "site/easy-read-icons.mjs"))
  );
  const drawings = new Map();
  for (const name of new Set(EASY_READ_ICONS.map(([, n]) => n))) {
    const file = resolve(
      root,
      "node_modules/lucide-static/icons",
      `${name}.svg`,
    );
    const svg = await readFile(file, "utf8").catch(() => {
      throw new Error(`prerender: there is no Easy Read icon called "${name}"`);
    });
    drawings.set(
      name,
      svg
        .match(/<svg[^>]*>([\s\S]*)<\/svg>/)[1]
        .replace(/\s*\n\s*/g, "")
        .replace(/ \/>/g, "/>"),
    );
  }
  const plain = (html) => html.replace(/<[^>]+>/g, "").trim();
  const nameFor = (text) =>
    EASY_READ_ICONS.find(([test]) => test.test(text))?.[1];
  const svg = (name, size) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${drawings.get(name)}</svg>`;
  // The big icon beside a heading or topic: undefined when nothing matches, so the caller keeps its own.
  const headingIcon = (text, i) => {
    const name = nameFor(plain(text));
    return (
      name &&
      `<span class="er-icon ${TINTS[i % TINTS.length]}" aria-hidden="true">${svg(name, 26)}</span>`
    );
  };
  // Every plain line in every card gets its picture.
  const withLineIcons = (html) => {
    let n = 0;
    return html.replace(
      /<section class="er-card">[\s\S]*?<\/section>/g,
      (card) =>
        card.replace(/<p>([\s\S]*?)<\/p>/g, (_, line) => {
          const name = nameFor(plain(line)) || nameFor(line);
          if (!name)
            return `<p class="er-line er-more"><span>${line}</span></p>`;
          return `<p class="er-line"><span class="er-pic ${TINTS[n++ % TINTS.length]}" aria-hidden="true">${svg(name, 22)}</span><span>${line}</span></p>`;
        }),
    );
  };
  return { headingIcon, withLineIcons, nameFor };
};
