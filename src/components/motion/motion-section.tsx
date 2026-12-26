"use client";

import type { ComponentProps } from "react";
import { motion } from "@/config/motion";
import { Section } from "../ui/section";
import { useMotion, type MotionEngine } from "./use-motion";

function reveal(root: HTMLElement, { gsap }: MotionEngine) {
  const groups = root.querySelectorAll<HTMLElement>("[data-reveal-group]");
  for (const group of groups) {
    const items = group.querySelectorAll("[data-reveal]");
    gsap.from(items, {
      y: 22,
      opacity: 0.65,
      stagger: motion.stagger,
      duration: motion.revealDuration,
      ease: motion.ease,
      clearProps: "transform,opacity",
      scrollTrigger: { trigger: group, start: "top 92%", once: true },
    });
  }
}

function depth(root: HTMLElement, { gsap }: MotionEngine) {
  for (const frame of root.querySelectorAll<HTMLElement>("[data-image-frame]")) {
    const layer = frame.firstElementChild;
    if (!layer) continue;
    // The frame clips the moving layer. Hover zoom belongs to the image inside it.
    gsap.fromTo(layer, { yPercent: 6, scale: 1.04 }, {
      yPercent: 0,
      scale: 1,
      ease: "none",
      scrollTrigger: { trigger: frame, start: "top bottom", end: "center center", scrub: true },
    });
  }
}

export function MotionSection(props: ComponentProps<"section">) {
  const ref = useMotion<HTMLElement>(reveal, depth);
  return <Section {...props} ref={ref} />;
}
