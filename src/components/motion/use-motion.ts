"use client";

import { useLayoutEffect, useRef } from "react";
import { motion } from "@/config/motion";

export type MotionEngine = typeof import("./runtime");
type Setup<T> = (root: T, engine: MotionEngine) => void | (() => void);

function limitedDevice() {
  const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  return device.connection?.saveData || (device.deviceMemory ?? 8) <= 2 || device.hardwareConcurrency <= 2;
}

// Separate media scopes keep the entrance timeline intact when the viewport crosses a breakpoint.
export function useMotion<T extends HTMLElement>(setup: Setup<T> | null, desktop?: Setup<T>) {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root || limitedDevice()) return;
    const preference = window.matchMedia(setup ? motion.enabled : motion.desktop);
    let media: ReturnType<MotionEngine["gsap"]["matchMedia"]> | undefined;
    let disposed = false;

    async function load() {
      if (!preference.matches || media) return;
      const engine = await import("./runtime");
      if (disposed || !root || !preference.matches || media) return;
      media = engine.gsap.matchMedia(root);
      if (setup) media.add(motion.enabled, () => setup(root, engine));
      if (desktop) media.add(motion.desktop, () => desktop(root, engine));
      preference.removeEventListener("change", load);
    }

    preference.addEventListener("change", load);
    void load();
    return () => {
      disposed = true;
      preference.removeEventListener("change", load);
      media?.revert();
    };
  }, [setup, desktop]);

  return ref;
}
