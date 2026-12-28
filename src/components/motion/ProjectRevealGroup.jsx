import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export function ProjectRevealGroup({ children, className = "" }) {
  const groupRef = useRef(null);

  useLayoutEffect(() => {
    const group = groupRef.current;
    if (!group) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const items = group.querySelectorAll(".js-reveal-item");
      if (!items.length) return;

      gsap.fromTo(
        items,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: group,
            start: "top 86%",
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={groupRef} className={className}>
      {children}
    </div>
  );
}
