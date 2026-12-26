import type { ComponentProps } from "react";

export function Card({ children, className = "", ...props }: ComponentProps<"div">) {
  return (
    <div {...props} className={`rounded-panel border border-line bg-panel p-(--gutter) shadow-panel transition-colors hover:border-muted ${className}`}>
      {children}
    </div>
  );
}
