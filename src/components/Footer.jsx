import { ACKNOWLEDGEMENT, LINKS, SITE } from "../content";

const COLS = [
  [
    "Explore",
    [
      ["About us", LINKS.about],
      ["Meet the team", LINKS.team],
      ["Our services", LINKS.services],
      ["Affirming care", LINKS.affirmingCare],
      ["Pricing", LINKS.pricing],
      ["Careers", LINKS.careers],
    ],
  ],
  [
    "Policies",
    [
      ["Privacy policy", LINKS.privacy],
      ["Complaints procedure", LINKS.complaints],
      ["Accessibility statement", LINKS.accessibility],
      ["Easy Read", LINKS.easyRead],
    ],
  ],
  [
    "Get in touch",
    [
      [SITE.phone, SITE.phoneHref],
      ...SITE.mobiles.map((m) => [`${m.name} ${m.label}`, m.href]),
      [SITE.email, `mailto:${SITE.email}`],
      ["Facebook", SITE.facebook],
      ["Instagram", SITE.instagram],
    ],
  ],
];

const FLAGS = [
  ["flag-aboriginal.png", "Aboriginal flag", 556],
  ["flag-tsi.png", "Torres Strait Islander flag", 610],
  ["flag-progress-pride.png", "Progress Pride flag", 616],
];

const Footer = () => (
  <footer className="site-footer">
    <section className="country" aria-labelledby="country-title">
      <h2 id="country-title">Acknowledgement of Country</h2>
      <p>{ACKNOWLEDGEMENT}</p>
      <ul className="flags">
        {FLAGS.map(([file, alt, w]) => (
          <li key={file}>
            <img src={`/img/rc/${file}`} alt={alt} width={w} height="337" loading="lazy" decoding="async" />
          </li>
        ))}
      </ul>
    </section>
    <div className="footer-cols">
      {COLS.map(([title, links]) => (
        <nav key={title} aria-label={title}>
          <h2>{title}</h2>
          <ul>
            {links.map(([label, href]) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
      ))}
      <div className="badges">
        <img
          src="/img/rc/ndis-certified.png"
          alt="NDIS Certified by Global Compliance Certification"
          width="1729"
          height="724"
          loading="lazy"
          decoding="async"
        />
        <img
          src="/img/rc/acon-welcome-here.png"
          alt="ACON Welcome Here, an LGBTIQA+ safe place"
          width="150"
          height="238"
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
    <p className="wordmark" aria-hidden="true">
      Rainbow Connections
    </p>
    <p className="legal">
      © 2026-2027 {SITE.name}. ABN {SITE.abn}. NDIS Provider No. {SITE.ndisProvider}. {SITE.region}.
    </p>
  </footer>
);

export default Footer;
