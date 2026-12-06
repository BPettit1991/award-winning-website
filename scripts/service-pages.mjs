// Builds the service pages listed in site/service-pages.mjs. Each is the matching block from the
// services page, set in the regions we work in, with its own title, description and structured data.
// Used by scripts/prerender.mjs.
import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const text = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const AREA = [
  { "@type": "AdministrativeArea", name: "Central Coast, New South Wales" },
  { "@type": "City", name: "Newcastle, New South Wales" },
];
const SPLIT = '</div>\n        <div class="svc-includes">';

export const buildServicePages = async ({ root, site, attr }) => {
  const { SERVICE_PAGES, SUBURBS } = await import(pathToFileURL(resolve(root, "site/service-pages.mjs")));
  const source = JSON.parse(await readFile(resolve(root, "site/pages/services.json"), "utf8"));
  const block = (id) => {
    const found = source.main.match(new RegExp(`<article id="${id}"[\\s\\S]*?</article>`));
    if (!found) throw new Error(`prerender: the services page has no "${id}" block`);
    return found[0];
  };
  const list = (names) => `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
  const suburbs = `On the Central Coast that includes ${list(SUBURBS["Central Coast"])}. In the Newcastle area it includes ${list(SUBURBS.Newcastle)}. Not on the list? Ask us, we may still be able to help.`;
  const area = [...AREA, ...Object.values(SUBURBS).flat().filter((n) => n !== "Newcastle").map((name) => ({ "@type": "Place", name: `${name}, New South Wales` }))];
  const json = (o) => JSON.stringify({ "@context": "https://schema.org", ...o }).replace(/</g, "\\u003c");

  const page = (svc) => {
    const url = `${site}/${svc.slug}.html`;
    const lower = svc.name.toLowerCase();
    const faqs = [
      ...svc.faqs,
      [
        `How is ${lower} funded by the NDIS?`,
        `${svc.funding} Send us a copy of your plan and we will talk you through what it means for the support you can access with us.`,
      ],
      [
        "How do I get started?",
        "Send a short enquiry through our get support page or call 02 4313 1690. A member of our team will be in touch within two business days.",
      ],
    ];
    const others = SERVICE_PAGES.filter((o) => o !== svc)
      .map((o) => `<li><a href="${o.slug}.html">${text(o.name)}</a></li>`)
      .join("\n        ");
    const main = `
  <section class="page-hero" aria-labelledby="ph">
    <div class="page-hero-inner wide">
      <div class="spectrum-bar" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div>
      <p class="page-eyebrow"><a href="services.html">Our services</a></p>
      <h1 id="ph">${text(svc.heading)} <span class="grad-text">Central Coast and in Newcastle.</span></h1>
      <p class="page-lede" style="max-width:62ch">${text(svc.lede)}</p>
    </div>
  </section>

  <section class="section" aria-label="${attr(svc.name)}">
    <div data-view class="section-inner" style="display:flex;flex-direction:column;gap:clamp(20px,3vw,28px)">
      ${block(svc.id).replace(` id="${svc.id}"`, "")}
    </div>
  </section>

  <section class="section" aria-labelledby="where-h">
    <div class="section-inner" style="max-width:820px">
      <h2 id="where-h" class="faq-title">Where we work.</h2>
      <p class="faq-intro">${text(svc.where)}</p>
      <p class="faq-intro">${text(suburbs)}</p>
      <h2 class="faq-title">How it is funded.</h2>
      <p class="faq-intro">${text(svc.funding)} Not sure what is in your plan? Read our <a href="ndis-support-categories.html">guide to NDIS support categories</a>, or see <a href="pricing.html">what it costs</a>.</p>
    </div>
  </section>

  <section class="section" aria-labelledby="faq-h">
    <div class="section-inner" style="max-width:820px">
      <h2 id="faq-h" class="faq-title">Questions about ${text(lower)}.</h2>
      <div class="faq-list">
        ${faqs.map(([q, a]) => `<details class="faq-item">\n          <summary>${text(q)}</summary>\n          <p class="faq-a">${text(a)}</p>\n        </details>`).join("\n        ")}
      </div>
      <h2 class="faq-title" style="margin-top:clamp(36px,6vw,56px)">Other support we offer.</h2>
      <ul class="svc-others">
        ${others}
      </ul>
    </div>
  </section>

  <section class="section" style="padding-top:0" aria-labelledby="cta-h">
    <div class="section-inner cta-panel">
      <h2 id="cta-h">Ready to talk it through?</h2>
      <p>Tell us what you are working towards. There is no pressure and no jargon.</p>
      <a class="btn-gold" href="get-support.html">Get support</a>
    </div>
  </section>
`;
    const crumbs = [
      ["Home", `${site}/`],
      ["Our services", `${site}/services.html`],
      [svc.name, url],
    ];
    return {
      slug: svc.slug,
      title: svc.title,
      description: svc.description,
      robots: "",
      bodyClass: source.bodyClass,
      easyRead: source.easyRead,
      scripts: [],
      main,
      priority: 0.8,
      source: "site/service-pages.mjs",
      jsonLd: [
        json({ "@type": "Service", "@id": `${url}#service`, name: `NDIS ${lower}`, serviceType: svc.name, description: svc.description, url, areaServed: area, provider: { "@id": `${site}/#organization` } }),
        json({ "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) }),
        json({ "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }),
      ],
    };
  };

  // The services page links each block to its own page.
  const withServiceLinks = (main) =>
    SERVICE_PAGES.reduce((html, svc) => {
      const b = block(svc.id);
      if (b.split(SPLIT).length !== 2) throw new Error(`prerender: could not link the ${svc.id} block`);
      const link = `<p class="svc-detail"><a href="${svc.slug}.html">${text(svc.name)} on the Central Coast and in Newcastle</a></p>\n        ${SPLIT}`;
      return html.replace(b, b.replace(SPLIT, link));
    }, main);

  return { pages: SERVICE_PAGES.map(page), withServiceLinks };
};
