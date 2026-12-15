import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/data/portfolio";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="wrapper grid gap-7 border-t border-border py-14 md:grid-cols-[2fr_3fr] md:gap-12 md:py-20 lg:py-24"
    >
      <SectionHeading id="about-heading">A little about myself.</SectionHeading>
      <div className="max-w-[65ch] space-y-5 text-base leading-relaxed tracking-[-0.012em] text-foreground/75 lg:text-lg">
        {profile.about.map((paragraph) => (
          <p key={paragraph} className="first:text-lg first:font-medium first:text-foreground lg:first:text-xl">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}
