import { HERO_SIGN, LINKS, SITE } from "../content";
import NeonSign from "./NeonSign";

const NAV = [
  ["Supports", "#supports"],
  ["Affirming care", "#affirming"],
  ["The team", "#team"],
  ["Questions", "#questions"],
  ["Contact", "#contact"],
];

// The Easy Read strip scrolls away; the bar stays. With the neon hero the bar is dark, and the sign
// flies up from the hero to take the logo's place (Hero.jsx drives that).
const Header = () => (
  <>
    <p className="easy-read">
      This page is also available in <a href={LINKS.easyRead}>Easy Read</a>
    </p>
    <header className={HERO_SIGN ? "site-header bar bar-night" : "site-header bar"}>
      <a className="brand" href="/" aria-label={`${SITE.name}, home`}>
        <img src="/img/rc/RC_logo.png" alt="" width="400" height="200" />
        {HERO_SIGN && (
          <span className="brand-sign">
            <NeonSign decorative />
          </span>
        )}
      </a>
      <nav aria-label="Main">
        <ul>
          {NAV.map(([label, href]) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <a className={HERO_SIGN ? "btn btn-light btn-small" : "btn btn-primary btn-small"} href={LINKS.getSupport}>
        Get support
      </a>
    </header>
  </>
);

export default Header;
