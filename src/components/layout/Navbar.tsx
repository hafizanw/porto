"use client";

import { useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { PreviewButton } from "@/components/ui/PreviewButton";

export default function Navbar({ email }: { email: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    if (open) toggle.current?.focus();
    setOpen(false);
  }

  return (
    <header
      className="sticky top-0 z-10 border-b border-border bg-background"
      onKeyDown={(event) => {
        if (event.key === "Escape") closeMenu();
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrapper flex h-17 items-center md:h-21">
        <a href="#home" onClick={closeMenu} className="mr-auto flex min-h-11 items-center text-[1.75rem] font-bold tracking-[-0.075em]">
          hafiz.
        </a>
        <div className="-mr-2 flex items-center md:order-last md:ml-6">
          <span className="mr-4 hidden h-5 w-px bg-border md:block" />
          <ThemeToggle />
          <button
            ref={toggle}
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="navigation"
            className="grid size-11 place-items-center md:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav
          id="navigation"
          aria-label="Main"
          onClickCapture={closeMenu}
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-4.25rem)] flex-col overflow-y-auto border-b border-border bg-background px-[6%] py-4 text-[0.9375rem] font-medium md:static md:flex md:max-h-none md:flex-row md:gap-7 md:overflow-visible md:border-0 md:p-0 lg:gap-9`}
        >
          <a href="#home" aria-current="page">Home</a>
          <PreviewButton section="About" />
          <PreviewButton section="Experience" />
          <PreviewButton section="Projects" />
          <a href={`mailto:${email}`}>Contact</a>
        </nav>
      </div>
    </header>
  );
}
