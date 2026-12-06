import { MotionProvider } from "./lib/motion";
import Backdrop from "./components/Backdrop";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Manifesto from "./components/Manifesto";
import ColourReveal from "./components/ColourReveal";
import Supports from "./components/Supports";
import Affirming from "./components/Affirming";
import Community from "./components/Community";
import TeamDesk from "./components/TeamDesk";
import Voices from "./components/Voices";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Dock from "./components/Dock";
import Hud from "./components/Hud";
import CursorOrb from "./components/CursorOrb";

const App = () => (
  <MotionProvider>
    <Backdrop />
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
      <Community />
      <TeamDesk />
      <Voices />
      <Faq />
      <Contact />
    </main>
    <Footer cookies />
    <Hud />
    <Dock />
    <CursorOrb />
  </MotionProvider>
);

export default App;
