import { Mail } from "lucide-react";
import { siGithub, siInstagram } from "simple-icons";
import { profile } from "@/data/portfolio";

export default function SocialLinks({ placement = "hero" }: { placement?: "hero" | "contact" | "footer" }) {
  const { github, linkedin, instagram } = profile.socials;

  return (
    <div className="flex items-center gap-1 empty:hidden">
      {github && /^https:\/\/github\.com\/[\w-]+\/?$/.test(github) && (
        <a href={github} aria-label="GitHub" className="social-link">
          <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden>
            <path d={siGithub.path} />
          </svg>
        </a>
      )}
      {linkedin && /^https:\/\/(www\.)?linkedin\.com\/in\/[\w%-]+\/?$/.test(linkedin) && (
        <a href={linkedin} aria-label="LinkedIn" className="social-link">
          <span aria-hidden className="size-5 rounded-xs bg-foreground text-center font-bold leading-5 text-background">in</span>
        </a>
      )}
      {placement !== "hero" && instagram && /^https:\/\/(www\.)?instagram\.com\/[\w.]+\/?$/.test(instagram) && (
        <a href={instagram} aria-label="Instagram" className="social-link">
          <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden>
            <path d={siInstagram.path} />
          </svg>
        </a>
      )}
      {placement !== "contact" && (
        <a href={`mailto:${profile.email}`} aria-label={`Email ${profile.name}`} className="social-link">
          <Mail size={22} strokeWidth={1.7} aria-hidden />
        </a>
      )}
    </div>
  );
}
