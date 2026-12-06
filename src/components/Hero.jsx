import { useEffect, useRef, useState } from "react";
import { HERO, HERO_VIDEO, LINKS } from "../content";
import RainbowStage from "./RainbowStage";

const CLOUDS = 6;

// Clouds cover the first screen and part to reveal the logo film. They play once, then leave the page.
const Clouds = () => {
  const [gone, setGone] = useState(false);
  const ended = useRef(0);
  if (gone) return null;
  return (
    <div
      className="clouds"
      aria-hidden="true"
      onAnimationEnd={(e) => {
        if (e.target.tagName.toLowerCase() !== "svg") return;
        ended.current += 1;
        if (ended.current >= CLOUDS) setGone(true);
      }}
    >
      {Array.from({ length: CLOUDS }, (_, n) => (
        <svg key={n} viewBox="0 0 200 110" focusable="false">
          <circle cx="48" cy="70" r="34" />
          <circle cx="88" cy="50" r="44" />
          <circle cx="134" cy="58" r="38" />
          <circle cx="166" cy="76" r="26" />
          <rect x="22" y="68" width="166" height="38" rx="19" />
        </svg>
      ))}
    </div>
  );
};

const Hero = () => {
  const section = useRef(null);
  const progress = useRef(0);

  // How far the visitor has scrolled through the hero, 0 to 1. The 3D stage reads this every frame.
  useEffect(() => {
    const onScroll = () => {
      const el = section.current;
      const span = el.offsetHeight - window.innerHeight;
      progress.current = span > 0 ? Math.min(Math.max(-el.getBoundingClientRect().top / span, 0), 1) : 0;
      // The logo film eases back as the first screen scrolls away.
      const away = Math.min(Math.max(window.scrollY / window.innerHeight, 0), 1);
      el.style.setProperty("--p", away.toFixed(3));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section ref={section} className={HERO_VIDEO ? "hero hero-film" : "hero"} aria-labelledby="hero-title">
      <div className="hero-pin">
        <div className="hero-rail">
          <h1 id="hero-title">
            {HERO.title.replace(HERO.accent, "")}
            <span className="rainbow">{HERO.accent}</span>
          </h1>
          <p className="lede">{HERO.lede}</p>
          <div className="actions">
            <a className={HERO_VIDEO ? "btn btn-light" : "btn btn-primary"} href={LINKS.getSupport}>
              Start a conversation
            </a>
            <a className={HERO_VIDEO ? "btn btn-ghost" : "btn"} href="#supports">
              Explore our supports
            </a>
          </div>
          <dl className="facts">
            {HERO.facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <RainbowStage progressRef={progress} />
      </div>
      {HERO_VIDEO && <Clouds />}
    </section>
  );
};

export default Hero;
