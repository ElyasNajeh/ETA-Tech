import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";

import "./index.css";
import App from "./App";

const root = document.getElementById("root");

if (root) {
  const app = (
    <StrictMode>
      <BrowserRouter>
        <App />
        <Analytics />
      </BrowserRouter>
    </StrictMode>
  );

  const pathname = window.location.pathname;

  if (root.dataset.renderedPath === pathname) {
    hydrateRoot(root, app);
  } else {
    createRoot(root).render(app);
  }
}
