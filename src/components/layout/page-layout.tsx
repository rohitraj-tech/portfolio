import type { ReactNode } from "react";

export function PageLayout({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto min-h-dvh max-w-5xl px-6 py-12 sm:px-8">
      {children}
    </main>
  );
}
