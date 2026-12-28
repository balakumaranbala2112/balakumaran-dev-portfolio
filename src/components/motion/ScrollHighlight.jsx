import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import "./motion.css";

/**
 * ScrollHighlight
 * Gradually expands a theme-aware highlight behind multiline editorial text
 * linked to the element's scroll progress.
 */
export function ScrollHighlight({ children, className = "" }) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });

  const backgroundSize = useTransform(
    scrollYProgress,
    [0, 1],
    ["0% 100%", "100% 100%"]
  );

  if (shouldReduceMotion) {
    return (
      <span
        ref={ref}
        className={`scroll-highlight scroll-highlight--static ${className}`.trim()}
      >
        {children}
      </span>
    );
  }

  return (
    <motion.span
      ref={ref}
      className={`scroll-highlight ${className}`.trim()}
      style={{ backgroundSize }}
    >
      {children}
    </motion.span>
  );
}
