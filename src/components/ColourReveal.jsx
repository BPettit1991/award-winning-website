import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotion } from "../lib/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SRC = "/img/rc/team-full.jpg";
const ALT = "The Rainbow Connections team together in front of a wall of rainbow balloons";

const ColourReveal = () => {
  const root = useRef(null);
  const frame = useRef(null);
  const { motionOk } = useMotion();

  // The photo starts in greyscale. Scrolling grows a circle of full colour
  // from wherever the pointer is (or the middle, on touch).
  useGSAP(
    () => {
      if (!motionOk) return;
      gsap.fromTo(
        frame.current,
        { "--r": "0%" },
        {
          "--r": "125%",
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.3 },
        }
      );
      gsap.fromTo(
        frame.current,
        { scale: 0.86 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 80%", end: "top top", scrub: 0.3 },
        }
      );
    },
    { scope: root, dependencies: [motionOk], revertOnUpdate: true }
  );

  const onMove = (e) => {
    if (!motionOk) return;
    const b = frame.current.getBoundingClientRect();
    frame.current.style.setProperty("--x", `${((e.clientX - b.left) / b.width) * 100}%`);
    frame.current.style.setProperty("--y", `${((e.clientY - b.top) / b.height) * 100}%`);
  };

  return (
    <section ref={root} className="reveal" aria-labelledby="reveal-title">
      <div className="reveal-pin">
        <h2 id="reveal-title">This is <span className="rainbow">us.</span></h2>
        <figure ref={frame} className="reveal-frame" onPointerMove={onMove}>
          <img className="reveal-grey" src={SRC} alt={ALT} width="976" height="651" loading="lazy" decoding="async" />
          <img className="reveal-colour" src={SRC} alt="" aria-hidden="true" width="976" height="651" loading="lazy" decoding="async" />
        </figure>
        <p className="reveal-cap">Keep scrolling, or move across us, to see us in colour.</p>
      </div>
    </section>
  );
};

export default ColourReveal;
