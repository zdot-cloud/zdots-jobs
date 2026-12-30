import { CheckCircle2, Lock, MessageCircle, Rocket, Sparkles, Target } from "lucide-react";

const PILLARS = [
  {
    title: "Real ZDOTS Client Work",
    description:
      "Work on genuine projects for ZDOTS products and agency clients—no fake listings or unpaid spec contests.",
    icon: Target,
    color: "text-[#0a84ff]",
  },
  {
    title: "Direct Email & WhatsApp",
    description:
      "Skip complicated portals. Send your portfolio straight to our hiring desk via WhatsApp or Email.",
    icon: MessageCircle,
    color: "text-[#30d158]",
  },
  {
    title: "Contact Stays Private",
    description:
      "Your phone number and email are never published publicly—protecting you from spam and cold calls.",
    icon: Lock,
    color: "text-[#8e5cff]",
  },
  {
    title: "Verified Talent Roster",
    description:
      "Get reviewed once by ZDOTS. Once verified, you receive recurring opportunities that fit your rate.",
    icon: Sparkles,
    color: "text-[#ff9f0a]",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Pick Your Skill or Open Role",
    description:
      "Choose your specialty—Design, UI/UX, Video Editing, Web Development, SEO, or AI Automation.",
    icon: CheckCircle2,
  },
  {
    step: "02",
    title: "Send Portfolio via WhatsApp or Email",
    description:
      "Share your Behance, Dribbble, GitHub, Drive, or YouTube portfolio along with your expected rate.",
    icon: MessageCircle,
  },
  {
    step: "03",
    title: "Get Verified & Start Working",
    description:
      "Our team reviews your work, verifies your profile, and reaches out directly when matching work is ready.",
    icon: Rocket,
  },
];

export function ProcessAndBenefits() {
  return (
    <section id="process" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="eyebrow font-mono uppercase tracking-[0.08em] text-accent">
            Why ZDOTS Jobs
          </p>
          <h2 className="headline-lg mt-2.5 text-ink">
            Simple hiring, zero friction.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-3xl border border-line/70 bg-mist/55 p-6 transition-colors duration-200 hover:bg-mist"
              >
                <div className="inline-flex size-10 items-center justify-center rounded-2xl border border-line/80 bg-surface">
                  <Icon className={`size-5 ${item.color}`} />
                </div>
                <h3 className="mt-5 text-[18px] font-semibold tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-mute">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* 3-Step Process */}
        <div className="mt-20 rounded-3xl border border-line/70 bg-mist/40 p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-accent">
                How It Works
              </p>
              <h3 className="headline-md mt-2 text-ink">From application to hired in 3 steps.</h3>
            </div>
            <a href="#apply" className="text-[14px] font-medium text-accent hover:underline">
              Apply now →
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.step} className="rounded-2xl border border-line/70 bg-surface p-6">
                <span className="font-mono text-[12px] font-semibold text-accent">
                  STEP {s.step}
                </span>
                <h4 className="mt-3 text-[18px] font-semibold tracking-tight text-ink">
                  {s.title}
                </h4>
                <p className="mt-2 text-[14px] leading-relaxed text-mute">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
