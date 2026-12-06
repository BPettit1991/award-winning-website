import { MotionProvider } from "./lib/motion";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Manifesto from "./components/Manifesto";
import ColourReveal from "./components/ColourReveal";
import Supports from "./components/Supports";
import Affirming from "./components/Affirming";
import TeamDesk from "./components/TeamDesk";
import Voices from "./components/Voices";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Dock from "./components/Dock";
import Hud from "./components/Hud";

const App = () => (
  <MotionProvider>
    <div className="aurora" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
      <i />
    </div>
    <a className="skip" href="#main">
      Skip to main content
    </a>
    <Header current="index.html" />
    <main id="main">
      <Hero />
      <Manifesto />
      <ColourReveal />
      <Supports />
      <Affirming />
      <TeamDesk />
      <Voices />
      <Faq />
      <Contact />
    </main>
    <Footer cookies />
    <Hud />
    <Dock />
  </MotionProvider>
);

export default App;
