import { ArrowUp } from "lucide-react";
import CurrentYear from "@/components/ui/CurrentYear";
import SocialLinks from "@/components/ui/SocialLinks";
import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="wrapper flex flex-col items-center justify-between gap-3 py-6 text-sm md:flex-row">
        <p className="text-center text-muted">
          © <CurrentYear initialYear={new Date().getFullYear()} /> {profile.name}. All rights reserved.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <SocialLinks placement="footer" />
          <a href="#home" className="inline-flex min-h-11 items-center gap-2 font-medium underline-offset-4 hover:underline">
            Back to top <ArrowUp size={16} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
