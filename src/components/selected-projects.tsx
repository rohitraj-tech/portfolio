import Image from "next/image";
import Link from "next/link";
import { projects, type Project } from "@/content/projects";
import { Card } from "./ui/card";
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
  return (
    <MotionSection id="projects" tabIndex={-1} aria-labelledby="projects-heading" className="border-t border-line">
      <div data-reveal-group>
        <h2 id="projects-heading" data-reveal className="mb-9 text-4xl font-extrabold tracking-tight sm:text-6xl">
          Selected Projects<span className="text-amber">.</span>
        </h2>
      </div>
      <div data-reveal-group className="grid gap-5 md:grid-cols-[1.2fr_1fr]">
        {projects.map(({ slug, title, description, stack, screenshot }) => (
          <Link data-reveal key={slug} href={`/projects/${slug}`} prefetch={false} className="group rounded-panel">
            <Card className="flex h-full flex-col gap-6 overflow-hidden p-0!">
              {screenshot && (
                <div data-image-frame className="aspect-[5/3] overflow-hidden border-b border-line bg-graphite">
                  <div className="relative h-full">
                    <Image
                      src={screenshot.image}
                      alt={screenshot.alt}
                      fill
                      sizes="(min-width: 1152px) 570px, (min-width: 768px) 50vw, calc(100vw - 2.5rem)"
                      className="object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-[1.025]"
                    />
                  </div>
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
      </div>
    </MotionSection>
  );
}
