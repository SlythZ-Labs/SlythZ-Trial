import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "@fontsource/inter/latin-300.css";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/inter/latin-700.css";
import "@fontsource/playfair-display/latin-400.css";
import "@fontsource/playfair-display/latin-400-italic.css";
import "@fontsource/playfair-display/latin-500.css";
import "@fontsource/playfair-display/latin-600.css";
import "@fontsource/playfair-display/latin-700.css";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);

// Firebase (and Analytics) load in the background: on the first interaction, or after a
// fallback delay, so they never compete with the first paint.
let firebaseRequested = false;
const loadFirebase = () => {
  if (firebaseRequested) return;
  firebaseRequested = true;
  import("./lib/firebase").catch((err) => console.warn("Firebase failed to load:", err));
};
const interactionEvents = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
const onFirstInteraction = () => {
  interactionEvents.forEach((e) => window.removeEventListener(e, onFirstInteraction));
  loadFirebase();
};
interactionEvents.forEach((e) => window.addEventListener(e, onFirstInteraction, { passive: true, once: true }));
window.setTimeout(loadFirebase, 8000);
