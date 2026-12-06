import { useEffect, useRef } from "react";
import { useMotion } from "../lib/motion";
import { Cloud } from "./Sky";

// The page's moving background, fixed behind everything: big rainbow arcs drawn as clean lines (the logo's
// rainbow, not a glow), with the logo's stars, hearts, little rainbows, soft clouds and confetti dots between them.
// Every piece sits at its own depth. As the page scrolls, near pieces slide further than far ones, stars
// turn, clouds drift sideways, and anything that leaves the top comes back in from the bottom, so the
// background stays alive all the way down a long page instead of emptying after the first screens.
const COLOURS = [
  "#f06c90",
  "#f0b454",
  "#fce460",
  "#c0d8a8",
  "#a8ccf0",
  "#cc78b4",
];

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
// Bigger showpiece stars, hearts from the stall banner, and little three-band rainbows.
const BIG_STARS = [
  { x: 76, y: 30, w: 5.5, k: -38, spin: 60, c: 2 },
  { x: 10, y: 52, w: 4.6, k: -56, spin: -80, c: 5 },
  { x: 54, y: 122, w: 6.2, k: -46, spin: 50, c: 0 },
  { x: 90, y: 150, w: 4.2, k: -62, spin: -100, c: 4 },
];
const HEARTS = [
  { x: 28, y: 30, w: 2.4, k: -84, tilt: 16, c: 0 },
  { x: 62, y: 58, w: 1.8, k: -100, tilt: -22, c: 5 },
  { x: 86, y: 86, w: 2.8, k: -72, tilt: 12, c: 1 },
  { x: 16, y: 108, w: 2, k: -92, tilt: -14, c: 4 },
  { x: 46, y: 160, w: 2.6, k: -78, tilt: 20, c: 0 },
];
const MINIS = [
  { x: 38, y: 50, w: 7, k: -64, spin: 30 },
  { x: 80, y: 4, w: 6, k: -90, spin: -45 },
  { x: 2, y: 150, w: 8, k: -54, spin: 38 },
  { x: 60, y: 98, w: 5.5, k: -106, spin: -28 },
];
const DOTS = [
  { x: 24, y: 44, w: 0.9, k: -120, c: 0 },
  { x: 52, y: 6, w: 0.7, k: -134, c: 4 },
  { x: 66, y: 78, w: 1.1, k: -112, c: 2 },
  { x: 88, y: 112, w: 0.8, k: -128, c: 5 },
  { x: 3, y: 96, w: 1, k: -104, c: 3 },
  { x: 78, y: 40, w: 0.6, k: -142, c: 1 },
  { x: 36, y: 132, w: 1.2, k: -116, c: 5 },
  { x: 14, y: 12, w: 0.8, k: -138, c: 1 },
  { x: 94, y: 30, w: 1, k: -124, c: 0 },
  { x: 58, y: 158, w: 0.7, k: -146, c: 3 },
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
  <svg
    viewBox="0 0 200 104"
    focusable="false"
    fill="none"
    strokeWidth="5"
    strokeLinecap="round"
  >
    {COLOURS.map((c, n) => {
      const r = 96 - n * 11;
      return (
        <path
          key={c}
          stroke={c}
          d={`M${100 - r} 100a${r} ${r} 0 0 1 ${r * 2} 0`}
        />
      );
    })}
  </svg>
);
const Star = () => (
  <svg viewBox="0 0 100 100" focusable="false">
    <path d="M50 0C54 34 66 46 100 50 66 54 54 66 50 100 46 66 34 54 0 50 34 46 46 34 50 0Z" />
  </svg>
);

const Heart = () => (
  <svg viewBox="0 0 100 92" focusable="false">
    <path d="M50 90C20 66 2 48 2 28 2 12 14 2 27 2c9 0 18 5 23 14C55 7 64 2 73 2c13 0 25 10 25 26 0 20-18 38-48 62Z" />
  </svg>
);
const Mini = () => (
  <svg
    viewBox="0 0 100 56"
    focusable="false"
    fill="none"
    strokeWidth="9"
    strokeLinecap="round"
  >
    <path stroke="#f06c90" d="M6 52a44 44 0 0 1 88 0" />
    <path stroke="#fce460" d="M20 52a30 30 0 0 1 60 0" />
    <path stroke="#a8ccf0" d="M34 52a16 16 0 0 1 32 0" />
  </svg>
);

// How strongly each kind of piece answers the mouse: push is how far it is nudged away (px at point
// blank), grow how much it swells as the pointer comes close. Arcs and clouds are big, so they only lean.
const REACT = {
  arc: { push: 26, grow: 0 },
  cloud: { push: 14, grow: 0 },
  star: { push: 120, grow: 0.5 },
  mini: { push: 90, grow: 0.25 },
  heart: { push: 110, grow: 0.45 },
  dot: { push: 150, grow: 0.9 },
};

const place = (p) => ({
  left: `${p.x}vw`,
  top: `${p.y}vh`,
  width: `${p.w}vmax`,
});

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
      tilt: Number(el.dataset.tilt || 0),
      streak: el.dataset.streak === "1",
      x: parseFloat(el.style.left),
      w: parseFloat(el.style.width),
      react: REACT[el.dataset.kind],
      ox: 0,
      oy: 0,
      os: 0,
    }));
    if (!motionOk) {
      pieces.forEach((p) => (p.el.style.transform = ""));
      return undefined;
    }
    // Scroll speed is felt too: while the page is moving, dots stretch into streaks, hearts lean into
    // the movement and stars spin a little further. It eases back to rest when the scrolling stops.
    let frame = 0;
    let last = window.scrollY / window.innerHeight;
    let vel = 0;
    // The mouse is felt as well. Pieces near the pointer are nudged away and swell a little, and the
    // whole field leans against the pointer by depth, so near pieces shift more than far ones.
    const mouse = { x: 0, y: 0, on: false };
    const set = () => {
      frame = 0;
      const W = window.innerWidth;
      const H = window.innerHeight;
      const vmax = Math.max(W, H) / 100;
      const reach = Math.max(W, H) * 0.2;
      let settling = false;
      const sy = window.scrollY / window.innerHeight;
      vel += (sy - last - vel) * 0.25;
      last = sy;
      const v = Math.max(-0.12, Math.min(0.12, vel));
      for (const p of pieces) {
        const y = wrap(p.y + sy * p.k) - p.y;
        // clouds sway sideways instead of running off the edge
        const x = p.dx ? Math.sin(sy * 0.9) * p.dx : 0;
        let tx = 0;
        let ty = 0;
        let ts = 0;
        if (mouse.on) {
          const half = (p.w * vmax) / 2;
          const cx = (p.x / 100) * W + half + (x / 100) * W;
          const cy = ((p.y + y) / 100) * H + half * (p.react.grow ? 1 : 0.5);
          const dx = cx - mouse.x;
          const dy = cy - mouse.y;
          const d = Math.hypot(dx, dy) || 1;
          const near = Math.max(0, 1 - d / reach) ** 2;
          const depth = Math.abs(p.k) / 100;
          tx =
            (dx / d) * near * p.react.push - (mouse.x / W - 0.5) * depth * 34;
          ty =
            (dy / d) * near * p.react.push - (mouse.y / H - 0.5) * depth * 34;
          ts = near * p.react.grow;
        }
        p.ox += (tx - p.ox) * 0.1;
        p.oy += (ty - p.oy) * 0.1;
        p.os += (ts - p.os) * 0.1;
        if (
          Math.abs(tx - p.ox) +
            Math.abs(ty - p.oy) +
            Math.abs(ts - p.os) * 200 >
          0.4
        )
          settling = true;
        let t = `translate3d(calc(${x.toFixed(2)}vw + ${p.ox.toFixed(1)}px), calc(${y.toFixed(2)}vh + ${p.oy.toFixed(1)}px), 0)`;
        if (p.os > 0.004) t += ` scale(${(1 + p.os).toFixed(3)})`;
        if (p.spin)
          t += ` rotate(${(sy * p.spin + v * 260 + p.os * 90).toFixed(1)}deg)`;
        if (p.tilt) t += ` rotate(${(p.tilt + v * 340).toFixed(1)}deg)`;
        if (p.streak) t += ` scaleY(${(1 + Math.abs(v) * 22).toFixed(2)})`;
        p.el.style.transform = t;
      }
      if (Math.abs(vel) > 0.0005 || settling)
        frame = requestAnimationFrame(set);
    };
    const fine = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.on = true;
      if (!frame) frame = requestAnimationFrame(set);
    };
    const onOut = (e) => {
      if (e.relatedTarget) return;
      mouse.on = false;
      if (!frame) frame = requestAnimationFrame(set);
    };
    if (fine) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("mouseout", onOut);
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(set);
    };
    set();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseout", onOut);
      cancelAnimationFrame(frame);
    };
  }, [motionOk]);

  return (
    <div className="backdrop" aria-hidden="true" ref={ref}>
      {CLOUDS.map((p) => (
        <div
          key={`c${p.x}`}
          className="backdrop-cloud"
          data-kind="cloud"
          data-y={p.y}
          data-k={p.k}
          data-dx={p.dx}
          style={place(p)}
        >
          <Cloud />
        </div>
      ))}
      {ARCS.map((p) => (
        <div
          key={`a${p.x}`}
          className="backdrop-arc"
          data-kind="arc"
          data-y={p.y}
          data-k={p.k}
          style={{ ...place(p), "--r": `${p.r}deg`, "--f": `${p.f}s` }}
        >
          <Rainbow />
        </div>
      ))}
      {STARS.map((p) => (
        <div
          key={`s${p.x}`}
          className="backdrop-star"
          data-kind="star"
          data-y={p.y}
          data-k={p.k}
          data-spin={p.spin}
          style={{ ...place(p), color: COLOURS[p.c] }}
        >
          <Star />
        </div>
      ))}
      {BIG_STARS.map((p) => (
        <div
          key={`b${p.x}`}
          className="backdrop-star backdrop-star-big"
          data-kind="star"
          data-y={p.y}
          data-k={p.k}
          data-spin={p.spin}
          style={{ ...place(p), color: COLOURS[p.c] }}
        >
          <Star />
        </div>
      ))}
      {MINIS.map((p) => (
        <div
          key={`m${p.x}`}
          className="backdrop-mini"
          data-kind="mini"
          data-y={p.y}
          data-k={p.k}
          data-spin={p.spin}
          style={place(p)}
        >
          <Mini />
        </div>
      ))}
      {HEARTS.map((p) => (
        <div
          key={`h${p.x}`}
          className="backdrop-heart"
          data-kind="heart"
          data-y={p.y}
          data-k={p.k}
          data-tilt={p.tilt}
          style={{ ...place(p), color: COLOURS[p.c], rotate: `${p.tilt}deg` }}
        >
          <Heart />
        </div>
      ))}
      {DOTS.map((p) => (
        <div
          key={`d${p.x}`}
          className="backdrop-dot"
          data-kind="dot"
          data-y={p.y}
          data-k={p.k}
          data-streak="1"
          style={{ ...place(p), background: COLOURS[p.c] }}
        />
      ))}
    </div>
  );
};

export default Backdrop;
