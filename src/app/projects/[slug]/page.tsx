import { ProjectGallery } from "@/components/project-gallery";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/config/seo";
import { siteConfig } from "@/config/site";
import { ProjectStack } from "@/components/selected-projects";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MotionSection } from "@/components/motion/motion-section";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject(params: Props["params"]) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: Props) {
  const project = await getProject(params);
  return pageMetadata(`/projects/${project.slug}`, `${project.title} | ${siteConfig.title}`, project.description);
}

export default async function ProjectPage({ params }: Props) {
  const project = await getProject(params);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <MotionSection className="py-12!">
      <Link href="/#projects" className="inline-flex min-h-11 items-center text-sm font-bold text-amber hover:underline">
        ← Selected Projects
      </Link>
      <div data-reveal-group>
        <h1 data-reveal className="mt-6 text-4xl font-extrabold tracking-tight sm:text-7xl">{project.title}</h1>
        <p data-reveal className="my-6 max-w-2xl text-xl leading-relaxed text-muted">{project.description}</p>
        <div data-reveal><ProjectStack stack={project.stack} /></div>
      </div>
      <div className="my-8 flex flex-wrap gap-4">
        {project.github && <ButtonLink href={project.github}>GitHub ↗</ButtonLink>}
        {project.demo && <ButtonLink secondary href={project.demo}>Live demo ↗</ButtonLink>}
      </div>
      {project.screenshots[0] && (
        <ProjectGallery key={project.slug} screenshots={[project.screenshots[0], ...project.screenshots.slice(1)]} />
      )}
      <div data-reveal-group className="mt-10 grid gap-8 md:grid-cols-[1.4fr_1fr]">
        <div data-reveal className="space-y-4 leading-relaxed text-muted">
          <h2 className="text-2xl font-bold text-ink">The challenge</h2>
          <p>{project.challenge}</p>
          <h2 className="text-2xl font-bold text-ink">The approach</h2>
          <p>{project.approach}</p>
        </div>
        <Card data-reveal>
          <h2 className="mb-4 text-2xl font-bold">Key features</h2>
          <ul className="list-disc space-y-3 pl-5 leading-relaxed text-muted marker:text-amber">
            {project.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
        </Card>
      </div>
      {project.evidence && <div data-reveal-group className="my-12 border-y border-line py-9">
        <p data-reveal className="mb-3 text-sm font-bold tracking-widest text-amber uppercase">Local testing</p>
        <h2 data-reveal className="text-2xl font-bold">{project.evidence.title}</h2>
        <p data-reveal className="mt-4 max-w-3xl leading-relaxed text-muted">{project.evidence.summary}</p>
        <a href={project.evidence.report} className="mt-3 inline-flex min-h-11 items-center text-sm font-bold text-amber hover:underline">
          Read the test report ↗
        </a>
      </div>}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-5">
        {next !== project && (
          <Link href={`/projects/${next.slug}`} className="group flex flex-col gap-1">
            <span className="text-sm text-muted">Next project</span>
            <span className="text-3xl font-bold group-hover:text-amber">{next.title} →</span>
          </Link>
        )}
        <ButtonLink secondary href="/#contact">Contact me</ButtonLink>
      </div>
    </MotionSection>
  );
}
