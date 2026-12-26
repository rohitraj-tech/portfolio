import type { ReactNode } from "react";
import { Navigation } from "./navigation";

export function PageLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navigation />
      <main>{children}</main>
    </>
  );
}
