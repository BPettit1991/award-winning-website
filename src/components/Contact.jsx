import { LINKS, SITE } from "../content";

const Contact = () => (
  <section id="contact" className="contact" aria-labelledby="contact-title">
    <div className="contact-main">
      <h2 id="contact-title">
        Come as you are. <span className="rainbow">Stay in colour.</span>
      </h2>
      <p>
        New to the NDIS, switching providers, or referring someone in? It starts
        with one friendly conversation. No pressure, no jargon.
      </p>
      <div className="actions">
        <a className="btn btn-light" href={LINKS.getSupport}>
          Get support
        </a>
        <a
          className="btn btn-ghost"
          href={LINKS.intakeForm}
          target="_blank"
          rel="noopener"
        >
          Open the intake form (new tab)
        </a>
      </div>
    </div>
    <dl className="contact-ways">
      <div>
        <dt>Office</dt>
        <dd>
          <a href={SITE.phoneHref}>{SITE.phone}</a>
        </dd>
      </div>
      {SITE.mobiles.map((m) => (
        <div key={m.href}>
          <dt>{m.name}, mobile</dt>
          <dd>
            <a href={m.href}>{m.label}</a>
          </dd>
        </div>
      ))}
      <div>
        <dt>Email</dt>
        <dd>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </dd>
      </div>
      <div>
        <dt>Hours</dt>
        <dd>{SITE.hours}. Closed weekends and public holidays.</dd>
      </div>
      <div>
        <dt>Reply time</dt>
        <dd>Within two business days. If it&apos;s urgent, please call.</dd>
      </div>
    </dl>
  </section>
);

export default Contact;
