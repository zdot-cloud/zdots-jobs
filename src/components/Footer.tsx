import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { ZDOTS_CONTACT } from "../data/jobsData";

const SOCIAL_LINKS = [
  { label: "zdots.net", href: ZDOTS_CONTACT.parentUrl },
  { label: "GitHub", href: ZDOTS_CONTACT.githubUrl },
  { label: "LinkedIn", href: ZDOTS_CONTACT.linkedinUrl },
  { label: "Instagram", href: ZDOTS_CONTACT.instagramUrl },
  { label: "YouTube", href: ZDOTS_CONTACT.youtubeUrl },
  { label: "Telegram", href: ZDOTS_CONTACT.telegramUrl },
  { label: "X", href: ZDOTS_CONTACT.xUrl },
  { label: "Discord", href: ZDOTS_CONTACT.discordUrl },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line/70 bg-surface py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <BrandMark />
            <p className="mt-3 max-w-md text-[14px] leading-relaxed text-mute">
              Official talent pool and careers portal by{" "}
              <a
                href={ZDOTS_CONTACT.parentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink hover:text-accent"
              >
                ZDOTS
              </a>
              . Connecting skilled designers, editors, developers, and builders with real client
              work via Email and WhatsApp.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2.5">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-[13px] font-medium text-mute transition-colors hover:text-ink"
              >
                {link.label}
                <ArrowUpRight className="size-3 opacity-60" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-line/60 pt-6 text-[12px] text-soft sm:flex-row sm:items-center">
          <p>© {year} ZDOTS. All rights reserved.</p>
          <p className="font-mono">
            Direct Hiring Desk ·{" "}
            <a href={`mailto:${ZDOTS_CONTACT.email}`} className="text-mute hover:text-ink">
              {ZDOTS_CONTACT.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
