"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Project } from "@/content/projects";

export function ProjectGallery({ screenshots }: { screenshots: [Project["screenshots"][number], ...Project["screenshots"]] }) {
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const { image, label, alt } = screenshots[index];

  return (
    <figure className="my-8">
      <div className="relative">
        <div role="group" aria-label="Project screenshots" className="mb-3 flex w-fit gap-1 rounded-control border border-line bg-panel p-1">
          {screenshots.map((shot, i) => (
            <button key={shot.label} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}
              className="min-h-11 cursor-pointer rounded-control px-3 text-sm font-bold text-muted hover:text-ink aria-pressed:bg-amber aria-pressed:text-graphite">
              {shot.label}
            </button>
          ))}
        </div>
        <div className="relative aspect-[8/5] overflow-hidden rounded-panel border border-line bg-panel">
          <Image key={image.src} src={image} alt={alt} fill loading="eager"
            sizes="(min-width: 1152px) 1056px, 92vw" className="object-cover object-top" />
          <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}
            className="group absolute inset-0 flex cursor-zoom-in items-end justify-end p-3 focus-visible:-outline-offset-4">
            <span className="flex min-h-11 items-center gap-2 rounded-control border border-line bg-graphite px-3 text-sm font-bold text-amber transition-colors group-hover:border-amber">
              Expand screenshot <span aria-hidden="true">⤢</span>
            </span>
          </button>
        </div>
      </div>
      <figcaption className="mt-3 text-sm leading-relaxed text-muted" aria-live="polite">{alt}</figcaption>
      <dialog ref={dialog} aria-labelledby="preview-title" data-lenis-prevent onClose={() => setZoomed(false)}
        className="fixed inset-0 m-auto h-[94dvh] max-h-none w-[96vw] max-w-none rounded-panel border border-line bg-graphite text-ink backdrop:bg-black/85 open:flex open:flex-col">
        <div className="flex flex-wrap items-center gap-x-4 border-b border-line px-4 py-2 text-sm font-bold">
          <h2 id="preview-title" className="mr-auto">{label}</h2>
          <button type="button" className="min-h-11 cursor-pointer text-amber" onClick={() => setZoomed(!zoomed)}>
            {zoomed ? "Fit image" : "Actual size"}
          </button>
          <button type="button" className="min-h-11 cursor-pointer" onClick={() => dialog.current?.close()}>
            Close <span aria-hidden="true">×</span>
          </button>
        </div>
        <div key={String(zoomed)} tabIndex={0} role="region" aria-label="Screenshot" className="flex-1 overflow-auto overscroll-contain focus-visible:-outline-offset-4">
          <Image src={image} alt={alt} unoptimized className={zoomed ? "mx-auto w-auto max-w-none" : "size-full object-contain"} />
        </div>
      </dialog>
    </figure>
  );
}
