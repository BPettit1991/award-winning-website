import { useRef, useState } from "react";
import { LINKS, RAINBOW, SUPPORTS } from "../content";

// Five supports, one on show at a time. Pick a name and its card appears beside it (below it on a phone).
// It is an ordinary set of tabs: no sideways scrolling, nothing to drag, and the arrow keys move between them.
const Supports = () => {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);

  const onKeyDown = (e) => {
    const last = SUPPORTS.length - 1;
    const next = {
      ArrowDown: active + 1,
      ArrowRight: active + 1,
      ArrowUp: active - 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const to = (next + SUPPORTS.length) % SUPPORTS.length;
    setActive(to);
    tabs.current[to].focus();
  };

  return (
    <section
      id="supports"
      className="supports"
      aria-labelledby="supports-title"
    >
      <div className="supports-head">
        <h2 id="supports-title">
          What we can do <span className="rainbow">together.</span>
        </h2>
        <p>
          Five kinds of support, across eight NDIS registration groups. Whatever
          your plan includes, we&apos;ll help you make the most of it.
        </p>
      </div>
      <div className="picker">
        <div
          className="picker-tabs"
          role="tablist"
          aria-label="Our supports"
          aria-orientation="vertical"
          onKeyDown={onKeyDown}
        >
          {SUPPORTS.map((s, i) => (
            <button
              key={s.id}
              ref={(el) => (tabs.current[i] = el)}
              type="button"
              role="tab"
              id={`support-tab-${s.id}`}
              aria-selected={i === active}
              aria-controls={`support-panel-${s.id}`}
              tabIndex={i === active ? 0 : -1}
              style={{ "--tint": RAINBOW[i] }}
              onClick={() => setActive(i)}
            >
              {s.name}
            </button>
          ))}
        </div>
        <div className="picker-stage">
          {SUPPORTS.map((s, i) => (
            <article
              key={s.id}
              className="picker-panel"
              role="tabpanel"
              id={`support-panel-${s.id}`}
              aria-labelledby={`support-tab-${s.id}`}
              hidden={i !== active}
              style={{ "--tint": RAINBOW[i] }}
            >
              <p className="codes">{s.codes}</p>
              <h3>{s.name}</h3>
              <p className="blurb">{s.blurb}</p>
              <ul>
                {s.looks.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              <a href={`${LINKS.services}#${s.id}`}>
                More about {s.name.toLowerCase()}
              </a>
            </article>
          ))}
        </div>
      </div>
      <p className="supports-more">
        <a href={LINKS.services}>Read about every service in detail</a>
      </p>
    </section>
  );
};

export default Supports;
