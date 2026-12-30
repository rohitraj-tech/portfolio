"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";

export function CopyEmail() {
  const [feedback, setFeedback] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.email);
      setFeedback("Email copied");
    } catch {
      setFeedback("Select the address above to copy it manually.");
    }
  }

  return (
    <div className="flex max-w-xs items-center gap-3 text-sm">
      <button type="button" onClick={copy} onBlur={() => setFeedback("")}
        className="flex min-h-11 shrink-0 cursor-pointer items-center gap-2 font-bold text-amber hover:underline">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="8" y="8" width="13" height="13" rx="2" />
          <path d="M15 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h1" />
        </svg>
        Copy email
      </button>
      <span role="status" className="text-muted">{feedback}</span>
    </div>
  );
}
