import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import ErrorBoundary from "./components/ErrorBoundary";
import "./index.css";
import { startTranslator } from "./lib/language";
import { startValidation } from "./lib/validate";
import "./lib/tilt";

// Use the illustration when a product photo (public/products/<id>.jpg) is not there.
document.addEventListener("error", (e) => {
  const img = e.target;
  if (img.tagName === "IMG" && img.getAttribute("src")?.endsWith(".jpg")) {
    img.src = img.getAttribute("src").replace(".jpg", ".svg");
  }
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
