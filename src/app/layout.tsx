import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { PageLayout } from "@/components/layout/page-layout";
import { siteConfig } from "@/config/site";
import "./globals.css";

const manrope = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: siteConfig.title,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={siteConfig.language} className={manrope.variable}>
      <body className="min-h-dvh antialiased">
        <PageLayout>{children}</PageLayout>
      </body>
    </html>
  );
}
