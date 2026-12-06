import { HERO_SIGN } from "../content";

// The logo as a neon sign. Unlit glass sits underneath; each part lights on its own clock (see index.css).
// The hero shows it large; the header keeps a small copy that takes over once the big one has flown up.
const at = ([x, y, w]) => ({ left: `${x}%`, top: `${y}%`, width: `${w}%` });

const NeonSign = ({ decorative = false }) => (
  <div
    className="neon"
    role={decorative ? undefined : "img"}
    aria-label={decorative ? undefined : HERO_SIGN.label}
    aria-hidden={decorative ? "true" : undefined}
  >
    <img className="neon-off" src={`${HERO_SIGN.dir}off.webp`} alt="" width={HERO_SIGN.width} height={HERO_SIGN.height} />
    {HERO_SIGN.parts.map((p) => (
      <span
        key={p.id}
        className={p.blip ? "neon-part neon-blip" : "neon-part"}
        style={{ "--d": `${p.at}s`, "--f": `${p.flutter}s`, "--g": `${p.breathe}s` }}
      >
        <img className="neon-glow" src={`${HERO_SIGN.dir}${p.id}-glow.webp`} alt="" style={at(p.glow)} />
        <img className="neon-tube" src={`${HERO_SIGN.dir}${p.id}.webp`} alt="" style={at(p.tube)} />
      </span>
    ))}
    <span className="neon-sheen" style={{ "--mask": `url(${HERO_SIGN.dir}off.webp)` }}>
      <i />
    </span>
  </div>
);

export default NeonSign;
