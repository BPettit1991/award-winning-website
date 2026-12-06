import { useEffect, useRef } from "react";
import { HERO_SIGN } from "../content";
import { useMotion } from "../lib/motion";
import SIZES from "../../site/image-sizes.json";

// The logo as a neon sign. Unlit glass sits underneath; each part lights on its own clock (see index.css).
// The hero shows it large; the header keeps a small copy that takes over once the big one has flown up.
// Intrinsic size of one sign piece, so the browser knows its shape before the file arrives.
const size = (file) => {
  const [width, height] = SIZES[`img/rc/neon/${file}`];
  return { width, height };
};
// The hero sign is at most 585px wide. The widths in srcSet describe the whole sign, not the one piece,
// so every piece switches file together; the phone figure is set low so phones take the 1000px set.
const HERO_SIZES = "(max-width: 700px) 60vw, 585px";
const at = ([x, y, w]) => ({ left: `${x}%`, top: `${y}%`, width: `${w}%` });

// A loose tube: one piece at a time stutters, working round every piece in a shuffled order, with an
// uneven wait between them. One piece and two dips at a time, then at least 1.3 seconds of rest,
// so it stays well under three flashes a second.
const STUTTER = [
  { opacity: 1 },
  { opacity: 0.15, offset: 0.18 },
  { opacity: 0.85, offset: 0.4 },
  { opacity: 0.3, offset: 0.62 },
  { opacity: 1 },
];
const shuffled = (n) => {
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
};

// `small` is the header copy: same drawing from files a third of the size.
const NeonSign = ({ decorative = false, small = false }) => {
  const dir = small ? `${HERO_SIGN.dir}sm/` : HERO_SIGN.dir;
  const root = useRef(null);
  const { motionOk } = useMotion();

  useEffect(() => {
    if (!motionOk) return undefined;
    const parts = root.current.querySelectorAll(".neon-part");
    let queue = [];
    let timer = 0;
    const next = () => {
      if (!queue.length) queue = shuffled(parts.length);
      const part = parts[queue.pop()];
      if (!document.hidden && part.animate)
        part.animate(STUTTER, { duration: 520, easing: "steps(8, end)" });
      timer = setTimeout(next, 1300 + Math.random() * 3200);
    };
    // wait until the sign has finished striking
    timer = setTimeout(next, 8500);
    return () => clearTimeout(timer);
  }, [motionOk]);

  return (
    <div
      ref={root}
      className="neon"
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : HERO_SIGN.label}
      aria-hidden={decorative ? "true" : undefined}
    >
      <img
        className="neon-off"
        src={`${dir}off.webp`}
        fetchPriority={small ? undefined : "high"}
        alt=""
        width={HERO_SIGN.width}
        height={HERO_SIGN.height}
      />
      {HERO_SIGN.parts.map((p) => (
        <span
          key={p.id}
          className={p.blip ? "neon-part neon-blip" : "neon-part"}
          style={{
            "--d": `${p.at}s`,
            "--f": `${p.flutter}s`,
            "--g": `${p.breathe}s`,
          }}
        >
          <img
            className="neon-glow"
            src={`${HERO_SIGN.dir}${p.id}-glow.webp`}
            alt=""
            {...size(`${p.id}-glow.webp`)}
            style={at(p.glow)}
          />
          <img
            className="neon-tube"
            src={`${dir}${p.id}.webp`}
            srcSet={
              small
                ? undefined
                : `${HERO_SIGN.dir}md/${p.id}.webp 1000w, ${HERO_SIGN.dir}${p.id}.webp 1800w`
            }
            sizes={small ? undefined : HERO_SIZES}
            alt=""
            {...size(`${p.id}.webp`)}
            style={at(p.tube)}
          />
        </span>
      ))}
      <span className="neon-sheen" style={{ "--mask": `url(${dir}off.webp)` }}>
        <i />
      </span>
    </div>
  );
};

export default NeonSign;
