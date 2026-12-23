import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

// Handle redirects from 404.html for SPA routing. A browser that refuses
// storage throws here; the page should still load.
try {
  if (sessionStorage.redirect) {
    const redirect = sessionStorage.redirect;
    delete sessionStorage.redirect;
    history.replaceState(null, '', redirect);
  }
} catch {
  // No stored redirect to follow.
}

import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
