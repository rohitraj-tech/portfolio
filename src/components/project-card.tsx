"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import type { Project } from "@/content/projects";
import { Card } from "./ui/card";

export function ProjectCard({ project, children }: { project: Project; children: ReactNode }) {
  const { slug, title, flashcard, screenshots: [shot] } = project;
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
        aria-describedby={open ? undefined : `${slug}-question`}
        onClick={() => setOpen(!open)}
        className="absolute inset-0 cursor-pointer rounded-panel focus-visible:-outline-offset-4">
        <span className="sr-only">{open ? "Back to preview" : "Flip card"}</span>
      </button>
      <div className={`pointer-events-none grid [transform-style:preserve-3d] motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-in-out ${open ? "[transform:rotateY(180deg)]" : ""}`}>
        <div aria-hidden={open} className="relative col-start-1 row-start-1 flex flex-col overflow-hidden rounded-panel [backface-visibility:hidden]">
          {shot && (
            <div data-image-frame className="relative h-44 overflow-hidden sm:h-52">
              <div className="relative h-full">
                <Image src={shot.image} alt={shot.alt} fill
                  sizes="(min-width: 1152px) 570px, (min-width: 768px) 50vw, calc(100vw - 2.5rem)"
                  className="object-cover object-top" />
              </div>
            </div>
          )}
          <div className={`flex flex-1 flex-col gap-4 p-6 sm:p-7 ${shot ? "" : "bg-[radial-gradient(ellipse_at_top_right,#ffb65422,transparent_70%)]"}`}>
            <span className="text-xs font-bold tracking-widest text-amber uppercase">{title}</span>
            <h3 id={`${slug}-question`} className="my-auto text-2xl font-extrabold tracking-tight sm:text-3xl">
              {flashcard.question}
            </h3>
            <span className="mt-4 flex min-h-11 items-end justify-between border-t border-line pt-3 text-sm font-bold text-amber">
              Flip for the answer <span aria-hidden="true" className="text-xl">&#8635;</span>
            </span>
          </div>
        </div>
        <div id={slug} inert={!open}
          className="relative col-start-1 row-start-1 flex min-h-88 flex-col gap-4 rounded-panel border-t-2 border-amber bg-panel bg-[linear-gradient(135deg,#30251b,transparent_55%)] p-6 [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-7">
          <span className="text-xs font-bold tracking-widest text-amber uppercase">{title}</span>
          <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{flashcard.headline}</h3>
          <p className="leading-relaxed text-muted">{flashcard.answer}</p>
          {children}
          <div className="mt-auto flex min-h-11 items-center justify-between gap-3 border-t border-line pt-3 text-sm font-bold text-amber">
            <Link href={`/projects/${slug}`} prefetch={false}
              className="pointer-events-auto inline-flex min-h-11 items-center gap-1 hover:underline">
              View Case Study <span aria-hidden="true">&#8599;</span>
            </Link>
            <span>Flip back <span aria-hidden="true">&#8634;</span></span>
          </div>
        </div>
      </div>
    </Card>
  );
}
