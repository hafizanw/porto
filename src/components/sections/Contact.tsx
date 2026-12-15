import { Mail } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import SocialLinks from "@/components/ui/SocialLinks";
import { profile } from "@/data/portfolio";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="wrapper flex flex-col items-center gap-5 border-t border-border py-20 text-center md:py-28 lg:py-32"
    >
      <SectionHeading id="contact-heading">Let&apos;s work together.</SectionHeading>
      <p className="max-w-[46ch] leading-relaxed text-balance text-foreground/75 lg:text-lg">
        Have a project in mind, an opportunity, or simply want to connect? Feel free to reach out.
      </p>
      <a
        href={`mailto:${profile.email}`}
        className="mt-3 inline-flex min-h-12 max-w-full items-center gap-3 rounded-md bg-foreground px-4 py-3 text-sm font-medium text-background hover:opacity-85 sm:px-6 sm:text-base"
      >
        <Mail size={19} aria-hidden className="shrink-0" />
        <span className="wrap-anywhere">{profile.email}</span>
      </a>
      <SocialLinks placement="contact" />
    </section>
  );
}
