import { useEffect, useRef } from "react";
import { useMotion } from "../lib/motion";
import { Cloud } from "./Sky";

// The page's moving background, fixed behind everything: big rainbow arcs drawn as clean lines (the logo's
// rainbow, not a glow), with the logo's stars, a few soft clouds and confetti dots between them.
// Every piece sits at its own depth. As the page scrolls, near pieces slide further than far ones, stars
// turn, clouds drift sideways, and anything that leaves the top comes back in from the bottom, so the
// background stays alive all the way down a long page instead of emptying after the first screens.
const COLOURS = ["#f06c90", "#f0b454", "#fce460", "#c0d8a8", "#a8ccf0", "#cc78b4"];

// x in vw, y in vh, w in vmax. k: vh travelled per screen scrolled. spin: degrees per screen. dx: vw per screen.
const ARCS = [
  { x: -18, y: 8, w: 52, r: -14, k: -18, f: 46 },
  { x: 62, y: -6, w: 44, r: 18, k: -34, f: 58 },
  { x: 8, y: 58, w: 38, r: 9, k: -52, f: 52 },
  { x: 70, y: 64, w: 58, r: -22, k: -26, f: 64 },
  { x: 30, y: 120, w: 46, r: 12, k: -40, f: 50 },
];
const STARS = [
  { x: 6, y: 22, w: 2.6, k: -70, spin: 90, c: 2 },
  { x: 18, y: 74, w: 1.5, k: -44, spin: -140, c: 0 },
  { x: 33, y: 12, w: 1.8, k: -96, spin: 120, c: 4 },
  { x: 47, y: 88, w: 3.2, k: -60, spin: -70, c: 5 },
  { x: 58, y: 36, w: 1.4, k: -82, spin: 160, c: 1 },
  { x: 71, y: 104, w: 2.2, k: -50, spin: -110, c: 3 },
  { x: 84, y: 18, w: 3, k: -76, spin: 80, c: 0 },
  { x: 93, y: 62, w: 1.7, k: -108, spin: -150, c: 2 },
  { x: 40, y: 140, w: 2.4, k: -66, spin: 100, c: 4 },
  { x: 12, y: 128, w: 1.9, k: -88, spin: -90, c: 1 },
];
const DOTS = [
  { x: 24, y: 44, w: 0.9, k: -120, c: 0 },
  { x: 52, y: 6, w: 0.7, k: -134, c: 4 },
  { x: 66, y: 78, w: 1.1, k: -112, c: 2 },
  { x: 88, y: 112, w: 0.8, k: -128, c: 5 },
  { x: 3, y: 96, w: 1, k: -104, c: 3 },
  { x: 78, y: 40, w: 0.6, k: -142, c: 1 },
];
const CLOUDS = [
  { x: -6, y: 34, w: 30, k: -12, dx: 5 },
  { x: 64, y: 96, w: 36, k: -20, dx: -7 },
  { x: 26, y: 150, w: 26, k: -15, dx: 4 },
];

// Pieces travel inside one tall band and wrap around it. Both ends are off screen, so the jump is never seen.
const TOP = -80;
const SPAN = 260;
const wrap = (v) => ((((v - TOP) % SPAN) + SPAN) % SPAN) + TOP;

const Rainbow = () => (
  <svg viewBox="0 0 200 104" focusable="false" fill="none" strokeWidth="5" strokeLinecap="round">
    {COLOURS.map((c, n) => {
      const r = 96 - n * 11;
      return <path key={c} stroke={c} d={`M${100 - r} 100a${r} ${r} 0 0 1 ${r * 2} 0`} />;
    })}
  </svg>
);
const Star = () => (
  <svg viewBox="0 0 100 100" focusable="false">
    <path d="M50 0C54 34 66 46 100 50 66 54 54 66 50 100 46 66 34 54 0 50 34 46 46 34 50 0Z" />
  </svg>
);

const place = (p) => ({ left: `${p.x}vw`, top: `${p.y}vh`, width: `${p.w}vmax` });

const Backdrop = () => {
  const ref = useRef(null);
  const { motionOk } = useMotion();

  useEffect(() => {
    const pieces = [...ref.current.children].map((el) => ({
      el,
      y: Number(el.dataset.y),
      k: Number(el.dataset.k),
      spin: Number(el.dataset.spin || 0),
      dx: Number(el.dataset.dx || 0),
    }));
    if (!motionOk) {
      pieces.forEach((p) => (p.el.style.transform = ""));
      return undefined;
    }
    let frame = 0;
    const set = () => {
      frame = 0;
      const sy = window.scrollY / window.innerHeight;
      for (const p of pieces) {
        const y = wrap(p.y + sy * p.k) - p.y;
        // clouds sway sideways instead of running off the edge
        const x = p.dx ? Math.sin(sy * 0.9) * p.dx : 0;
        p.el.style.transform = `translate3d(${x.toFixed(2)}vw, ${y.toFixed(2)}vh, 0)${p.spin ? ` rotate(${(sy * p.spin).toFixed(1)}deg)` : ""}`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(set);
    };
    set();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [motionOk]);

  return (
    <div className="backdrop" aria-hidden="true" ref={ref}>
      {CLOUDS.map((p) => (
        <div key={`c${p.x}`} className="backdrop-cloud" data-y={p.y} data-k={p.k} data-dx={p.dx} style={place(p)}>
          <Cloud />
        </div>
      ))}
      {ARCS.map((p) => (
        <div key={`a${p.x}`} className="backdrop-arc" data-y={p.y} data-k={p.k} style={{ ...place(p), "--r": `${p.r}deg`, "--f": `${p.f}s` }}>
          <Rainbow />
        </div>
      ))}
      {STARS.map((p) => (
        <div key={`s${p.x}`} className="backdrop-star" data-y={p.y} data-k={p.k} data-spin={p.spin} style={{ ...place(p), color: COLOURS[p.c] }}>
          <Star />
        </div>
      ))}
      {DOTS.map((p) => (
        <div key={`d${p.x}`} className="backdrop-dot" data-y={p.y} data-k={p.k} style={{ ...place(p), background: COLOURS[p.c] }} />
      ))}
    </div>
  );
};

export default Backdrop;
