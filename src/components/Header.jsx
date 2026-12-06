import { useEffect, useRef } from "react";
import { GUIDES, HERO_SIGN, LINKS, NAV, SITE } from "../content";
import NeonSign from "./NeonSign";

// The Easy Read strip scrolls away; the bar stays. The bar is dark so the neon sign can sit in it:
// on the home page the sign flies up from the hero to take the logo's place (Hero.jsx drives that),
// on every other page it is simply there. `current` is the file name of the page being shown.
const Header = ({ current = "", easyRead = LINKS.easyRead }) => {
  // The Guides list opens without any script. This only tidies up: Escape or a click elsewhere closes it.
  const guides = useRef(null);
  useEffect(() => {
    const close = (e) => {
      const el = guides.current;
      if (!el?.open) return;
      if (e.type === "keydown" ? e.key === "Escape" : !el.contains(e.target))
        el.open = false;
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
      <p className="easy-read">
        This page is also available in <a href={easyRead}>Easy Read</a>
      </p>
      <header
        className={HERO_SIGN ? "site-header bar bar-night" : "site-header bar"}
      >
        <a
          className="brand"
          href={LINKS.home}
          aria-label={`${SITE.name}, home`}
        >
          <img src="/img/rc/RC_logo.png" alt="" width="400" height="200" />
          {HERO_SIGN && (
            <span className="brand-sign">
              <NeonSign decorative />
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
        <details className="bar-menu">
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
