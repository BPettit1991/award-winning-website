import { COMMUNITY } from "../content";

const Community = () => (
  <section
    id="community"
    className="community"
    aria-labelledby="community-title"
  >
    <div className="community-text">
      <h2 id="community-title">
        {COMMUNITY.title} <span className="rainbow">{COMMUNITY.accent}</span>
      </h2>
      <p>{COMMUNITY.body}</p>
    </div>
    <figure>
      <img
        src="/img/rc/community-stall.jpg"
        srcSet="/img/rc/community-stall-900.jpg 900w, /img/rc/community-stall.jpg 1400w"
        sizes="(max-width: 900px) 100vw, 60vw"
        alt={COMMUNITY.alt}
        width="1400"
        height="1280"
        loading="lazy"
        decoding="async"
      />
      <figcaption>{COMMUNITY.caption}</figcaption>
    </figure>
  </section>
);

export default Community;
