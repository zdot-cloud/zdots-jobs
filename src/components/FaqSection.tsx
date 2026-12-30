import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "../data/jobsData";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-line/60 bg-mist/35 py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="eyebrow font-mono uppercase tracking-[0.08em] text-accent">FAQ</p>
          <h2 className="headline-md mt-2 text-ink">Common applicant questions.</h2>
        </div>

        <div className="mt-10 divide-y divide-line/70 rounded-3xl border border-line/70 bg-surface px-6">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="text-[16px] font-semibold tracking-tight text-ink">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`size-5 shrink-0 text-mute transition-transform duration-300 ease-apple ${
                      isOpen ? "rotate-180 text-accent" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 pr-8 text-[15px] leading-relaxed text-mute">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
