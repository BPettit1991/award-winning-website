import { LINKS, SITE } from "../content";
import { useMotion } from "../lib/motion";

// A small always-there dock, borrowed from the desktop metaphor: the four things
// people most often need, reachable from anywhere on the page.
const Dock = ({ easyRead = LINKS.easyRead }) => {
  const { paused, toggle } = useMotion();
  return (
    <nav className="dock" aria-label="Quick actions">
      <a href={SITE.phoneHref}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
        </svg>
        <span>
          Call<span className="wide"> {SITE.phone}</span>
        </span>
      </a>
      <a className="dock-primary" href={LINKS.getSupport}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 5h16v11H9l-5 4V5Z" />
        </svg>
        <span>Get support</span>
      </a>
      <a href={easyRead}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2Zm0 0v14" />
        </svg>
        <span>Easy Read</span>
      </a>
      <button type="button" onClick={toggle} aria-pressed={paused}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {paused ? (
            <path d="M7 4v16l13-8L7 4Z" />
          ) : (
            <path d="M7 4v16M17 4v16" />
          )}
        </svg>
        <span>{paused ? "Play motion" : "Pause motion"}</span>
      </button>
    </nav>
  );
};

export default Dock;
