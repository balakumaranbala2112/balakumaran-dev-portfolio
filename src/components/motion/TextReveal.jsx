import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export function TextReveal({
  as = "div",
  children,
  className = "",
  immediate = false,
  delay = 0,
}) {
  const Component = as;
  const elRef = useRef(null);

  useLayoutEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const toVars = {
        opacity: 1,
        y: 0,
        clipPath: "inset(0 0 0% 0)",
        duration: 0.65,
        delay,
        ease: "power3.out",
        clearProps: "clipPath,transform,opacity",
      };

      if (!immediate) {
        toVars.scrollTrigger = {
          trigger: el,
          start: "top 90%",
          once: true,
          fastScrollEnd: true,
        };
      }

      gsap.fromTo(
        el,
        { opacity: 0, y: 18, clipPath: "inset(0 0 100% 0)" },
        toVars
      );
    });

    return () => mm.revert();
  }, [immediate, delay]);

  return (
    <Component ref={elRef} className={className}>
      {children}
    </Component>
  );
}
