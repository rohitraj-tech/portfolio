import { Hero } from "@/components/hero";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Section id="projects" tabIndex={-1} className="border-t border-line">
        <h2 className="mb-8 text-4xl font-bold tracking-tight">Projects</h2>
        {siteConfig.projects.map(({ label, href }) => (
          <a key={href} href={href} className="flex justify-between border-b border-line py-5 text-xl font-semibold hover:text-amber">
            {label} <span aria-hidden="true">↗</span>
          </a>
        ))}
      </Section>
    </>
  );
}
