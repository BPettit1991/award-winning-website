import { FAQ, LINKS } from "../content";

const Faq = () => (
  <section id="questions" className="faq" aria-labelledby="faq-title">
    <div className="faq-head">
      <h2 id="faq-title">
        <span className="rainbow">Straight answers,</span> no jargon.
      </h2>
      <p>
        Anything else, <a href={LINKS.contact}>just ask</a>. A real person
        answers.
      </p>
    </div>
    <div className="faq-list">
      {FAQ.map(({ q, a }, i) => (
        <details key={q} open={i === 0}>
          <summary>
            <h3>{q}</h3>
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  </section>
);

export default Faq;
