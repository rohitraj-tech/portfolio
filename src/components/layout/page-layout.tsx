import type { ReactNode } from "react";
import { Navigation } from "./navigation";
import { SmoothScroll } from "../motion/smooth-scroll";
import { Container } from "../ui/container";
import { siteConfig } from "@/config/site";

export function PageLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navigation />
      <SmoothScroll>{children}</SmoothScroll>
      <footer className="border-t border-line bg-graphite">
        <Container>
          <div className="flex items-center justify-between py-5 text-sm">
            <span className="text-muted">© {siteConfig.title}</span>
            <a href="#main" className="inline-flex min-h-11 items-center gap-2 font-bold text-amber hover:underline">
              Back to top <span aria-hidden="true">↑</span>
            </a>
          </div>
        </Container>
      </footer>
    </>
  );
}
