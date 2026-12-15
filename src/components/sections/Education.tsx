import { GraduationCap } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { education } from "@/data/portfolio";

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="wrapper grid gap-7 border-t border-border py-12 md:grid-cols-[2fr_3fr] md:items-center md:gap-12 md:py-16"
    >
      <SectionHeading id="education-heading">Education</SectionHeading>
      <div className="flex gap-3">
        <GraduationCap aria-hidden className="size-6 shrink-0 lg:mt-0.5" strokeWidth={1.6} />
        <div>
          <h3 className="text-xl leading-tight font-semibold tracking-[-0.035em] lg:text-2xl">
            {education.institution}
          </h3>
          <p className="mt-1.5 tracking-tight text-foreground/75 lg:text-lg">{education.degree}</p>
        </div>
      </div>
    </section>
  );
}
