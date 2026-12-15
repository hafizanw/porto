import ProjectCard from "@/components/ui/ProjectCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/data/portfolio";

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="wrapper border-t border-border py-14 md:py-20 lg:py-24"
    >
      <SectionHeading id="projects-heading">Featured Projects</SectionHeading>
      <div className="mt-9 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:mt-12 lg:gap-x-12 lg:gap-y-16">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
