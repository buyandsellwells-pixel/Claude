import { useEffect } from "react";

/**
 * Adds `.is-visible` to any `.reveal` element when it enters the viewport.
 * Uses a single shared IntersectionObserver for the whole page.
 * Respects `prefers-reduced-motion` via CSS (the .reveal rule is neutralized there).
 */
export default function useScrollReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || nodes.length === 0) {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 }
    );

    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
}
