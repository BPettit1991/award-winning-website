import { useEffect, useRef } from "react";

// The page's moving background: a few big rainbow arcs, drawn as clean lines (the logo's rainbow, not a glow).
// Each drifts slowly on its own, and slides at its own speed as the page scrolls.
const COLOURS = ["#f06c90", "#f0b454", "#fce460", "#c0d8a8", "#a8ccf0", "#cc78b4"];
const ARCS = [
  { l: "-14vmax", t: "8vh", w: "52vmax", r: -14, k: -18, f: 46 },
  { l: "62vw", t: "-6vh", w: "44vmax", r: 18, k: -34, f: 58 },
  { l: "8vw", t: "58vh", w: "38vmax", r: 9, k: -52, f: 52 },
  { l: "70vw", t: "64vh", w: "58vmax", r: -22, k: -26, f: 64 },
];

const Rainbow = () => (
  <svg viewBox="0 0 200 104" focusable="false" fill="none" strokeWidth="5" strokeLinecap="round">
    {COLOURS.map((c, n) => {
      const r = 96 - n * 11;
      return <path key={c} stroke={c} d={`M${100 - r} 100a${r} ${r} 0 0 1 ${r * 2} 0`} />;
    })}
  </svg>
);

const Backdrop = () => {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    let frame = 0;
    const set = () => {
      frame = 0;
      el.style.setProperty("--sy", (window.scrollY / window.innerHeight).toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(set);
    };
    set();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div className="backdrop" aria-hidden="true" ref={ref}>
      {ARCS.map((a) => (
        <div key={a.l} className="backdrop-arc" style={{ left: a.l, top: a.t, width: a.w, "--r": `${a.r}deg`, "--k": a.k, "--f": `${a.f}s` }}>
          <Rainbow />
        </div>
      ))}
    </div>
  );
};

export default Backdrop;
