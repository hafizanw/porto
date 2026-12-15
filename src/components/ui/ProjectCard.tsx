import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/portfolio";
import ProjectDetails from "./ProjectDetails";

export default function ProjectCard({ project }: { project: Project }) {
  const { title, slug, image, placeholder, category, description, technologies, repository, demo } = project;
  const stack = technologies.join(" · ");
  const links = (
    <>
      {repository && /^https:\/\/github\.com\/[\w-]+\/[\w.-]+\/?$/.test(repository) && (
        <a className="project-link" href={repository} aria-label={`${title} on GitHub`}>
          GitHub <ArrowUpRight size={16} aria-hidden />
        </a>
      )}
      {demo?.startsWith("https://") && URL.canParse(demo) && (
        <a className="project-link" href={demo} aria-label={`Live demo of ${title}`}>
          Live demo <ArrowUpRight size={16} aria-hidden />
        </a>
      )}
    </>
  );

  return (
    <article aria-labelledby={slug} className="relative flex flex-col">
      <div className="relative aspect-[2/1] overflow-hidden rounded-lg border border-border bg-surface">
        <Image
          src={image || placeholder}
          alt={image ? `${title} screenshot` : ""}
          fill
          sizes="(min-width: 1364px) 576px, (min-width: 768px) 44vw, 88vw"
          className={image ? "object-cover" : "object-contain dark:invert"}
        />
      </div>
      <p className="mt-5 text-sm font-medium text-muted">{category}</p>
      <h3 id={slug} className="mt-1.5 text-2xl leading-tight font-semibold tracking-[-0.04em] lg:text-[1.75rem]">
        {title}
      </h3>
      <p className="mt-3 leading-relaxed text-foreground/75">{description}</p>
      <p className="mt-4 mb-2 text-sm leading-6 text-muted">{stack}</p>
      <div className="mt-auto flex flex-wrap items-center gap-x-6">
        <ProjectDetails title={title} slug={slug}>
          {image && (
            <div className="relative aspect-video">
              <Image src={image} alt={`${title} screenshot`} fill sizes="(min-width: 640px) 512px, 88vw" className="object-contain" />
            </div>
          )}
          <p className="leading-relaxed text-foreground/80">{project.detail}</p>
          <div>
            <h4 className="font-semibold">Technologies</h4>
            <p className="mt-1 text-sm leading-6 text-foreground/75">{stack}</p>
          </div>
          <div className="flex flex-wrap gap-x-6 empty:hidden">{links}</div>
        </ProjectDetails>
        {links}
      </div>
    </article>
  );
}
