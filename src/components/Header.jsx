import { LINKS, SITE } from "../content";

const NAV = [
  ["Supports", "#supports"],
  ["Affirming care", "#affirming"],
  ["The team", "#team"],
  ["Questions", "#questions"],
  ["Contact", "#contact"],
];

const Header = () => (
  <header className="site-header">
    <p className="easy-read">
      This page is also available in <a href={LINKS.easyRead}>Easy Read</a>
    </p>
    <div className="bar">
      <a className="brand" href="/" aria-label={`${SITE.name}, home`}>
        <img src="/img/rc/RC_logo.png" alt="" width="400" height="200" />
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
      <a className="btn btn-primary btn-small" href={LINKS.getSupport}>
        Get support
      </a>
    </div>
  </header>
);

export default Header;
