import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { ZDOTS_CONTACT } from "../data/jobsData";

const NAV_LINKS = [
  { label: "Categories", href: "#categories" },
  { label: "Open Roles", href: "#roles" },
  { label: "How It Works", href: "#process" },
  { label: "Apply", href: "#apply" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("zdots-jobs-theme", nextDark ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-[background-color,border-color,backdrop-filter] duration-300 ease-apple ${
        scrolled
          ? "border-b border-line/70 bg-[var(--nav-bg)] backdrop-blur-xl"
          : "border-b border-transparent bg-surface/80 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="inline-flex items-center focus-visible:outline-none"
          aria-label="ZDOTS Jobs Home"
        >
          <BrandMark />
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium text-mute transition-colors duration-200 hover:text-ink"
            >
              {item.label}
            </a>
          ))}
          <a
            href={ZDOTS_CONTACT.parentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[13px] font-medium text-mute transition-colors duration-200 hover:text-ink"
          >
            zdots.net
            <ArrowUpRight className="size-3.5 opacity-70" />
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex size-8 items-center justify-center rounded-full bg-black/[0.06] text-ink transition-[background-color,transform] duration-200 hover:bg-black/[0.11] active:scale-90 dark:bg-white/[0.1] dark:hover:bg-white/[0.18]"
          >
            {isDark ? (
              <Sun className="size-[15px] text-[#ffd60a]" strokeWidth={2} />
            ) : (
              <Moon className="size-[15px]" strokeWidth={2} />
            )}
          </button>

          <a
            href="#apply"
            className="hidden h-8 items-center justify-center rounded-full bg-accent px-4 text-[13px] font-medium text-white transition-[background-color,transform] duration-200 ease-apple hover:bg-[#0077ed] active:scale-[0.97] sm:inline-flex"
          >
            Apply Now
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex size-8 items-center justify-center rounded-full bg-black/[0.06] text-ink md:hidden dark:bg-white/[0.1]"
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-line/70 bg-surface px-4 pb-5 pt-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-[15px] font-medium text-ink transition-colors hover:bg-mist"
              >
                {item.label}
              </a>
            ))}
            <a
              href={ZDOTS_CONTACT.parentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl px-3 py-2.5 text-[15px] font-medium text-mute transition-colors hover:bg-mist hover:text-ink"
            >
              Visit zdots.net
              <ArrowUpRight className="size-4" />
            </a>
            <a
              href="#apply"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex h-10 items-center justify-center rounded-full bg-accent px-5 text-[14px] font-medium text-white"
            >
              Apply Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
