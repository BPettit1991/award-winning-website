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
      ["Participant rights", "participant-rights.html"],
      ["Safeguarding commitment", "safeguarding.html"],
      ["Child safe commitment", "child-safety.html"],
      ["Conflict of interest", "conflict-of-interest.html"],
      ["Privacy policy", LINKS.privacy],
      ["Complaints procedure", LINKS.complaints],
      ["Anonymous feedback", LINKS.anonFeedback, true],
      ["Accessibility statement", LINKS.accessibility],
      ["Easy Read", LINKS.easyRead],
    ],
  ],
  [
    "Get in touch",
    [
      [`Office ${SITE.phone}`, SITE.phoneHref],
      ...SITE.mobiles.map((m) => [`${m.name} ${m.label}`, m.href]),
      [SITE.email, `mailto:${SITE.email}`],
      ["Facebook", SITE.facebook],
      ["Instagram", SITE.instagram],
    ],
  ],
];

const FLAGS = [
  ["flag-aboriginal.svg", "Aboriginal flag", 900],
  ["flag-tsi.svg", "Torres Strait Islander flag", 900],
  ["flag-progress-pride.svg", "Progress Pride flag", 1080],
];

const Footer = ({ cookies = false }) => (
  <footer className="site-footer" data-nosnippet="">
    <section className="country" aria-labelledby="country-title">
      <div className="country-text">
        <h2 id="country-title">Acknowledgement of Country</h2>
        {ACKNOWLEDGEMENT.map((para) => (
          <p key={para}>{para}</p>
        ))}
        <ul className="flags">
          {FLAGS.map(([file, alt, w]) => (
            <li key={file}>
              <img
                src={`/img/rc/${file}`}
                alt={alt}
                width={w}
                height="600"
                loading="lazy"
                decoding="async"
              />
            </li>
          ))}
        </ul>
      </div>
      <figure className="country-photo">
        <img
          src="/img/rc/smoking-ceremony.jpg"
          alt="A smoking ceremony at a community festival: eucalyptus leaves smoulder on the ground as a Rainbow Connections team member and community members stand in the smoke"
          width="1400"
          height="934"
          loading="lazy"
          decoding="async"
        />
        <figcaption>
          Smoking ceremony at a community day we were proud to be part of.
        </figcaption>
      </figure>
    </section>
    <div className="footer-cols">
      {COLS.map(([title, links]) => (
        <nav key={title} aria-label={title}>
          <h2>{title}</h2>
          <ul>
            {links.map(([label, href, newTab]) => (
              <li key={href}>
                {newTab ? (
                  <a href={href} target="_blank" rel="noopener">
                    {label}{" "}
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : (
                  <a href={href}>{label}</a>
                )}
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
      © 2026-2027 {SITE.name}. ABN {SITE.abn}. NDIS Provider No.{" "}
      {SITE.ndisProvider}. {SITE.region}.
      {/* js/main.js (from the live site) opens the cookie choices from this button */}
      {cookies && (
        <>
          {" "}
          <button
            type="button"
            id="open-cookie-settings"
            className="legal-button"
          >
            Cookie settings
          </button>
        </>
      )}
    </p>
  </footer>
);

export default Footer;
