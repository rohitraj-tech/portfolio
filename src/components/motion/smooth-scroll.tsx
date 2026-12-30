"use client";

import type { ReactNode } from "react";
import type Lenis from "lenis";
import { motion } from "@/config/motion";
import { useMotion, type MotionEngine } from "./use-motion";

function connectScroll(_root: HTMLElement, engine: MotionEngine) {
  let disconnect: (() => void) | undefined;
  let disposed = false;
  void import("lenis").then(({ default: Lenis }) => {
    if (disposed) return;
    const lenis = new Lenis({
      autoRaf: false,
      lerp: motion.scrollLerp,
      syncTouch: false,
      smoothKeyboard: false,
      anchors: false,
      stopInertiaOnNavigate: true,
    });
    disconnect = driveScroll(lenis, engine);
  });
  return () => {
    disposed = true;
    disconnect?.();
  };
}

function driveScroll(lenis: Lenis, { gsap, ScrollTrigger }: MotionEngine) {
  // Accumulate active frame time only, so an idle interval cannot jump the next gesture.
  let clock = 0;
  let ticking = false;
  function tick(_time: number, delta: number) {
    clock += Math.min(delta, 50);
    lenis.raf(clock);
    if (lenis.isScrolling !== "smooth") {
      gsap.ticker.remove(tick);
      ticking = false;
    }
  }
  const wake = lenis.on("virtual-scroll", () => {
    if (ticking) return;
    // Lenis emits before it decides whether to smooth this input.
    queueMicrotask(() => {
      if (ticking || lenis.isScrolling !== "smooth") return;
      ticking = true;
      gsap.ticker.add(tick);
    });
  });
  const unsubscribe = lenis.on("scroll", ScrollTrigger.update);

  // Yield to native focus, history and anchor jumps even during a wheel gesture.
  function interrupt() {
    if (lenis.isScrolling === "smooth") lenis.reset();
  }
  const events = ["keydown", "pointerdown", "click", "popstate", "hashchange"] as const;
  for (const event of events) window.addEventListener(event, interrupt, true);
  return () => {
    for (const event of events) window.removeEventListener(event, interrupt, true);
    gsap.ticker.remove(tick);
    wake();
    unsubscribe();
    lenis.destroy();
  };
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const root = useMotion<HTMLElement>(null, connectScroll);
  return <main id="main" tabIndex={-1} ref={root}>{children}</main>;
}
