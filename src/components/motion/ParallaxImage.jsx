import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import "./motion.css";

export function ParallaxImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  shift = 8,
  loading = "lazy",
  fetchPriority,
  width,
  height,
  objectPosition = "center",
}) {
  const frameRef = useRef(null);
  const imgRef = useRef(null);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    const img = imgRef.current;
    if (!frame || !img) return;

    const mm = gsap.matchMedia();
    mm.add(
      "(prefers-reduced-motion: no-preference) and (min-width: 769px)",
      () => {
        gsap.set(img, { scale: 1.12, yPercent: -shift });
        gsap.to(img, {
          yPercent: shift,
          ease: "none",
          scrollTrigger: {
            trigger: frame,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
      }
    );

    return () => mm.revert();
  }, [shift]);

  return (
    <div ref={frameRef} className={`parallax-frame ${className}`.trim()}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={loading}
        fetchPriority={fetchPriority}
        width={width}
        height={height}
        style={{ objectPosition }}
        className={`parallax-frame__img ${imgClassName}`.trim()}
      />
    </div>
  );
}
