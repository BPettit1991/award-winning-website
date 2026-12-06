import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LINKS, TEAM_PHOTOS } from "../content";
import { useMotion } from "../lib/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const PHOTOS = TEAM_PHOTOS;

const TeamDesk = () => {
  const root = useRef(null);
  const top = useRef(1);
  const { motionOk } = useMotion();

  // Prints start as one stack in the middle of the desk and deal themselves out as you scroll in.
  useGSAP(
    () => {
      if (!motionOk) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px)", () => {
        const desk = root.current.querySelector(".desk");
        gsap.utils.toArray(".print-slot").forEach((slot, i) => {
          gsap.from(slot, {
            x: () =>
              desk.offsetWidth / 2 - slot.offsetLeft - slot.offsetWidth / 2,
            y: () =>
              desk.offsetHeight / 2 - slot.offsetTop - slot.offsetHeight / 2,
            rotation: (i % 2 ? 1 : -1) * (6 + i * 3),
            ease: "power2.out",
            scrollTrigger: {
              trigger: desk,
              start: "top 85%",
              end: "top 20%",
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [motionOk], revertOnUpdate: true },
  );

  // Pointer drag, like moving a photo around a desk. Purely a mouse and touch nicety:
  // every photo is already visible and described without it.
  const drag = (e) => {
    if (!window.matchMedia("(min-width: 900px)").matches) return;
    const el = e.currentTarget;
    const start = {
      x: e.clientX,
      y: e.clientY,
      dx: Number(el.dataset.dx || 0),
      dy: Number(el.dataset.dy || 0),
    };
    el.setPointerCapture(e.pointerId);
    el.style.zIndex = ++top.current;
    el.dataset.dragging = "true";
    const move = (ev) => {
      el.dataset.dx = start.dx + ev.clientX - start.x;
      el.dataset.dy = start.dy + ev.clientY - start.y;
      el.style.translate = `${el.dataset.dx}px ${el.dataset.dy}px`;
    };
    const up = () => {
      el.dataset.dragging = "false";
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
  };

  return (
    <section ref={root} id="team" className="team" aria-labelledby="team-title">
      <div className="team-head">
        <h2 id="team-title">
          The <span className="rainbow">people</span> who answer the phone.
        </h2>
        <p>
          Support workers run this place. Have a look around, then{" "}
          <a href={LINKS.team}>meet the team properly</a>.
        </p>
      </div>
      <div className="desk">
        {PHOTOS.map((p) => (
          <div
            key={p.src}
            className="print-slot"
            style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.size}%` }}
          >
            <figure
              className="print"
              style={{ rotate: `${p.r}deg` }}
              onPointerDown={drag}
            >
              <img
                src={p.src}
                alt={p.alt}
                width={p.w}
                height={p.h}
                loading="lazy"
                decoding="async"
                draggable="false"
              />
            </figure>
          </div>
        ))}
        <p className="desk-hint" aria-hidden="true">
          Drag us around
        </p>
      </div>
    </section>
  );
};

export default TeamDesk;
