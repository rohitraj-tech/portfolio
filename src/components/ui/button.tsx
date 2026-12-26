import type { ComponentProps, ReactNode } from "react";

const base = "inline-flex min-h-11 cursor-pointer items-center justify-center gap-3 rounded-control px-5 text-sm font-bold transition-colors";
const primary = "bg-amber text-graphite hover:bg-highlight";

export function ButtonLink({ secondary, ...props }: ComponentProps<"a"> & { secondary?: boolean; children: ReactNode }) {
  const style = secondary ? "border border-muted text-ink hover:border-amber hover:text-amber" : primary;
  return <a {...props} className={`${base} ${style} ${props.className ?? ""}`} />;
}

export function Button({ type = "button", children, className = "", ...props }: ComponentProps<"button">) {
  return (
    <button
      {...props}
      type={type}
      className={`${base} ${primary} disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      {children}
    </button>
  );
}
