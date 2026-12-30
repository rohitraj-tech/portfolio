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
    <Card data-reveal className="relative isolate grid overflow-hidden p-0! hover:border-amber"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse" && !event.currentTarget.contains(document.activeElement)) setOpen(false);
      }}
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
      <button ref={toggle} type="button" aria-expanded={open} aria-controls={slug}
        aria-label={`${open ? "Hide" : "Show"} ${title} details`}
        onClick={() => setOpen(!open)}
        className="absolute inset-0 z-10 cursor-pointer text-left focus-visible:-outline-offset-4">
        <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-linear-to-t from-graphite via-graphite/95 to-transparent px-6 pt-20 pb-6">
          <span className="text-xl font-extrabold tracking-tight sm:text-2xl">{title}</span>
          <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-amber text-2xl text-graphite">↑</span>
        </span>
      </button>
      <div id={slug}
        className={`relative z-20 flex min-h-88 flex-col justify-end gap-4 border-t-2 border-amber bg-graphite/95 p-6 motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out ${open ? "translate-y-0" : "pointer-events-none translate-y-full"}`}>
        <h3 className="flex items-center justify-between text-xl font-extrabold tracking-tight sm:text-2xl">
          {title}
          <button type="button" tabIndex={open ? 0 : -1} aria-label="Close details"
            onClick={() => { toggle.current?.focus(); setOpen(false); }}
            className="size-11 shrink-0 cursor-pointer text-amber">×</button>
        </h3>
        <p className="leading-relaxed text-muted">{description}</p>
        {children}
        <Link href={`/projects/${slug}`} prefetch={false} onFocus={() => setOpen(true)}
          className="mt-2 flex min-h-11 items-center justify-between border-t border-line pt-3 font-bold text-amber hover:underline">
          View Case Study <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </Card>
  );
}
