"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "@/config/motion";

type Setup<T> = (root: T) => void | (() => void);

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
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(root);
    if (setup) media.add(motion.enabled, () => setup(root));
    if (desktop) media.add(motion.desktop, () => desktop(root));
    return () => media.revert();
  }, [setup, desktop]);

  return ref;
}
