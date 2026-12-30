import { ArrowUpRight, Briefcase, Globe, Layers } from "lucide-react";
import { TALENT_CATEGORIES } from "../data/jobsData";

interface CategoriesSectionProps {
  onSelectCategory: (categoryName: string) => void;
}

export function CategoriesSection({ onSelectCategory }: CategoriesSectionProps) {
  return (
    <section id="categories" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="eyebrow font-mono uppercase tracking-[0.08em] text-accent">
            ZDOTS Talent Categories
          </p>
          <h2 className="headline-lg mt-2.5 text-ink">
            Find where your skills fit best.
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-mute">
            Apply in the skill you do best. One portfolio submission puts you on ZDOTS’s verified
            hiring roster for client projects and ecosystem roles.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TALENT_CATEGORIES.map((cat, index) => (
            <div
              key={cat.id}
              className={`group relative flex flex-col justify-between rounded-3xl border border-line/70 bg-mist/55 p-6 transition-[transform,border-color,background-color] duration-300 ease-apple hover:-translate-y-1 hover:border-accent/40 hover:bg-mist ${
                index === 0 ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="inline-block size-2.5 rounded-full"
                      style={{ backgroundColor: cat.accentColor }}
                    />
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-mute">
                      {cat.department}
                    </span>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] ${
                      cat.status === "Featured" || cat.status === "Hiring Now"
                        ? "bg-accent/15 text-accent"
                        : "bg-black/[0.06] text-mute dark:bg-white/[0.08]"
                    }`}
                  >
                    {cat.status}
                  </span>
                </div>

                <h3 className="mt-4 text-[24px] font-semibold tracking-tight text-ink">
                  {cat.name}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-mute">
                  {cat.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {cat.workModes.map((mode) => (
                    <span
                      key={mode}
                      className="inline-flex items-center gap-1 rounded-full border border-line/80 bg-surface px-2.5 py-1 text-[12px] font-medium text-ink"
                    >
                      {mode === "Remote" ? (
                        <Globe className="size-3 text-mute" />
                      ) : mode.includes("Project") ? (
                        <Briefcase className="size-3 text-mute" />
                      ) : (
                        <Layers className="size-3 text-mute" />
                      )}
                      {mode}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-line/60 pt-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-soft">
                  Ideal For · {cat.idealFor}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-black/[0.04] px-2 py-0.5 font-mono text-[11px] text-mute dark:bg-white/[0.06]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat.name)}
                    className="inline-flex items-center gap-1 text-[13px] font-medium text-accent transition-opacity hover:opacity-80"
                  >
                    Apply
                    <ArrowUpRight className="size-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
