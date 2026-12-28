import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Refresh ScrollTrigger once fonts and window assets finish settling
if (typeof window !== "undefined") {
  window.addEventListener("load", () => {
    ScrollTrigger.refresh();
  });

  if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
    });
  }
}

export { gsap, ScrollTrigger };
