"use client";

import { useImperativeHandle, type Ref } from "react";
import { motion } from "@/config/motion";
import { useMotion, type MotionEngine } from "./use-motion";

function magnetic(element: HTMLElement, { gsap }: MotionEngine) {
  const options = { duration: 0.4, ease: motion.ease };
  const x = gsap.quickTo(element, "x", options);
  const y = gsap.quickTo(element, "y", options);
  const distance = (delta: number) =>
    gsap.utils.clamp(-motion.magneticLimit, motion.magneticLimit, delta * motion.magneticStrength);

  function move(event: PointerEvent) {
    if (event.pointerType !== "mouse" || element.matches(":disabled")) return;
    const bounds = element.getBoundingClientRect();
    x(distance(event.clientX - bounds.left - bounds.width / 2));
    y(distance(event.clientY - bounds.top - bounds.height / 2));
  }

  function reset() {
    x(0);
    y(0);
  }

  element.addEventListener("pointermove", move);
  element.addEventListener("pointerleave", reset);
  element.addEventListener("blur", reset);
  return () => {
    element.removeEventListener("pointermove", move);
    element.removeEventListener("pointerleave", reset);
    element.removeEventListener("blur", reset);
  };
}

export function useMagnetic<T extends HTMLElement>(ref: Ref<T> | undefined) {
  const local = useMotion<T>(null, magnetic);
  useImperativeHandle(ref, () => local.current!);
  return local;
}
