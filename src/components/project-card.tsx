"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import type { Project } from "@/content/projects";
import { Card } from "./ui/card";

export function ProjectCard({ project, children }: { project: Project; children: ReactNode }) {
  const { slug, title, description, screenshots: [shot] } = project;
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <Card data-reveal className="relative isolate grid p-0! [perspective:1200px] hover:border-amber"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          toggle.current?.focus();
          setOpen(false);
        }
      }}
    >
      <button ref={toggle} type="button" aria-expanded={open} aria-controls={slug}
        aria-label={`${open ? "Hide" : "Show"} ${title} details`}
        onClick={() => setOpen(!open)}
        className="absolute inset-0 cursor-pointer rounded-panel focus-visible:-outline-offset-4">
        <span className="sr-only">{open ? "Back to preview" : "Flip card"}</span>
      </button>
      <div className={`pointer-events-none grid [transform-style:preserve-3d] motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-in-out ${open ? "[transform:rotateY(180deg)]" : ""}`}>
        <div aria-hidden="true" className="relative col-start-1 row-start-1 overflow-hidden rounded-panel [backface-visibility:hidden]">
          {shot ? <div data-image-frame className="absolute inset-0 overflow-hidden">
            <div className="relative h-full">
              <Image src={shot.image} alt={shot.alt} fill
                sizes="(min-width: 1152px) 570px, (min-width: 768px) 50vw, calc(100vw - 2.5rem)"
                className="object-cover object-top" />
            </div>
          </div> : (
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,#ffb65422,transparent_70%)] p-6">
              <div className="flex flex-wrap gap-2 text-sm font-semibold text-amber">
                {project.stack.map((tool) => <span key={tool}>{tool}</span>)}
              </div>
              <p className="mt-6 max-w-sm text-xl font-semibold leading-relaxed">{description}</p>
            </div>
          )}
          <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-linear-to-t from-graphite via-graphite/95 to-transparent px-6 pt-20 pb-6">
            <span className="text-xl font-extrabold tracking-tight sm:text-2xl">{title}</span>
            <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-amber text-2xl text-graphite">↻</span>
          </span>
        </div>
        <div id={slug} inert={!open}
          className="relative col-start-1 row-start-1 flex min-h-88 flex-col gap-4 rounded-panel border-t-2 border-amber bg-graphite p-6 [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <h3 className="flex items-center justify-between text-xl font-extrabold tracking-tight sm:text-2xl">
            {title}
            <span aria-hidden="true" className="text-amber">↺</span>
          </h3>
          <p className="leading-relaxed text-muted">{description}</p>
          {children}
          <Link href={`/projects/${slug}`} prefetch={false} tabIndex={open ? 0 : -1}
            className="pointer-events-auto mt-auto flex min-h-11 items-center justify-between border-t border-line pt-3 font-bold text-amber hover:underline">
            View Case Study <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </Card>
  );
}
