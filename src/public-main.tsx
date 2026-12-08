import React from "react";
import ReactDOM from "react-dom/client";
import PublicApp from "./public-site/PublicApp";
import "./public-site/original-harvested.css";
import "./public-site/tokens.generated.css";
import "./public-site/subpage-utilities.css";
import "./public-site/index.css";

declare global {
  interface Window {
    brokenImages?: Array<{ src: string | null }>;
  }
}

if (typeof window !== "undefined") {
  Object.defineProperty(window, "brokenImages", {
    get() {
      return Array.from(document.querySelectorAll("img"))
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => ({ src: img.getAttribute("src") }));
    },
    configurable: true,
  });
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <PublicApp />
  </React.StrictMode>
);
