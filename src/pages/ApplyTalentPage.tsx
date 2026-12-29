import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { Logo } from '../components/Logo';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/initialData';
import { Category } from '../types';

export const ApplyTalentPage: React.FC = () => {
  const navigate = useNavigate();
  const { submitTalentApplication } = useApp();

  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    category: 'Graphics Design' as Category,
    skills: '',
    portfolioUrl: '',
    rate: '',
    availability: 'Available now',
    about: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitTalentApplication(form);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white">
      <header className="max-w-[1100px] mx-auto px-5 sm:px-8 pt-7 pb-4 flex items-center justify-between">
        <Logo to="/" size="md" />
        <Link
          to="/login"
          className="text-sm font-medium text-[#A7A7B8] hover:text-white transition-colors"
        >
          Already verified? Login
        </Link>
      </header>

      <main className="max-w-[1100px] mx-auto px-5 sm:px-8 py-8 pb-20 animate-page-fade">
        {submitted ? (
          <div className="max-w-xl mx-auto zdots-card p-8 sm:p-10 text-center mt-8">
            <div className="w-16 h-16 rounded-2xl bg-[#123324] border border-[#35D07F]/35 text-[#35D07F] flex items-center justify-center mx-auto mb-5 animate-badge-pop">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Application received!
            </h1>
            <p className="mt-3 text-[#A7A7B8] leading-relaxed">
              Thanks, <span className="text-white font-semibold">{form.name}</span>. Your profile is
              now in the ZDOTS verification queue. Your email and contact details remain strictly
              private.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="zdots-btn-primary px-6 py-3.5 text-sm cursor-pointer"
              >
                Go to Talent Dashboard
              </button>
              <button
                type="button"
                onClick={() => navigate('/admin')}
                className="zdots-btn-secondary px-6 py-3.5 text-sm cursor-pointer"
              >
                Review in Admin Panel
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-8">
              <h1 className="text-3xl sm:text-[46px] font-extrabold tracking-tight text-white">
                Apply as Talent
              </h1>
              <p className="mt-2 text-base sm:text-lg text-[#A7A7B8]">
                One profile. Get verified once, receive real ZDOTS work.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="zdots-card p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="apply-name" className="block text-sm text-[#A7A7B8] mb-2">
                    Full name
                  </label>
                  <input
                    id="apply-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    className="zdots-input"
                  />
                </div>

                <div>
                  <label htmlFor="apply-email" className="block text-sm text-[#A7A7B8] mb-2">
                    Email <span className="text-xs text-[#6E6E80]">(kept private)</span>
                  </label>
                  <input
                    id="apply-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="zdots-input"
                  />
                </div>

                <div>
                  <label htmlFor="apply-category" className="block text-sm text-[#A7A7B8] mb-2">
                    Category
                  </label>
                  <select
                    id="apply-category"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value as Category })}
                    className="zdots-input"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.name} value={c.name} className="bg-[#101018]">
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="apply-skills" className="block text-sm text-[#A7A7B8] mb-2">
                    Skills
                  </label>
                  <input
                    id="apply-skills"
                    type="text"
                    required
                    value={form.skills}
                    onChange={(e) => setForm({ ...form, skills: e.target.value })}
                    placeholder="Figma, Photoshop, Branding"
                    className="zdots-input"
                  />
                </div>

                <div>
                  <label htmlFor="apply-portfolio" className="block text-sm text-[#A7A7B8] mb-2">
                    Portfolio link
                  </label>
                  <input
                    id="apply-portfolio"
                    type="text"
                    required
                    value={form.portfolioUrl}
                    onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })}
                    placeholder="behance.net/yourname"
                    className="zdots-input"
                  />
                </div>

                <div>
                  <label htmlFor="apply-rate" className="block text-sm text-[#A7A7B8] mb-2">
                    Your rate
                  </label>
                  <input
                    id="apply-rate"
                    type="text"
                    required
                    value={form.rate}
                    onChange={(e) => setForm({ ...form, rate: e.target.value })}
                    placeholder="৳5,000 / project"
                    className="zdots-input"
                  />
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="apply-availability" className="block text-sm text-[#A7A7B8] mb-2">
                    Availability
                  </label>
                  <select
                    id="apply-availability"
                    value={form.availability}
                    onChange={(e) => setForm({ ...form, availability: e.target.value })}
                    className="zdots-input"
                  >
                    <option value="Available now" className="bg-[#101018]">
                      Available now
                    </option>
                    <option value="Available this week" className="bg-[#101018]">
                      Available this week
                    </option>
                    <option value="Part-time / Evenings" className="bg-[#101018]">
                      Part-time / Evenings
                    </option>
                    <option value="Busy — next month" className="bg-[#101018]">
                      Busy — next month
                    </option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="apply-about" className="block text-sm text-[#A7A7B8] mb-2">
                    About you
                  </label>
                  <textarea
                    id="apply-about"
                    rows={4}
                    value={form.about}
                    onChange={(e) => setForm({ ...form, about: e.target.value })}
                    placeholder="Tell us about your experience..."
                    className="zdots-input resize-none"
                  />
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                <button
                  type="submit"
                  className="zdots-btn-primary px-8 py-4 text-base cursor-pointer"
                >
                  Submit Application
                </button>
                <p className="text-sm text-[#A7A7B8] inline-flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#35D07F] shrink-0" />
                  ZDOTS will verify your profile before approval.
                </p>
              </div>
            </form>
          </>
        )}
      </main>
    </div>
  );
};
