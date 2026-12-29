import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import ErrorBoundary from "./components/ErrorBoundary";
import "./index.css";

// Use the illustration when a product photo (public/products/<id>.jpg) is not there.
document.addEventListener("error", (e) => {
  const img = e.target;
  if (img.tagName === "IMG" && img.getAttribute("src")?.endsWith(".jpg")) {
    img.src = img.getAttribute("src").replace(".jpg", ".svg");
  }
}, true);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>
);
