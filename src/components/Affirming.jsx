import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AFFIRMING, LINKS } from "../content";
import { useMotion } from "../lib/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Affirming = () => {
  const root = useRef(null);
  const { motionOk } = useMotion();

  // The three arches travel at slightly different speeds, so the row settles into line as it arrives.
  useGSAP(
    () => {
      if (!motionOk) return;
      gsap.utils.toArray(".arch").forEach((arch, i) => {
        gsap.fromTo(
          arch,
          { y: 60 + i * 70 },
          {
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: ".arches",
              start: "top 95%",
              end: "top 30%",
              scrub: 0.5,
            },
          },
        );
      });
    },
    { scope: root, dependencies: [motionOk], revertOnUpdate: true },
  );

  const [gender, neuro] = AFFIRMING.pillars;
  const Pillar = ({ p, tone }) => (
    <article className={`arch arch-${tone}`}>
      <h3>{p.name}</h3>
      <p>{p.body}</p>
      <ul>
        {p.points.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    </article>
  );

  return (
    <section
      ref={root}
      id="affirming"
      className="affirming"
      aria-labelledby="affirming-title"
    >
      <h2 id="affirming-title">{AFFIRMING.title}</h2>
      <div className="arches">
        <Pillar p={gender} tone="pink" />
        <figure className="arch arch-photo">
          <img
            src="/img/rc/sm-P2064675.jpg"
            alt="A team member holding a transgender pride flag above their head"
            width="800"
            height="1200"
            loading="lazy"
            decoding="async"
          />
        </figure>
        <Pillar p={neuro} tone="sky" />
      </div>
      <p className="more">
        <a href={LINKS.affirmingCare}>How affirming care works with us</a>
      </p>
    </section>
  );
};

export default Affirming;
