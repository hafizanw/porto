import SectionHeading from "@/components/ui/SectionHeading";
import { experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="wrapper grid gap-9 border-t border-border py-14 md:grid-cols-[2fr_3fr] md:gap-12 md:py-20 lg:py-24"
    >
      <SectionHeading id="experience-heading">Professional Experience</SectionHeading>
      <ol className="ml-1">
        {experience.map(({ position, company, period, responsibilities }) => (
          <li
            key={position}
            className="relative pb-12 pl-6 last:pb-0 before:absolute before:top-2.5 before:-bottom-2.5 before:left-0 before:w-px before:bg-border last:before:hidden sm:pl-8"
          >
            <p className="text-sm font-medium text-muted tabular-nums">
              <span aria-hidden className="absolute top-1.5 -left-1 size-2.25 rounded-full bg-foreground" />
              {period}
            </p>
            <h3 className="mt-3 text-xl leading-tight font-semibold tracking-[-0.035em] text-balance lg:text-2xl">
              {position}
            </h3>
            <p className="mt-1.5 font-medium tracking-tight lg:text-lg">{company}</p>
            <ul className="mt-5 max-w-[65ch] list-disc space-y-2 pl-5 leading-relaxed text-foreground/75 marker:text-muted">
              {responsibilities.map((task) => (
                <li key={task} className="pl-1">{task}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
