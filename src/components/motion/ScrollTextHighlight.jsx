import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import "./motion.css";

export function ScrollTextHighlight({
  children,
  variant = "yellow",
  className = "",
}) {
  const spanRef = useRef(null);

  useLayoutEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        el,
        { backgroundSize: "0% 100%" },
        {
          backgroundSize: "100% 100%",
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 84%",
            end: "bottom 50%",
            scrub: 0.35,
            invalidateOnRefresh: true,
          },
        }
      );
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(el, { backgroundSize: "100% 100%" });
    });

    return () => mm.revert();
  }, []);

  return (
    <span
      ref={spanRef}
      className={`scroll-highlight-text scroll-highlight-text--${variant} ${className}`.trim()}
    >
      {children}
    </span>
  );
}
