import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { research } from "@/data/portfolio";

export default function Research() {
  const { title, description, metrics, verifiedPublicationUrl } = research;

  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="wrapper border-t border-border py-14 md:py-20 lg:py-24"
    >
      <SectionHeading id="research-heading">Research &amp; Publications</SectionHeading>
      <article className="mt-9 grid gap-7 lg:mt-12 lg:grid-cols-[3fr_2fr] lg:gap-16 xl:gap-24">
        <div>
          <h3 lang="id" className="text-xl leading-snug font-semibold tracking-[-0.035em] text-pretty md:text-2xl">
            {title}
          </h3>
          <p className="mt-5 max-w-[65ch] leading-relaxed text-foreground/75 lg:text-lg">
            {description}
          </p>
          {verifiedPublicationUrl?.startsWith("https://") && URL.canParse(verifiedPublicationUrl) && (
            <a
              href={verifiedPublicationUrl}
              className="mt-4 inline-flex min-h-11 items-center gap-2 font-medium underline-offset-4 hover:underline"
            >
              View publication <ArrowUpRight size={17} aria-hidden />
            </a>
          )}
        </div>
        <dl className="self-start divide-y divide-border">
          {metrics.map(({ label, value }) => (
            <div key={label} className="flex items-center justify-between gap-5 py-4 first:pt-0 last:pb-0">
              <dt className="text-sm text-foreground/75 sm:text-base">{label}</dt>
              <dd className="text-xl font-semibold tracking-tight tabular-nums sm:text-2xl">{value}</dd>
            </div>
          ))}
        </dl>
      </article>
    </section>
  );
}
