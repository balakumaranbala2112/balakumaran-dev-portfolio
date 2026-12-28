import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { registerSW } from "virtual:pwa-register";
import "prismjs/themes/prism-tomorrow.css";
import "@/styles/tokens.css";
import "@/styles/global.css";
import App from "./App";

if (import.meta.env.DEV && "serviceWorker" in navigator) {
  navigator.serviceWorker.getRegistrations().then((registrations) => {
    registrations.forEach((registration) => registration.unregister());
  });
} else if (import.meta.env.PROD) {
  registerSW({
    onNeedRefresh() {
      console.info("[PWA] New content available, updating…");
    },
    onOfflineReady() {
      console.info("[PWA] App is ready to work offline.");
    },
    onRegisterError(error) {
      console.error("[PWA] Service worker registration failed:", error);
    },
  });
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
