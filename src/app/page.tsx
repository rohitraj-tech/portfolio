import { Hero } from "@/components/hero";
import { SelectedProjects } from "@/components/selected-projects";
import { siteConfig } from "@/config/site";
import { pageMetadata, siteOrigin } from "@/config/seo";
import { homeContent } from "@/content/home";

export const metadata = pageMetadata(
  "/",
  `${siteConfig.title} | ${homeContent.role}`,
  "Explore Rohit Raj’s software projects, including ResumeLens AI and the SketchBoard browser whiteboard.",
);

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.title,
  jobTitle: homeContent.role,
  url: siteOrigin ? `${siteOrigin}/` : undefined,
  sameAs: siteConfig.navigation.map(({ href }) => href),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <SelectedProjects />
    </>
  );
}
