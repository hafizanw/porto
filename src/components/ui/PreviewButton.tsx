"use client";

import type { ReactNode } from "react";

interface PreviewProps {
  section: "About" | "Experience" | "Projects";
  children?: ReactNode;
  className?: string;
}

export function PreviewButton({ section, children, className }: PreviewProps) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      className={className}
      onClick={() => document.querySelector<HTMLDialogElement>(`#${section}-preview`)?.showModal()}
    >
      {children ?? section}
    </button>
  );
}
