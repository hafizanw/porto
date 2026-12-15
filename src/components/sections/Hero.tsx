import Image from "next/image";
import { ArrowUpRight, Download, MapPin } from "lucide-react";
import SocialLinks from "@/components/ui/SocialLinks";
import { profile } from "@/data/portfolio";

export default function Hero() {
  return (
    <section id="home" className="wrapper hero grid items-center gap-10 py-12 md:grid-cols-[53%_47%] md:gap-0 md:pt-20 md:pb-[14vh]">
      <div>
        <p className="flex items-center gap-3 text-lg font-medium tracking-tight md:text-xl">
          <span className="h-px w-9 bg-current" /> Hello, I&apos;m
        </p>
        <h1 className="mt-4 text-[clamp(2.5rem,13.6vw,5rem)] leading-[1.04] font-bold tracking-[-0.055em] md:text-[clamp(3.25rem,7.35vw,6.5rem)]">
          {profile.name}.
        </h1>
        <p className="mt-4 text-[clamp(1.125rem,5vw,1.65rem)] leading-snug font-semibold tracking-[-0.04em] text-balance md:text-[clamp(1.125rem,2.1vw,1.875rem)] md:leading-tight">
          {profile.role}
        </p>
        <p className="mt-6 max-w-[26em] text-base leading-relaxed tracking-[-0.012em] text-muted lg:text-lg">
          {profile.introduction}
        </p>
        <p className="mt-5 flex items-center gap-2 text-sm tracking-tight text-muted lg:text-base">
          <MapPin size={17} aria-hidden /> Based in {profile.location}.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-2 min-[420px]:gap-3 lg:mt-11">
          <a href="#projects" className="flex min-h-12 items-center gap-4 rounded-md bg-foreground px-5 text-[0.9375rem] font-medium text-background hover:opacity-85">
            View My Work <ArrowUpRight size={18} aria-hidden />
          </a>
          {profile.cv && (
            <a href={profile.cv} download className="flex min-h-12 items-center gap-3 rounded-md border border-border px-4 text-sm font-medium hover:bg-surface">
              Download CV <Download size={17} aria-hidden />
            </a>
          )}
          <div className="flex items-center min-[420px]:before:mr-3 min-[420px]:before:ml-2 min-[420px]:before:h-6 min-[420px]:before:w-px min-[420px]:before:bg-border">
            <SocialLinks />
          </div>
        </div>
      </div>
      <Image
        src={profile.photo ?? "/images/merapi.png"}
        alt={profile.photo ? profile.name : ""}
        width={1448}
        height={1086}
        sizes="(min-width: 1360px) 564px, (min-width: 768px) 42vw, 88vw"
        preload
        className={profile.photo
          ? "mx-auto aspect-square w-4/5 max-w-96 rounded-md object-cover grayscale"
          : "w-full max-w-xl justify-self-center contrast-105 mix-blend-multiply dark:invert dark:mix-blend-screen"}
      />
    </section>
  );
}
