import { useEffect, useRef } from "react";
import { HERO, HERO_VIDEO, LINKS } from "../content";
import RainbowStage from "./RainbowStage";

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
            <a className="btn btn-primary" href={LINKS.getSupport}>
              Start a conversation
            </a>
            <a className="btn" href="#supports">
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
    </section>
  );
};

export default Hero;
