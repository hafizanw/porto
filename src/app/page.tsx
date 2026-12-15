import { X } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import { experience, profile, projects } from "@/data/portfolio";

const previews = {
  About: [profile.about[0]],
  Experience: experience.map(({ position, company }) => `${position} at ${company}`),
  Projects: projects.map(({ title, category }) => `${title} — ${category}`),
};

export default function Home() {
  return (
    <>
      <Navbar email={profile.email} />
      <Hero />
      {Object.entries(previews).map(([title, lines]) => (
        <dialog
          key={title}
          id={`${title}-preview`}
          aria-labelledby={`${title}-title`}
          className="m-auto w-[90%] max-w-lg space-y-4 rounded-lg border border-border bg-background p-6 text-foreground backdrop:bg-black/40"
        >
          <form method="dialog" className="flex items-center justify-between">
            <h2 id={`${title}-title`} className="text-2xl font-semibold tracking-tight">{title}</h2>
            <button aria-label="Close" className="grid size-11 place-items-center"><X /></button>
          </form>
          {lines.map((line) => <p key={line}>{line}</p>)}
        </dialog>
      ))}
    </>
  );
}
