import { COMMUNITY } from "../content";

const Community = () => (
  <section id="community" className="community" aria-labelledby="community-title">
    <div className="community-text">
      <h2 id="community-title">{COMMUNITY.title}</h2>
      <p>{COMMUNITY.body}</p>
    </div>
    <figure>
      <img
        src="/img/rc/community-stall.jpg"
        srcSet="/img/rc/community-stall-900.jpg 900w, /img/rc/community-stall.jpg 1800w"
        sizes="(max-width: 900px) 100vw, 60vw"
        alt={COMMUNITY.alt}
        width="1800"
        height="1200"
        loading="lazy"
        decoding="async"
      />
      <figcaption>{COMMUNITY.caption}</figcaption>
    </figure>
  </section>
);

export default Community;
