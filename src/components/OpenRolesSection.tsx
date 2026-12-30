import { useState } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { OPEN_ROLES, buildEmailUrl, buildWhatsAppUrl } from "../data/jobsData";

interface OpenRolesSectionProps {
  onSelectRole: (roleTitle: string, categoryName: string) => void;
}

const FILTERS = ["All", "UI/UX", "Design", "Video", "Development", "SEO", "AI"];

export function OpenRolesSection({ onSelectRole }: OpenRolesSectionProps) {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? OPEN_ROLES
      : OPEN_ROLES.filter((role) => role.shortCategory === activeFilter);

  return (
    <section id="roles" className="border-y border-line/60 bg-mist/40 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow font-mono uppercase tracking-[0.08em] text-accent">
              Open Roles &amp; Client Tasks
            </p>
            <h2 className="headline-lg mt-2.5 text-ink">
              Apply directly for open positions.
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-mute">
              Pick a role below and apply instantly via WhatsApp or Email—or pre-fill the
              application form with one click.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                    active
                      ? "bg-accent text-white"
                      : "border border-line/80 bg-surface text-mute hover:text-ink"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((role) => {
            const waHref = buildWhatsAppUrl(
              `Hello ZDOTS Jobs team! I want to apply for "${role.title}" (${role.category}).\n\nName:\nPortfolio Link:\nExpected Rate:\nAvailability:`
            );
            const emailHref = buildEmailUrl(
              `Application for ${role.title} — ZDOTS Jobs`,
              `Hello ZDOTS Hiring Team,\n\nI am applying for the "${role.title}" role (${role.category}).\n\nFull Name:\nWhatsApp / Phone:\nPortfolio Link:\nExpected Rate:\nShort Experience Summary:\n`
            );

            return (
              <div
                key={role.id}
                className={`flex flex-col justify-between rounded-3xl border p-6 transition-[transform,border-color] duration-300 ease-apple hover:-translate-y-1 ${
                  role.highlighted
                    ? "border-accent/60 bg-surface shadow-lg shadow-accent/[0.06]"
                    : "border-line/70 bg-surface hover:border-accent/40"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-accent">
                      {role.shortCategory}
                    </span>
                    <span className="rounded-full bg-mist px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.05em] text-mute">
                      {role.deadline}
                    </span>
                  </div>

                  <h3 className="mt-3 text-[21px] font-semibold tracking-tight text-ink">
                    {role.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-[13px] font-medium text-ink">
                    {role.compensation}
                  </p>
                  <p className="mt-1 text-[12px] text-soft">{role.type}</p>

                  <p className="mt-3.5 text-[14px] leading-relaxed text-mute">
                    {role.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {role.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-mist px-2 py-0.5 font-mono text-[11px] text-mute"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 space-y-2 border-t border-line/60 pt-4">
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full bg-accent px-3 text-[12.5px] font-medium text-white transition-colors hover:bg-[#0077ed]"
                    >
                      <MessageCircle className="size-3.5" />
                      WhatsApp
                    </a>
                    <a
                      href={emailHref}
                      className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-line bg-mist/60 px-3 text-[12.5px] font-medium text-ink transition-colors hover:bg-mist"
                    >
                      <Mail className="size-3.5" />
                      Email
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectRole(role.title, role.category)}
                    className="w-full rounded-full py-1.5 text-center text-[12px] font-medium text-mute transition-colors hover:text-accent"
                  >
                    Or fill quick application form ↓
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
