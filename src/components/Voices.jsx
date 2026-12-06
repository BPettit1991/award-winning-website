import { VOICES } from "../content";

const Voices = () => (
  <section className="voices" aria-labelledby="voices-title">
    <h2 id="voices-title">
      In <span className="rainbow">their words.</span>
    </h2>
    <div className="voices-grid">
      {VOICES.map((v) => (
        <figure key={v.who}>
          <blockquote>
            <p>{v.quote}</p>
          </blockquote>
          <figcaption>{v.who}</figcaption>
        </figure>
      ))}
    </div>
  </section>
);

export default Voices;
