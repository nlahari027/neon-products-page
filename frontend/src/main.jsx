import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import ErrorBoundary from "./components/ErrorBoundary";
import "./index.css";
import { products } from "./data/catalog";
import { startTranslator } from "./lib/language";
import { startValidation } from "./lib/validate";
import "./lib/tilt";
import "./lib/fx";
import "./responsive.css";

// Without this tag, phones draw the page at desktop width.
if (!document.querySelector('meta[name="viewport"]')) {
  document.head.insertAdjacentHTML("beforeend", '<meta name="viewport" content="width=device-width, initial-scale=1">');
}

// Broken photo: try the .svg illustration, then draw a named tile.
document.addEventListener("error", (e) => {
  const img = e.target;
  const src = img.tagName === "IMG" ? img.getAttribute("src") : "";
  if (!src || src.startsWith("data:")) return;
  if (src.endsWith(".jpg")) { img.src = src.replace(".jpg", ".svg"); return; }
  const name = products[Number(src.match(/(\d+)\.svg$/)?.[1]) - 1]?.name || "NEON";
  img.src = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250"><rect width="400" height="250" fill="#fff4e3"/><text x="200" y="132" text-anchor="middle" font-family="sans-serif" font-size="22" fill="#c2410c">${name}</text></svg>`)}`;
}, true);

startTranslator();
startValidation();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>
);
