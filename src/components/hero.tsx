"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { siteConfig } from "@/config/site";
import { homeContent } from "@/content/home";
import { Section } from "./ui/section";
import { PageTitle } from "./ui/page-title";
import { ButtonLink } from "./ui/button";

export function Hero() {
  const scene = useRef<HTMLDivElement>(null);
  const orbit = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = scene.current;
    const layer = orbit.current;
    if (!root || !layer) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(root.querySelectorAll("[data-reveal]"), {
        yPercent: 110,
        duration: 0.95,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
      });

      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      const moveX = gsap.quickTo(layer, "x", { duration: 0.8, ease: "power3.out" });
      const moveY = gsap.quickTo(layer, "y", { duration: 0.8, ease: "power3.out" });

      function move(event: PointerEvent) {
        if (event.pointerType !== "mouse") return;
        moveX((event.clientX / window.innerWidth - 0.5) * 36);
        moveY((event.clientY / window.innerHeight - 0.5) * 24);
      }

      function reset() {
        moveX(0);
        moveY(0);
      }

      root.addEventListener("pointermove", move);
      root.addEventListener("pointerleave", reset);
      return () => {
        root.removeEventListener("pointermove", move);
        root.removeEventListener("pointerleave", reset);
      };
    });
    return () => media.revert();
  }, []);

  return (
    <Section id="overview" className="hero relative isolate grid overflow-hidden">
      <div ref={scene} className="flex h-full flex-col justify-between">
        <div ref={orbit} aria-hidden="true" className="hero-orbit pointer-events-none -z-10" />
        <div className="my-auto py-8">
          <div className="overflow-hidden">
            <p data-reveal className="flex items-center gap-4 text-sm font-bold tracking-[.16em] text-amber uppercase sm:text-base">
              <span className="h-px w-9 bg-amber" />
              {homeContent.role}
            </p>
          </div>
          <div className="mt-4 overflow-hidden">
            <PageTitle>
              <span data-reveal className="block pb-[.12em]">
                {siteConfig.title}<span className="text-amber">.</span>
              </span>
            </PageTitle>
          </div>
          <div className="mt-6 flex flex-wrap gap-4">
            <ButtonLink href="#projects">{homeContent.projects}</ButtonLink>
            <ButtonLink secondary href={siteConfig.resume} download>{homeContent.resume}</ButtonLink>
          </div>
        </div>
        <a href="#projects" aria-label="Scroll to projects" className="group flex min-h-11 items-center gap-3 self-start text-sm text-muted hover:text-amber">
          <span aria-hidden="true" className="h-9 w-5 rounded-full border border-current p-1.5">
            <span className="mx-auto block h-2 w-1 rounded-full bg-amber transition-transform group-hover:translate-y-2" />
          </span>
          Scroll
        </a>
      </div>
    </Section>
  );
}
