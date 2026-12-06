import { useEffect, useRef, useState } from "react";
import { HERO, HERO_SIGN, LINKS } from "../content";
import RainbowStage from "./RainbowStage";
import Sky, { Cloud } from "./Sky";

const CLOUDS = 6;

// Clouds cover the first screen and part to reveal the neon sign. They play once, then leave the page.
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
        <Cloud key={n} />
      ))}
    </div>
  );
};

// As the first screen scrolls away the sign flies up into the header and takes the logo's place.
// The big sign is moved by transform toward the header slot; once it lands, the small copy that
// lives in the header takes over, so nothing has to chase the scroll position after that.
const dock = (hero) => {
  const root = document.documentElement;
  const stage = hero.querySelector(".stage");
  const slot = document.querySelector(".brand-sign");
  if (!HERO_SIGN || !stage || !slot) return;
  const from = stage.getBoundingClientRect();
  const to = slot.getBoundingClientRect();
  // land before the sign's own place has scrolled out of view, so it never leaves the screen on the way
  const span = Math.max(
    120,
    from.top + window.scrollY + from.height * 0.35 - to.bottom,
  );
  const t = Math.min(Math.max(window.scrollY / span, 0), 1);
  const moving = root.dataset.motion === "on";
  const e = moving ? t * t * (3 - 2 * t) : t < 1 ? 0 : 1;
  stage.style.setProperty(
    "--tx",
    `${((to.left + to.width / 2 - (from.left + from.width / 2)) * e).toFixed(1)}px`,
  );
  stage.style.setProperty(
    "--ty",
    `${((to.top + to.height / 2 - (from.top + from.height / 2)) * e).toFixed(1)}px`,
  );
  stage.style.setProperty(
    "--s",
    (1 + (to.width / from.width - 1) * e).toFixed(4),
  );
  root.style.setProperty("--dock", e.toFixed(3));
  root.dataset.docked = t >= 1 ? "true" : "false";
};

const Hero = () => {
  const section = useRef(null);
  const progress = useRef(0);

  // How far the visitor has scrolled through the hero, 0 to 1. The 3D stage reads this every frame.
  useEffect(() => {
    const onScroll = () => {
      const el = section.current;
      const span = el.offsetHeight - window.innerHeight;
      progress.current =
        span > 0
          ? Math.min(Math.max(-el.getBoundingClientRect().top / span, 0), 1)
          : 0;
      el.style.setProperty(
        "--p",
        Math.min(Math.max(window.scrollY / el.offsetHeight, 0), 1).toFixed(4),
      );
      dock(el);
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
    <section
      ref={section}
      className={HERO_SIGN ? "hero hero-film" : "hero"}
      aria-labelledby="hero-title"
    >
      {HERO_SIGN && <Sky />}
      <div className="hero-pin">
        <div className="hero-rail">
          <h1 id="hero-title">
            {HERO.title.replace(HERO.accent, "")}
            <span className="rainbow">{HERO.accent}</span>
          </h1>
          <p className="lede">{HERO.lede}</p>
          <div className="actions">
            <a
              className={HERO_SIGN ? "btn btn-light" : "btn btn-primary"}
              href={LINKS.getSupport}
            >
              Start a conversation
            </a>
            <a className={HERO_SIGN ? "btn btn-ghost" : "btn"} href="#supports">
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
      {HERO_SIGN && <Clouds />}
    </section>
  );
};

export default Hero;
