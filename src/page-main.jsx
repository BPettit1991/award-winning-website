import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/800.css";
import "@fontsource-variable/hanken-grotesk";
import "@fontsource-variable/jetbrains-mono";
import Page from "./Page.jsx";
import "./index.css";
import "./pages.css";

// Inner pages are always prerendered (scripts/prerender.mjs). The page's words are already in the
// document, so they are read back from it instead of being shipped a second time inside the script.
const root = document.getElementById("root");
const page = {
  slug: root.dataset.slug,
  bodyClass: root.dataset.bodyClass,
  easyRead: root.dataset.easyRead,
  main: document.getElementById("main").innerHTML,
};
hydrateRoot(
  root,
  <StrictMode>
    <Page page={page} />
  </StrictMode>
);
