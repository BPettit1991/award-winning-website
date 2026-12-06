import { MotionProvider } from "./lib/motion";
import Backdrop from "./components/Backdrop";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Dock from "./components/Dock";
import Sky from "./components/Sky";
import CursorOrb from "./components/CursorOrb";

// Every page other than the home page. The words come from the live site (see scripts/import-site.mjs)
// and arrive as ready-made HTML; this wraps them in the same header, footer and dock as the home page.
const Page = ({ page }) => (
  <MotionProvider>
    <a className="skip" href="#main">
      Skip to main content
    </a>
    <Header
      current={`${page.slug}.html`}
      easyRead={page.easyRead || undefined}
    />
    <Backdrop />
    <div className="page-sky">
      <Sky />
    </div>
    {/* The live site's stylesheet hangs its rules off <body class="...">; this wrapper stands in for that body. */}
    <div className={`legacy page-legacy ${page.bodyClass}`}>
      <main
        id="main"
        className={page.bodyClass}
        dangerouslySetInnerHTML={{ __html: page.main }}
        suppressHydrationWarning
      />
    </div>
    <Footer cookies />
    <Dock easyRead={page.easyRead || undefined} />
    <CursorOrb />
  </MotionProvider>
);

export default Page;
