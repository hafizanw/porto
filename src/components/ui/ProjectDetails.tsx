"use client";

import { useRef, type ReactNode } from "react";
import { ArrowUpRight, X } from "lucide-react";

interface ProjectDetailsProps {
  title: string;
  slug: string;
  children: ReactNode;
}

export default function ProjectDetails({ title, slug, children }: ProjectDetailsProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`View details for ${title}`}
        onClick={() => dialog.current?.showModal()}
        className="project-link after:absolute after:inset-0"
      >
        View details <ArrowUpRight size={17} aria-hidden />
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={`${slug}-details`}
        className="m-auto max-h-[88dvh] w-[90%] max-w-xl space-y-5 overflow-y-auto overscroll-contain rounded-lg border border-border bg-background p-6 text-foreground backdrop:bg-black/50 sm:p-8"
      >
        <form method="dialog" className="flex items-start justify-between gap-4">
          <h3 id={`${slug}-details`} className="text-2xl font-semibold tracking-tight">{title}</h3>
          <button aria-label="Close project details" className="-mt-2 -mr-2 grid size-11 shrink-0 place-items-center rounded-full hover:bg-surface">
            <X size={20} aria-hidden />
          </button>
        </form>
        {children}
      </dialog>
    </>
  );
}
