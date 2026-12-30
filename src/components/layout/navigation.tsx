"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";

export function Navigation() {
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (!nav.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-graphite">
      <a href="#main" className="absolute left-4 top-4 z-10 -translate-y-24 rounded-control bg-amber px-5 py-3 font-bold text-graphite focus:translate-y-0">
        Skip to content
      </a>
      <Container>
        <nav
          ref={nav}
          aria-label="Main"
          className="flex h-(--nav-height) items-center justify-between"
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape" && open) {
              setOpen(false);
              toggle.current?.focus();
            }
          }}
        >
          <Link href="/#overview" className="flex items-center gap-3 text-lg font-extrabold tracking-tight" onClick={() => setOpen(false)}>
            <span aria-hidden="true" className="flex -skew-x-18 gap-1">
              <span className="h-6 w-2 bg-amber" />
              <span className="h-6 w-2 bg-amber" />
            </span>
            {siteConfig.title}
          </Link>
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="navigation-links"
            className="min-h-11 cursor-pointer text-sm font-bold text-amber md:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <ul
            id="navigation-links"
            className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-var(--nav-height))] flex-col overflow-y-auto border-b border-line bg-graphite px-(--gutter) py-3 shadow-panel md:static md:flex md:max-h-none md:flex-row md:items-center md:gap-5 md:overflow-visible md:border-0 md:p-0 md:shadow-none lg:gap-8`}
          >
            {siteConfig.sections.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} onClick={() => setOpen(false)} className="flex min-h-11 items-center text-sm font-bold transition-colors hover:text-amber">
                  {label}
                </Link>
              </li>
            ))}
            {siteConfig.navigation.map(({ href, label }) => (
              <li key={href}>
                <a href={href} onClick={() => setOpen(false)} className="flex min-h-11 items-center gap-1 text-sm font-semibold text-muted transition-colors hover:text-amber">
                  {label} <span aria-hidden="true" className="text-amber">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
