import type { ComponentProps } from "react";

export function Button({ type = "button", children, className = "", ...props }: ComponentProps<"button">) {
  return (
    <button
      {...props}
      type={type}
      className={`inline-flex min-h-11 cursor-pointer items-center justify-center gap-3 rounded-control bg-amber px-5 text-sm font-bold text-graphite transition-colors hover:bg-highlight disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      {children}
    </button>
  );
}
