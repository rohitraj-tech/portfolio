import type { ReactNode } from "react";
import { Navigation } from "./navigation";
import { SmoothScroll } from "../motion/smooth-scroll";

export function PageLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navigation />
      <SmoothScroll>{children}</SmoothScroll>
    </>
  );
}
