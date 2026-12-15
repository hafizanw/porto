import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { techStack } from "@/data/portfolio";

export default function TechStack() {
  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-heading"
      className="wrapper border-t border-border py-14 md:py-20"
    >
      <SectionHeading id="tech-heading">Tech Stack</SectionHeading>
      <div className="mt-9 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
        {Object.entries(techStack).map(([category, technologies]) => (
          <div key={category}>
            <h3 className="border-b border-border pb-4 font-semibold tracking-tight xl:text-lg">
              {category}
            </h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-1">
              {technologies.map(({ name, icon }) => (
                <li
                  key={name}
                  className="flex items-center gap-3 text-sm tracking-tight text-foreground/75 hover:text-foreground sm:text-base"
                >
                  {typeof icon === "string" ? (
                    <Image src={icon} alt="" width={24} height={24} className="size-5 shrink-0 sm:size-6 dark:invert" />
                  ) : (
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-5 shrink-0 sm:size-6">
                      <path d={icon.path} />
                    </svg>
                  )}
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
