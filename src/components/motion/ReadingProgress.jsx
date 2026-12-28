import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import "./motion.css";

export function ReadingProgress({ targetRef }) {
  const barRef = useRef(null);

  useLayoutEffect(() => {
    const bar = barRef.current;
    const target = targetRef?.current;
    if (!bar || !target) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(bar, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: target,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, [targetRef]);

  return <div ref={barRef} className="reading-progress" aria-hidden="true" />;
}
