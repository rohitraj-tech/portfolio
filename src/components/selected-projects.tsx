import Link from "next/link";
import { ProjectCard } from "./project-card";
import { projects, type Project } from "@/content/projects";
import { MotionSection } from "./motion/motion-section";

export function ProjectStack({ stack }: { stack: Project["stack"] }) {
  return (
    <ul aria-label="Technology stack" className="flex flex-wrap gap-2">
      {stack.map((tool) => (
        <li key={tool} className="rounded-control border border-line px-2.5 py-1 text-xs text-muted">
          {tool}
        </li>
      ))}
    </ul>
  );
}

export function SelectedProjects() {
  const featured = projects.slice(0, 4);
  const other = projects.slice(4);

  return (
    <MotionSection id="projects" tabIndex={-1} aria-labelledby="projects-heading" className="border-t border-line">
      <div data-reveal-group>
        <h2 id="projects-heading" data-reveal className="mb-9 text-4xl font-extrabold tracking-tight sm:text-6xl">
          Selected Projects<span className="text-amber">.</span>
        </h2>
      </div>
      <div data-reveal-group className="grid gap-5 md:grid-cols-[1.2fr_1fr]">
        {featured.map((project) => (
          <ProjectCard key={project.slug} project={project}>
            <ProjectStack stack={project.stack} />
          </ProjectCard>
        ))}
      </div>
      <details className="group mt-8">
        <summary className="mx-auto flex min-h-12 w-fit cursor-pointer items-center gap-3 rounded-control border border-line px-5 text-sm font-bold text-amber transition-colors hover:border-amber [&::-webkit-details-marker]:hidden">
          <span className="group-open:hidden">View Other Projects</span>
          <span className="hidden group-open:inline">Hide Other Projects</span>
          <span className="text-muted">({other.length})</span>
          <span aria-hidden="true" className="text-xl group-open:rotate-45">+</span>
        </summary>
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {other.map(({ slug, title, description }) => (
            <li key={slug}>
              <Link href={`/projects/${slug}`} prefetch={false}
                className="group/row grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 py-4 hover:text-amber md:grid-cols-[1fr_2fr_auto]">
                <span className="font-bold">{title}</span>
                <span className="col-start-1 text-sm leading-relaxed text-muted md:col-start-2">{description}</span>
                <span aria-hidden="true" className="col-start-2 row-start-1 text-lg text-amber md:col-start-3">↗</span>
              </Link>
            </li>
          ))}
        </ul>
      </details>
    </MotionSection>
  );
}
