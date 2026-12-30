import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Mail, MessageCircle, Send } from "lucide-react";
import {
  OPEN_ROLES,
  TALENT_CATEGORIES,
  ZDOTS_CONTACT,
  buildEmailUrl,
  buildWhatsAppUrl,
} from "../data/jobsData";

interface ApplySectionProps {
  selectedRole: string;
  selectedCategory: string;
}

export function ApplySection({ selectedRole, selectedCategory }: ApplySectionProps) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [category, setCategory] = useState(selectedCategory || TALENT_CATEGORIES[0].name);
  const [role, setRole] = useState(selectedRole || OPEN_ROLES[0].title);
  const [portfolio, setPortfolio] = useState("");
  const [rate, setRate] = useState("");
  const [availability, setAvailability] = useState("Available now");
  const [notes, setNotes] = useState("");
  const [submittedVia, setSubmittedVia] = useState<"whatsapp" | "email" | null>(null);

  useEffect(() => {
    if (selectedCategory) setCategory(selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    if (selectedRole) setRole(selectedRole);
  }, [selectedRole]);

  const composeApplication = () => {
    return [
      "Hello ZDOTS Jobs Team!",
      "",
      `Full Name: ${name || "Not provided"}`,
      `WhatsApp / Email: ${contact || "Not provided"}`,
      `Category: ${category}`,
      `Target Role: ${role}`,
      `Portfolio Link: ${portfolio || "Not provided"}`,
      `Expected Rate / Salary: ${rate || "Negotiable"}`,
      `Availability: ${availability}`,
      notes ? `Experience & Notes: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  };

  const handleWhatsAppSubmit = (e: FormEvent) => {
    e.preventDefault();
    window.open(buildWhatsAppUrl(composeApplication()), "_blank", "noopener,noreferrer");
    setSubmittedVia("whatsapp");
  };

  const emailHref = buildEmailUrl(
    `ZDOTS Jobs Application — ${role} (${name || "Candidate"})`,
    composeApplication()
  );

  return (
    <section id="apply" className="border-t border-line/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Info Column */}
          <div className="lg:col-span-5">
            <p className="eyebrow font-mono uppercase tracking-[0.08em] text-accent">
              Apply to ZDOTS Jobs
            </p>
            <h2 className="headline-lg mt-2.5 text-ink">
              Send your application today.
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-mute">
              Apply for any open role or join our verified talent pool. Fill out the form to send
              your profile directly via{" "}
              <strong className="font-semibold text-ink">WhatsApp</strong> or{" "}
              <strong className="font-semibold text-ink">Email</strong>—or reach out directly below.
            </p>

            <div className="mt-8 space-y-3.5">
              <a
                href={buildWhatsAppUrl(
                  "Hi ZDOTS Jobs team! I'd like to apply for a job and share my portfolio."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-line/80 bg-mist/60 p-4 transition-colors hover:border-accent/50 hover:bg-mist"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#25D366]">
                    <MessageCircle className="size-5" />
                  </span>
                  <div>
                    <p className="text-[14px] font-semibold text-ink">Direct WhatsApp Hiring Desk</p>
                    <p className="text-[13px] text-mute">
                      Fastest response · {ZDOTS_CONTACT.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-[12px] text-accent">Chat →</span>
              </a>

              <a
                href={`mailto:${ZDOTS_CONTACT.email}?subject=${encodeURIComponent("ZDOTS Jobs Application")}`}
                className="flex items-center justify-between rounded-2xl border border-line/80 bg-mist/60 p-4 transition-colors hover:border-accent/50 hover:bg-mist"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <Mail className="size-5" />
                  </span>
                  <div>
                    <p className="text-[14px] font-semibold text-ink">Email Hiring Team</p>
                    <p className="text-[13px] text-mute">{ZDOTS_CONTACT.email}</p>
                  </div>
                </div>
                <span className="font-mono text-[12px] text-accent">Mail →</span>
              </a>

              <a
                href={ZDOTS_CONTACT.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-line/80 bg-mist/60 p-4 transition-colors hover:border-accent/50 hover:bg-mist"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-[#2997ff]/15 text-[#2997ff]">
                    <Send className="size-5" />
                  </span>
                  <div>
                    <p className="text-[14px] font-semibold text-ink">Telegram Updates</p>
                    <p className="text-[13px] text-mute">@zdotsnet</p>
                  </div>
                </div>
                <span className="font-mono text-[12px] text-accent">Open →</span>
              </a>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleWhatsAppSubmit}
              className="rounded-3xl border border-line/80 bg-mist/45 p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="jobs-name"
                    className="mb-1.5 block text-[13px] font-medium text-ink"
                  >
                    Your Full Name *
                  </label>
                  <input
                    id="jobs-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rahim Ahmed"
                    className="h-11 w-full rounded-xl border border-line bg-surface px-3.5 text-[14px] text-ink placeholder:text-soft focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="jobs-contact"
                    className="mb-1.5 block text-[13px] font-medium text-ink"
                  >
                    WhatsApp or Email *
                  </label>
                  <input
                    id="jobs-contact"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+880 1XXX-XXXXXX or email"
                    className="h-11 w-full rounded-xl border border-line bg-surface px-3.5 text-[14px] text-ink placeholder:text-soft focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="jobs-category"
                    className="mb-1.5 block text-[13px] font-medium text-ink"
                  >
                    Skill Category
                  </label>
                  <select
                    id="jobs-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="h-11 w-full rounded-xl border border-line bg-surface px-3.5 text-[14px] text-ink focus:border-accent focus:outline-none"
                  >
                    {TALENT_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="jobs-role"
                    className="mb-1.5 block text-[13px] font-medium text-ink"
                  >
                    Applying For
                  </label>
                  <select
                    id="jobs-role"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="h-11 w-full rounded-xl border border-line bg-surface px-3.5 text-[14px] text-ink focus:border-accent focus:outline-none"
                  >
                    <option value="General ZDOTS Talent Pool">General ZDOTS Talent Pool</option>
                    {OPEN_ROLES.map((r) => (
                      <option key={r.id} value={r.title}>
                        {r.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="jobs-portfolio"
                    className="mb-1.5 block text-[13px] font-medium text-ink"
                  >
                    Portfolio / CV Link *
                  </label>
                  <input
                    id="jobs-portfolio"
                    type="text"
                    required
                    value={portfolio}
                    onChange={(e) => setPortfolio(e.target.value)}
                    placeholder="Behance, GitHub, Drive, or YouTube"
                    className="h-11 w-full rounded-xl border border-line bg-surface px-3.5 text-[14px] text-ink placeholder:text-soft focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="jobs-rate"
                    className="mb-1.5 block text-[13px] font-medium text-ink"
                  >
                    Expected Rate / Salary
                  </label>
                  <input
                    id="jobs-rate"
                    type="text"
                    value={rate}
                    onChange={(e) => setRate(e.target.value)}
                    placeholder="e.g. ৳5,000 / project or monthly"
                    className="h-11 w-full rounded-xl border border-line bg-surface px-3.5 text-[14px] text-ink placeholder:text-soft focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="jobs-availability"
                  className="mb-1.5 block text-[13px] font-medium text-ink"
                >
                  Availability
                </label>
                <select
                  id="jobs-availability"
                  value={availability}
                  onChange={(e) => setAvailability(e.target.value)}
                  className="h-11 w-full rounded-xl border border-line bg-surface px-3.5 text-[14px] text-ink focus:border-accent focus:outline-none"
                >
                  <option value="Available now">Available now</option>
                  <option value="Available this week">Available this week</option>
                  <option value="Part-time / Evenings">Part-time / Evenings</option>
                  <option value="Full-time ready">Full-time ready</option>
                </select>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="jobs-notes"
                  className="mb-1.5 block text-[13px] font-medium text-ink"
                >
                  About Your Experience
                </label>
                <textarea
                  id="jobs-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Briefly share your top skills, past projects, or tools you use..."
                  className="w-full rounded-xl border border-line bg-surface p-3.5 text-[14px] text-ink placeholder:text-soft focus:border-accent focus:outline-none"
                />
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-accent px-6 text-[15px] font-medium text-white transition-[background-color,transform] duration-200 ease-apple hover:bg-[#0077ed] active:scale-[0.98]"
                >
                  <MessageCircle className="size-4" />
                  Apply via WhatsApp
                </button>
                <a
                  href={emailHref}
                  onClick={() => setSubmittedVia("email")}
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-line bg-surface px-6 text-[15px] font-medium text-ink transition-colors hover:bg-mist"
                >
                  <Mail className="size-4" />
                  Apply via Email
                </a>
              </div>

              {submittedVia && (
                <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#30d158]/30 bg-[#30d158]/10 px-4 py-3 text-[13px] text-ink">
                  <CheckCircle2 className="size-4 shrink-0 text-[#30d158]" />
                  <span>
                    Application ready in{" "}
                    <strong>{submittedVia === "whatsapp" ? "WhatsApp" : "Email"}</strong>! You can
                    always reach our hiring team at <strong>{ZDOTS_CONTACT.email}</strong>.
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
