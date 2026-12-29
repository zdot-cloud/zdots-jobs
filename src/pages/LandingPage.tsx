import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Lock, Sparkles } from 'lucide-react';
import { Logo } from '../components/Logo';
import { RevealCard } from '../components/RevealCard';
import { CATEGORIES, FAQ_ITEMS } from '../data/initialData';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white relative overflow-x-hidden">
      {/* Ambient blue radial glow behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-[-120px] right-[-100px] w-[520px] h-[520px] rounded-full bg-[#3A5DFF]/20 blur-[140px] animate-glow-pulse"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-[-160px] left-[-120px] w-[420px] h-[420px] rounded-full bg-[#3A5DFF]/12 blur-[130px]"
      />

      {/* Top Navigation */}
      <header className="sticky top-0 z-40 bg-[#0B0B0F]/80 backdrop-blur-xl border-b border-[#262633]/60">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
          <Logo to="/" size="md" />

          <nav className="hidden md:flex items-center gap-8 text-[15px] font-medium text-[#A7A7B8]">
            <a href="#categories" className="hover:text-white transition-colors">
              Categories
            </a>
            <a href="#how-it-works" className="hover:text-white transition-colors">
              How it works
            </a>
            <Link to="/talent" className="hover:text-white transition-colors">
              Talent
            </Link>
            <a href="#faq" className="hover:text-white transition-colors">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3 sm:gap-5">
            <Link
              to="/login"
              className="hidden sm:inline-block text-[15px] font-medium text-white hover:text-[#9DB1FF] transition-colors"
            >
              Login
            </Link>
            <Link
              to="/apply"
              className="zdots-btn-primary px-5 py-2.5 text-sm sm:text-[15px] inline-flex items-center justify-center"
            >
              <span className="sm:hidden">Apply</span>
              <span className="hidden sm:inline">Apply Now</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-[1260px] mx-auto px-5 sm:px-8">
        {/* HERO SECTION */}
        <section className="pt-12 sm:pt-16 lg:pt-20 pb-14 lg:pb-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Hero Left */}
          <div className="lg:col-span-7 animate-hero-up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1D2447] border border-[#3A5DFF]/30 text-[#9DB1FF] text-xs font-semibold tracking-[0.12em] uppercase mb-6">
              <Sparkles className="w-3.5 h-3.5 text-[#3A5DFF]" />
              ZDOTS TALENT POOL
            </div>

            <h1 className="text-[42px] sm:text-[60px] lg:text-[72px] font-extrabold tracking-tight leading-[1.06]">
              <span className="block text-white">Get hired for</span>
              <span className="block text-[#3A5DFF]">real client work.</span>
            </h1>

            <p className="mt-6 text-[17px] sm:text-[20px] text-[#A7A7B8] leading-relaxed max-w-[560px]">
              Join the verified ZDOTS talent pool. Show your portfolio, get verified once, and
              receive design, video and development work from real ZDOTS clients.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3.5 sm:gap-4">
              <Link
                to="/apply"
                className="zdots-btn-primary px-7 py-4 text-[16px] inline-flex items-center justify-center gap-2"
              >
                Apply as Talent
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#categories"
                className="zdots-btn-secondary px-7 py-4 text-[16px] inline-flex items-center justify-center"
              >
                See Categories
              </a>
            </div>

            <p className="mt-7 text-sm sm:text-[15px] text-[#A7A7B8] flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <span>No application fee</span>
              <span className="text-[#3A5DFF]">•</span>
              <span>Verified profiles</span>
              <span className="text-[#3A5DFF]">•</span>
              <span>Contact stays private</span>
            </p>
          </div>

          {/* Hero Right: Floating Talent Profile Card */}
          <div className="lg:col-span-5 relative">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[32px] bg-[#3A5DFF]/15 blur-2xl animate-glow-pulse"
            />
            <div className="relative zdots-card p-6 sm:p-7 animate-card-float shadow-2xl shadow-black/60">
              <div className="flex items-center justify-between mb-6">
                <span className="text-lg font-semibold text-white">Talent Profile</span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#123324] text-[#35D07F] border border-[#35D07F]/30">
                  ✓ Verified
                </span>
              </div>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-[#3A5DFF] flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-[#3A5DFF]/30 shrink-0">
                  Z
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">Your Name</h2>
                  <p className="text-sm text-[#A7A7B8] mt-0.5">UI/UX Designer • Verified</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 mb-6">
                <span className="px-4 py-1.5 rounded-full text-sm font-medium bg-[#1D2447] text-[#B9C6FF]">
                  Figma
                </span>
                <span className="px-4 py-1.5 rounded-full text-sm font-medium bg-[#1D2447] text-[#B9C6FF]">
                  Web Design
                </span>
                <span className="px-4 py-1.5 rounded-full text-sm font-medium bg-[#1D2447] text-[#B9C6FF]">
                  Prototyping
                </span>
              </div>

              <div className="space-y-4 pt-5 border-t border-[#262633]">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#A7A7B8]">Portfolio</span>
                  <span className="text-white font-medium">Behance / Dribbble / GitHub</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#A7A7B8]">Availability</span>
                  <span className="text-white font-medium inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#35D07F]" />
                    Available now
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#262633] flex items-center justify-between">
                <span className="text-[#FFD166] text-sm font-semibold">
                  ★ 5.0 <span className="text-[#A7A7B8] font-normal ml-1">• Completed ZDOTS tasks</span>
                </span>
                <Link
                  to="/talent/talent-me"
                  className="text-xs font-semibold text-[#9DB1FF] hover:text-white transition-colors"
                >
                  Preview →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* TRUST BAR (3 Cards) */}
        <section className="py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: CheckCircle2,
                title: 'Verified',
                desc: 'Every profile checked',
              },
              {
                icon: Sparkles,
                title: 'Real Work',
                desc: 'ZDOTS client projects',
              },
              {
                icon: Lock,
                title: 'Private',
                desc: 'Contact details hidden',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <RevealCard key={item.title} delayMs={idx * 70}>
                  <div className="zdots-card p-6 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#1D2447] border border-[#3A5DFF]/25 flex items-center justify-center text-[#3A5DFF] shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{item.title}</h3>
                      <p className="text-sm text-[#A7A7B8] mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                </RevealCard>
              );
            })}
          </div>
        </section>

        {/* CATEGORIES SECTION */}
        <section id="categories" className="py-16 sm:py-20">
          <div className="mb-10">
            <h2 className="text-3xl sm:text-[44px] font-extrabold tracking-tight text-white">
              Find your category
            </h2>
            <p className="mt-2.5 text-base sm:text-lg text-[#A7A7B8]">
              Apply in the skill you do best. One profile, many opportunities.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CATEGORIES.map((cat, idx) => (
              <RevealCard key={cat.id} delayMs={idx * 55}>
                <button
                  type="button"
                  onClick={() => navigate(`/jobs?category=${encodeURIComponent(cat.shortLabel)}`)}
                  className="w-full text-left zdots-card zdots-card-interactive p-6 cursor-pointer group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#3A5DFF] flex items-center justify-center text-white font-bold text-base mb-5 group-hover:scale-105 transition-transform">
                    {cat.id}
                  </div>
                  <h3 className="text-[22px] font-bold text-white group-hover:text-[#9DB1FF] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-[15px] text-[#A7A7B8] mt-1.5">{cat.description}</p>
                </button>
              </RevealCard>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="py-14 sm:py-20">
          <div className="mb-10">
            <h2 className="text-3xl sm:text-[44px] font-extrabold tracking-tight text-white">
              How it works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                num: '1',
                title: 'Apply',
                desc: 'Create your profile with skills, portfolio and rate.',
              },
              {
                num: '2',
                title: 'Get verified',
                desc: 'ZDOTS checks your work and approves your profile.',
              },
              {
                num: '3',
                title: 'Get work',
                desc: 'Receive real client tasks that match your skill.',
              },
            ].map((step, idx) => (
              <RevealCard key={step.num} delayMs={idx * 75}>
                <div className="zdots-card p-7 h-full">
                  <div className="w-12 h-12 rounded-2xl bg-[#1D2447] border border-[#3A5DFF]/35 flex items-center justify-center text-xl font-bold text-white mb-6">
                    {step.num}
                  </div>
                  <h3 className="text-2xl font-bold text-white">{step.title}</h3>
                  <p className="mt-2.5 text-[15px] text-[#A7A7B8] leading-relaxed">{step.desc}</p>
                </div>
              </RevealCard>
            ))}
          </div>
        </section>

        {/* FAQ SECTION */}
        <section id="faq" className="py-14 sm:py-16">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl sm:text-[40px] font-extrabold tracking-tight text-white">
                Frequently asked questions
              </h2>
              <p className="mt-2 text-base text-[#A7A7B8]">
                Everything you need to know about joining ZDOTS Jobs.
              </p>
            </div>
            <Link
              to="/dashboard"
              className="text-sm font-semibold text-[#9DB1FF] hover:text-white transition-colors"
            >
              Open Talent Portal →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FAQ_ITEMS.map((item, idx) => (
              <RevealCard key={item.q} delayMs={idx * 45}>
                <div className="zdots-card p-6 h-full">
                  <h3 className="text-[17px] font-semibold text-white">{item.q}</h3>
                  <p className="mt-2 text-sm text-[#A7A7B8] leading-relaxed">{item.a}</p>
                </div>
              </RevealCard>
            ))}
          </div>
        </section>

        {/* CTA BANNER */}
        <section className="py-12 sm:py-16">
          <RevealCard>
            <div className="rounded-[28px] bg-gradient-to-br from-[#3A5DFF] to-[#2746DB] p-8 sm:p-14 text-center relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/15 blur-3xl"
              />
              <h2 className="text-3xl sm:text-[44px] font-extrabold tracking-tight text-white relative z-10">
                Ready to join ZDOTS Jobs?
              </h2>
              <p className="mt-3 text-base sm:text-[19px] text-[#DCE4FF] relative z-10">
                Apply once. Get verified. Start receiving real work.
              </p>
              <div className="mt-8 relative z-10 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  to="/apply"
                  className="inline-flex items-center justify-center px-8 py-4 rounded-[14px] bg-white text-[#3A5DFF] font-bold text-base hover:bg-[#F2F5FF] transition-all hover:-translate-y-0.5 active:scale-95 shadow-xl shadow-black/20"
                >
                  Apply Now
                </Link>
                <Link
                  to="/jobs"
                  className="inline-flex items-center justify-center px-7 py-4 rounded-[14px] bg-white/12 text-white border border-white/25 font-semibold text-base hover:bg-white/20 transition-all"
                >
                  Browse Open Jobs
                </Link>
              </div>
            </div>
          </RevealCard>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#262633] mt-10">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <Logo to="/" size="sm" />
            <p className="text-sm text-[#A7A7B8] mt-1.5">
              jobs.zdots.net • A ZDOTS talent platform
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-sm text-[#A7A7B8]">
            <Link to="/jobs" className="hover:text-white transition-colors">
              Jobs
            </Link>
            <Link to="/talent" className="hover:text-white transition-colors">
              Talent Directory
            </Link>
            <Link to="/admin" className="hover:text-white transition-colors">
              Admin
            </Link>
            <span>© 2026 ZDOTS</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
