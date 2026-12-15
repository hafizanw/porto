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
          <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden>
            <rect width="22" height="22" x="1" y="1" rx="2" />
            <g className="fill-background">
              <circle cx="6.25" cy="6" r="1.85" />
              <path d="M4.6 9h3.3v10.4H4.6zM10 9h3.1v1.45a3.55 3.55 0 0 1 3.2-1.72c3.4 0 3.95 2.14 3.95 4.95v5.72H17v-5.08c0-1.2-.02-2.8-1.73-2.8-1.74 0-2.01 1.34-2.01 2.72v5.16H10z" />
            </g>
          </svg>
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
