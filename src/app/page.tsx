import { Hero } from "@/components/hero";
import { SelectedProjects } from "@/components/selected-projects";
import { Skills } from "@/components/skills";
import { CopyEmail } from "@/components/copy-email";
import { siteConfig } from "@/config/site";
import { pageMetadata, siteOrigin } from "@/config/seo";
import { homeContent } from "@/content/home";
import { MotionSection } from "@/components/motion/motion-section";
import { ButtonLink } from "@/components/ui/button";
import { ContactIcon } from "@/components/ui/contact-icon";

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
  sameAs: [...siteConfig.navigation.map(({ href }) => href), siteConfig.contact.instagram],
};

export default function HomePage() {
  const { linkedin, instagram, email } = siteConfig.contact;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <SelectedProjects />
      <Skills />
      <MotionSection id="about" tabIndex={-1} aria-labelledby="about-heading" className="border-t border-line">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr]">
          <div data-reveal-group className="space-y-5">
            <h2 id="about-heading" data-reveal className="text-4xl font-extrabold tracking-tight sm:text-6xl">
              About Me<span className="text-amber">.</span>
            </h2>
            {homeContent.about.map((paragraph) => (
              <p key={paragraph} data-reveal className="text-lg leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
            <div data-reveal className="border-l-2 border-amber pl-4">
              <h3 className="font-bold">Education</h3>
              <p className="mt-1 text-muted">{homeContent.education}</p>
            </div>
          </div>
          <div id="contact" tabIndex={-1} data-reveal-group className="min-w-0 space-y-5 md:justify-self-end">
            <h2 data-reveal className="text-3xl font-bold tracking-tight">Contact</h2>
            <div data-reveal className="flex max-w-full flex-col items-start gap-3">
              <ButtonLink secondary href={linkedin}><ContactIcon name="linkedin" /> LinkedIn ↗</ButtonLink>
              <ButtonLink secondary href={instagram}><ContactIcon name="instagram" /> Instagram ↗</ButtonLink>
              <ButtonLink secondary href={`mailto:${email}`} className="max-w-full break-all"><ContactIcon name="email" /> {email}</ButtonLink>
              <CopyEmail />
            </div>
          </div>
        </div>
      </MotionSection>
    </>
  );
}
