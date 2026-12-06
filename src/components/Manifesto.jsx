import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MANIFESTO } from "../content";
import { useMotion } from "../lib/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Light tones only: the section sits on the brand pink, where pink and mauve words would vanish.
const TINTS = ["#fce460", "#ffffff", "#d9f0c4", "#cfe4fb", "#ffd591"];

const Manifesto = () => {
  const root = useRef(null);
  const { motionOk } = useMotion();
  const last = MANIFESTO.length - 1;

  // Words light up one by one as the paragraph crosses the viewport.
  useGSAP(
    () => {
      if (!motionOk) return;
      gsap.fromTo(
        ".word",
        { opacity: 0.16 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: root.current, start: "top 62%", end: "bottom 94%", scrub: 0.4 },
        }
      );
    },
    { scope: root, dependencies: [motionOk], revertOnUpdate: true }
  );

  return (
    <section ref={root} className="manifesto" aria-labelledby="manifesto-title">
      <h2 id="manifesto-title" className="kicker">
        Why we exist
      </h2>
      <p className="manifesto-text">
        {MANIFESTO.map((sentence, s) => (
          <span key={sentence} className="sentence">
            {sentence.split(" ").map((w, i) => (
              <span key={i} className="word" style={s === last ? { color: TINTS[i % TINTS.length] } : undefined}>
                {w}{" "}
              </span>
            ))}
          </span>
        ))}
      </p>
    </section>
  );
};

export default Manifesto;
