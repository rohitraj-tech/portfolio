"use client";

import type { ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { motion } from "@/config/motion";
import { useMotion } from "./use-motion";

function connectScroll() {
  const lenis = new Lenis({
    autoRaf: false,
    lerp: motion.scrollLerp,
    syncTouch: false,
    smoothKeyboard: false,
    anchors: false,
    stopInertiaOnNavigate: true,
  });
  const tick = (seconds: number) => lenis.raf(seconds * 1000);
  const unsubscribe = lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(tick);

  // Yield to native focus, history and anchor jumps even during a wheel gesture.
  function interrupt() {
    if (lenis.isScrolling === "smooth") lenis.reset();
  }
  const events = ["keydown", "pointerdown", "click", "popstate", "hashchange"] as const;
  for (const event of events) window.addEventListener(event, interrupt, true);
  return () => {
    for (const event of events) window.removeEventListener(event, interrupt, true);
    gsap.ticker.remove(tick);
    unsubscribe();
    lenis.destroy();
  };
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const root = useMotion<HTMLElement>(null, connectScroll);
  return <main ref={root}>{children}</main>;
}
