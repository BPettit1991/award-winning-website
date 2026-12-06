export const Cloud = () => (
  <svg viewBox="0 0 200 110" focusable="false">
    <circle cx="48" cy="70" r="34" />
    <circle cx="88" cy="50" r="44" />
    <circle cx="134" cy="58" r="38" />
    <circle cx="166" cy="76" r="26" />
    <rect x="22" y="68" width="166" height="38" rx="19" />
  </svg>
);

// Night clouds that stay behind the sign and the words. Each one sits at its own depth:
// as the page scrolls, near clouds slide further than far ones (Hero sets --p, 0 to 1).
const SKY = [
  { l: "-9%", t: "6%", w: "34vmax", dx: -22, dy: -30, o: 0.3, f: 41 },
  { l: "72%", t: "2%", w: "40vmax", dx: 26, dy: -44, o: 0.25, f: 53 },
  { l: "-16%", t: "44%", w: "46vmax", dx: -34, dy: -64, o: 0.34, f: 47 },
  { l: "66%", t: "50%", w: "38vmax", dx: 30, dy: -54, o: 0.31, f: 37 },
  { l: "24%", t: "78%", w: "52vmax", dx: -10, dy: -90, o: 0.26, f: 59 },
];

const Sky = () => (
  <div className="sky" aria-hidden="true">
    {SKY.map((c) => (
      <div
        key={c.l}
        className="sky-cloud"
        style={{
          left: c.l,
          top: c.t,
          width: c.w,
          "--dx": c.dx,
          "--dy": c.dy,
          "--o": c.o,
          "--f": `${c.f}s`,
        }}
      >
        <Cloud />
      </div>
    ))}
  </div>
);

export default Sky;
