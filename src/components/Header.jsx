import { useEffect, useRef, useState } from "react";
import { GUIDES, HERO_SIGN, LINKS, NAV, SITE } from "../content";
import NeonSign from "./NeonSign";

// The Easy Read strip scrolls away; the bar stays. The bar is dark so the neon sign can sit in it:
// on the home page the sign flies up from the hero to take the logo's place (Hero.jsx drives that),
// on every other page it is simply there. `current` is the file name of the page being shown.
const Header = ({ current = "", easyRead = LINKS.easyRead }) => {
  // The Guides list and the phone menu open without any script. This only tidies up: Escape or a click
  // elsewhere closes them, and Escape hands the keyboard back to the button that opened them.
  // On the home page the small sign in the bar is not seen until the big one has flown up, so its
  // files wait until the first screen has loaded (or the first scroll) and do not compete with it.
  const [signReady, setSignReady] = useState(current !== "index.html");
  useEffect(() => {
    if (signReady) return undefined;
    const show = () => setSignReady(true);
    if (document.readyState === "complete" || window.scrollY > 0) {
      show();
      return undefined;
    }
    window.addEventListener("load", show, { once: true });
    window.addEventListener("scroll", show, { once: true, passive: true });
    return () => {
      window.removeEventListener("load", show);
      window.removeEventListener("scroll", show);
    };
  }, [signReady]);
  const guides = useRef(null);
  const menu = useRef(null);
  useEffect(() => {
    const close = (e) => {
      for (const el of [guides.current, menu.current]) {
        if (!el?.open) continue;
        if (e.type === "keydown" ? e.key !== "Escape" : el.contains(e.target))
          continue;
        const inside = el.contains(document.activeElement);
        el.open = false;
        if (e.type === "keydown" && inside) el.querySelector("summary").focus();
      }
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", close);
    };
  }, []);
  const link = ([label, href]) => (
    <li key={href}>
      <a href={href} aria-current={href === current ? "page" : undefined}>
        {label}
      </a>
    </li>
  );
  const inGuides = GUIDES.some(([, href]) => href === current);
  return (
    <>
      <aside className="easy-read" aria-label="Easy Read version">
        This page is also available in <a href={easyRead}>Easy Read</a>
      </aside>
      <header
        className={HERO_SIGN ? "site-header bar bar-night" : "site-header bar"}
      >
        <a
          className="brand"
          href={LINKS.home}
          aria-label={`${SITE.name}, home`}
        >
          <img src="/img/rc/RC_logo.webp" alt="" width="400" height="200" />
          {HERO_SIGN && (
            <span className="brand-sign">
              {signReady && <NeonSign decorative small />}
            </span>
          )}
        </a>
        <nav className="bar-nav" aria-label="Main">
          <ul>
            {NAV.slice(0, -1).map(link)}
            <li>
              <details className="nav-drop" ref={guides}>
                <summary data-current={inGuides ? "true" : undefined}>
                  Guides
                </summary>
                <ul>{GUIDES.map(link)}</ul>
              </details>
            </li>
            {link(["Careers", LINKS.careers])}
            {NAV.slice(-1).map(link)}
          </ul>
        </nav>
        <a
          className={
            HERO_SIGN
              ? "btn btn-light btn-small bar-cta"
              : "btn btn-primary btn-small bar-cta"
          }
          href={LINKS.getSupport}
        >
          Get support
        </a>
        {/* Small screens: the same menu behind one button. <details> works without any script. */}
        <details className="bar-menu" ref={menu}>
          <summary>
            <span className="bar-menu-icon" aria-hidden="true" />
            Menu
          </summary>
          <nav aria-label="Main, small screens">
            <ul>
              <li>
                <a
                  href={LINKS.home}
                  aria-current={current === "index.html" ? "page" : undefined}
                >
                  Home
                </a>
              </li>
              {NAV.slice(0, -1).map(link)}
              <li className="menu-group">
                <span>Guides</span>
                <ul>{GUIDES.map(link)}</ul>
              </li>
              {link(["Careers", LINKS.careers])}
              {NAV.slice(-1).map(link)}
              <li>
                <a className="btn btn-light" href={LINKS.getSupport}>
                  Get support
                </a>
              </li>
            </ul>
          </nav>
        </details>
      </header>
    </>
  );
};

export default Header;
