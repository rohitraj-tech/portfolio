"use client";

import { motion } from "@/config/motion";
import { useMotion, type MotionEngine } from "./motion/use-motion";
import { siteConfig } from "@/config/site";
import { homeContent } from "@/content/home";
import { Section } from "./ui/section";
import { PageTitle } from "./ui/page-title";
import { ButtonLink } from "./ui/button";

function revealHero(root: HTMLDivElement, { gsap }: MotionEngine) {
  if (root.getBoundingClientRect().bottom <= 0) return;
  gsap.from(root.querySelectorAll("[data-reveal]"), {
    yPercent: 110,
    duration: motion.revealDuration,
    stagger: motion.stagger,
    ease: motion.ease,
    clearProps: "transform",
  });
}

function heroDepth(root: HTMLDivElement, { gsap }: MotionEngine) {
  const layer = root.querySelector(".hero-orbit");
  if (!layer) return;
  const moveX = gsap.quickTo(layer, "x", { duration: 0.8, ease: motion.ease });
  const moveY = gsap.quickTo(layer, "y", { duration: 0.8, ease: motion.ease });

  // Keep the scroll transform on a separate layer from pointer movement.
  gsap.to(layer.parentElement, {
    yPercent: 12,
    ease: "none",
    scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
  });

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
}

export function Hero() {
  const scene = useMotion(revealHero, heroDepth);

  return (
    <Section id="overview" className="hero relative isolate grid overflow-hidden">
      <div ref={scene} className="flex h-full flex-col justify-between">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="hero-orbit" />
        </div>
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
            <span className="inline-flex min-h-11 items-center rounded-control border border-line px-5 text-sm font-bold text-muted">
              {homeContent.resume}
            </span>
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
