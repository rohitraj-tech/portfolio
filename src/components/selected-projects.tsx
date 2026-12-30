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
  return (
    <MotionSection id="projects" tabIndex={-1} aria-labelledby="projects-heading" className="border-t border-line">
      <div data-reveal-group>
        <h2 id="projects-heading" data-reveal className="mb-9 text-4xl font-extrabold tracking-tight sm:text-6xl">
          Selected Projects<span className="text-amber">.</span>
        </h2>
      </div>
      <div data-reveal-group className="grid gap-5 md:grid-cols-[1.2fr_1fr]">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project}>
            <ProjectStack stack={project.stack} />
          </ProjectCard>
        ))}
      </div>
    </MotionSection>
  );
}
