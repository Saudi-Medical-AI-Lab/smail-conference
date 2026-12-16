import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { App } from "./app/App";
import { loadPage } from "./app/pages";
import { pageFromPath } from "./lib/lang";
import "./styles/index.css";

const root = document.getElementById("root");
if (!root) throw new Error("index.html has no #root element");

const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// The page code is fetched before the first render, so the markup from the server is adopted as it is.
await loadPage(pageFromPath(window.location.pathname) ?? "notFound");

if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
