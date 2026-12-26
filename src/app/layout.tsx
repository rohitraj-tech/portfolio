import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PageLayout } from "@/components/layout/page-layout";
import { siteConfig } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  title: siteConfig.title,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={siteConfig.language}>
      <body className="bg-white text-neutral-950 antialiased">
        <PageLayout>{children}</PageLayout>
      </body>
    </html>
  );
}
