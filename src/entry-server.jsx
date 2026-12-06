import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import Page from "./Page.jsx";
import { structuredData } from "./content";

export const render = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  );

export const jsonLd = () => JSON.stringify(structuredData());

export const renderPage = (page) =>
  renderToString(
    <StrictMode>
      <Page page={page} />
    </StrictMode>
  );
