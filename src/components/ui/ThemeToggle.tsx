"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label="Toggle light and dark mode"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="grid size-11 place-items-center rounded-full hover:bg-surface"
    >
      <Moon size={20} className="dark:hidden" aria-hidden />
      <Sun size={21} className="hidden dark:block" aria-hidden />
    </button>
  );
}
