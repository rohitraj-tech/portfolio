import Image from "next/image";
import Link from "next/link";
import { projects, type Project } from "@/content/projects";
import { Card } from "./ui/card";
import { Section } from "./ui/section";
import { ProjectReveal } from "./project-reveal";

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
  return (
    <Section id="projects" tabIndex={-1} aria-labelledby="projects-heading" className="border-t border-line">
      <h2 id="projects-heading" className="mb-9 text-4xl font-extrabold tracking-tight sm:text-6xl">
        Selected Projects<span className="text-amber">.</span>
      </h2>
      <ProjectReveal>
        {projects.map(({ slug, title, description, stack, screenshot }) => (
          <Link key={slug} href={`/projects/${slug}`} className="group rounded-panel">
            <Card className="flex h-full flex-col gap-6 overflow-hidden p-0!">
              {screenshot && (
                <div className="relative aspect-[5/3] overflow-hidden border-b border-line bg-graphite">
                  <Image
                    src={screenshot.image}
                    alt={screenshot.alt}
                    fill
                    sizes="(min-width: 1152px) 570px, (min-width: 768px) 50vw, 92vw"
                    className="object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-[1.025]"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col gap-4 px-6 pb-7 first:pt-6">
                <h3 className="flex items-center justify-between text-2xl font-bold tracking-tight sm:text-3xl">
                  {title}<span aria-hidden="true" className="text-amber">↗</span>
                </h3>
                <p className="mb-auto leading-relaxed text-muted">{description}</p>
                <ProjectStack stack={stack} />
                <span className="text-sm font-bold text-amber group-hover:underline">Read case study</span>
              </div>
            </Card>
          </Link>
        ))}
      </ProjectReveal>
    </Section>
  );
}
