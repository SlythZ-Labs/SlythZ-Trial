import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);

// Firebase (and Analytics) load in the background once the page is interactive
// instead of blocking the first render.
const loadFirebase = () => {
  import("./lib/firebase").catch((err) => console.warn("Firebase failed to load:", err));
};
if (typeof window.requestIdleCallback === "function") {
  window.requestIdleCallback(loadFirebase, { timeout: 3000 });
} else {
  window.setTimeout(loadFirebase, 1500);
}
