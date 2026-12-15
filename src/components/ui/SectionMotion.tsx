"use client";

import { animate } from "motion/mini";
import { useEffect } from "react";

export default function SectionMotion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (reduced.matches || target.matches(":focus-within")) continue;

        animate(
          target,
          { opacity: [0.35, 1], transform: ["translateY(12px)", "translateY(0)"] },
          { duration: 0.35, ease: "easeOut" },
        );
      }
    }, { rootMargin: "0px 0px -40px" });

    document.querySelectorAll("main > section").forEach((section) => {
      if (section.getBoundingClientRect().top >= window.innerHeight - 1) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return null;
}
