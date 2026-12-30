import Link from "next/link";
import { projects } from "@/content/projects";
import { MotionSection } from "./motion/motion-section";
import { ProjectStack } from "./selected-projects";

export function Skills() {
  return (
    <MotionSection id="skills" tabIndex={-1} aria-labelledby="skills-heading" className="border-t border-line">
      <h2 id="skills-heading" className="mb-9 text-4xl font-extrabold tracking-tight sm:text-6xl">
        Skills in practice<span className="text-amber">.</span>
      </h2>
      <div className="divide-y divide-line border-y border-line">
        {projects.flatMap(({ skills, title, slug }) =>
          skills.map(({ area, tools, example }) => (
            <div key={area} data-reveal-group className="grid items-start gap-4 py-7 md:grid-cols-[1fr_1.4fr_auto] md:gap-8">
              <h3 data-reveal className="text-2xl font-bold tracking-tight">{area}</h3>
              <div data-reveal className="space-y-4">
                <p className="leading-relaxed text-muted">{example}</p>
                <ProjectStack stack={tools} />
              </div>
              <Link data-reveal href={`/projects/${slug}`} prefetch={false}
                className="inline-flex min-h-11 items-center gap-2 justify-self-start text-sm font-bold text-amber hover:underline">
                {title} <span aria-hidden="true">→</span>
              </Link>
            </div>
          )),
        )}
      </div>
    </MotionSection>
  );
}
