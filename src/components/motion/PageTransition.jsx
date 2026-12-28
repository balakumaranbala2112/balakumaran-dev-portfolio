import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export function PageTransition({ children }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.28,
          ease: "power2.out",
          clearProps: "transform,opacity",
        }
      );
    });

    return () => mm.revert();
  }, []);

  return <div ref={ref}>{children}</div>;
}
