"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";

export function ProjectReveal({ children }: { children: ReactNode }) {
  const grid = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = grid.current;
    if (!root) return;

    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const animations = gsap.context(() => {});
      const observer = new IntersectionObserver((entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          if (target.matches(":focus-within")) continue;
          animations.add(() => {
            gsap.from(target, { y: 18, duration: 0.55, ease: "power2.out", clearProps: "transform" });
          });
        }
      });
      for (const card of root.children) observer.observe(card);
      return () => {
        observer.disconnect();
        animations.revert();
      };
    });
    return () => motion.revert();
  }, []);

  return <div ref={grid} className="grid gap-5 md:grid-cols-[1.2fr_1fr]">{children}</div>;
}
