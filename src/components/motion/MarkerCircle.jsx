import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import "./motion.css";

/**
 * Hand-drawn SVG marker circle that draws itself around a selected phrase.
 */
export function MarkerCircle({
  children,
  color = "var(--marker)",
  immediate = false,
  delay = 0.25,
}) {
  const wrapRef = useRef(null);
  const pathRef = useRef(null);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const path = pathRef.current;
    if (!wrap || !path) return;

    const length = path.getTotalLength();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });

      const toVars = {
        strokeDashoffset: 0,
        duration: 0.9,
        delay: immediate ? delay : 0.1,
        ease: "power2.out",
      };

      if (!immediate) {
        toVars.scrollTrigger = {
          trigger: wrap,
          start: "top 86%",
          once: true,
        };
      }

      gsap.to(path, toVars);
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: 0 });
    });

    return () => mm.revert();
  }, [immediate, delay]);

  return (
    <span ref={wrapRef} className="marker-circle-wrap">
      {children}
      <svg
        className="marker-circle-svg"
        viewBox="0 0 220 72"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path
          ref={pathRef}
          d="M14 42 C10 18, 62 6, 122 8 C184 10, 214 24, 208 42 C202 60, 152 67, 94 64 C40 61, 8 50, 22 28"
          stroke={color}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
}
