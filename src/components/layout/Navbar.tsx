"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ui/ThemeToggle";

const links = ["Home", "About", "Experience", "Projects", "Contact"].map((label) => ({
  label,
  id: label.toLowerCase(),
}));

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = links.map(({ id }) => document.getElementById(id));

    function updateActive() {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const threshold = Math.max(100, window.innerHeight * 0.25);
      let current = "home";
      for (const section of sections) {
        if (section && section.getBoundingClientRect().top <= threshold) current = section.id;
      }
      setActive(atEnd ? "contact" : current);
    }

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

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
      <div className="wrapper flex h-17 items-center md:h-21 md:[reading-flow:flex-visual]">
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
          {links.map(({ label, id }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
              <span>{label}</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
