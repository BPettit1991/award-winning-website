import { useEffect, useRef, useState } from "react";
import { LINKS, RAINBOW, SUPPORTS } from "../content";
import { useMotion } from "../lib/motion";

const Supports = () => {
  const scroller = useRef(null);
  const [active, setActive] = useState(0);
  const { motionOk } = useMotion();

  // Cards sit on a curve: the further a card is from the middle of the track,
  // the more it turns away and drops back. Native horizontal scrolling drives it,
  // so touch, trackpad, keyboard and screen readers all work without scroll hijacking.
  useEffect(() => {
    const el = scroller.current;
    const cards = [...el.querySelectorAll(".support")];
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = el.scrollLeft + el.clientWidth / 2;
      let nearest = 0;
      let best = Infinity;
      cards.forEach((card, i) => {
        const d = (card.offsetLeft + card.offsetWidth / 2 - mid) / card.offsetWidth;
        if (Math.abs(d) < best) {
          best = Math.abs(d);
          nearest = i;
        }
        card.style.setProperty("--d", motionOk ? d.toFixed(3) : 0);
        card.style.setProperty("--a", motionOk ? Math.min(Math.abs(d), 2.5).toFixed(3) : 0);
      });
      setActive(nearest);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [motionOk]);

  // An ordinary mouse wheel only rolls up and down. While the pointer is over the track,
  // each roll steps one card along; at either end the wheel goes back to scrolling the page.
  useEffect(() => {
    const el = scroller.current;
    let last = 0;
    const onWheel = (e) => {
      if (e.ctrlKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;
      const dir = Math.sign(e.deltaY);
      const max = el.scrollWidth - el.clientWidth;
      if ((dir < 0 && el.scrollLeft <= 2) || (dir > 0 && el.scrollLeft >= max - 2)) return;
      e.preventDefault();
      const now = performance.now();
      if (now - last < 420) return;
      last = now;
      const cards = [...el.querySelectorAll(".support")];
      const mid = el.scrollLeft + el.clientWidth / 2;
      const at = cards.reduce(
        (a, c, i) => (Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid) < Math.abs(cards[a].offsetLeft + cards[a].offsetWidth / 2 - mid) ? i : a),
        0
      );
      const card = cards[Math.min(Math.max(at + dir, 0), cards.length - 1)];
      el.scrollTo({
        left: card.offsetLeft + card.offsetWidth / 2 - el.clientWidth / 2,
        behavior: motionOk ? "smooth" : "auto",
      });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [motionOk]);

  // A mouse has no sideways wheel, so let it drag the track like a touch screen would.
  const drag = (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = scroller.current;
    const start = { x: e.clientX, left: el.scrollLeft };
    let moved = false;
    const move = (ev) => {
      if (!moved && Math.abs(ev.clientX - start.x) < 4) return;
      moved = true;
      el.dataset.dragging = "true";
      el.scrollLeft = start.left - (ev.clientX - start.x);
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      if (!moved) return;
      const cards = [...el.querySelectorAll(".support")];
      const mid = el.scrollLeft + el.clientWidth / 2;
      const near = cards.reduce((a, c) =>
        Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid) < Math.abs(a.offsetLeft + a.offsetWidth / 2 - mid) ? c : a
      );
      el.scrollTo({ left: near.offsetLeft + near.offsetWidth / 2 - el.clientWidth / 2, behavior: "smooth" });
      setTimeout(() => delete el.dataset.dragging, 450);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  };

  const go = (dir) => {
    const el = scroller.current;
    const card = el.querySelectorAll(".support")[Math.min(Math.max(active + dir, 0), SUPPORTS.length - 1)];
    el.scrollTo({
      left: card.offsetLeft + card.offsetWidth / 2 - el.clientWidth / 2,
      behavior: motionOk ? "smooth" : "auto",
    });
  };

  return (
    <section id="supports" className="supports" aria-labelledby="supports-title">
      <div className="supports-head">
        <h2 id="supports-title">What we can do <span className="rainbow">together.</span></h2>
        <p>
          Five kinds of support, across eight NDIS registration groups. Whatever your plan includes, we&apos;ll help
          you make the most of it.
        </p>
      </div>
      <ul
        ref={scroller}
        className="track"
        tabIndex={0}
        onPointerDown={drag}
        aria-label="Our supports. Scroll sideways or use the arrow keys."
      >
        {SUPPORTS.map((s, i) => (
          <li key={s.id} className="support" style={{ "--tint": RAINBOW[i] }} aria-current={i === active}>
            <div className="support-card">
              <p className="codes">{s.codes}</p>
              <h3>{s.name}</h3>
              <p className="blurb">{s.blurb}</p>
              <ul>
                {s.looks.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
      <div className="track-nav">
        <button type="button" onClick={() => go(-1)} disabled={active === 0}>
          Previous support
        </button>
        <p aria-live="polite">
          {active + 1} of {SUPPORTS.length}: {SUPPORTS[active].name}
        </p>
        <button type="button" onClick={() => go(1)} disabled={active === SUPPORTS.length - 1}>
          Next support
        </button>
      </div>
      <p className="supports-more">
        <a href={LINKS.services}>Read about every service in detail</a>
      </p>
    </section>
  );
};

export default Supports;
