import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/initialData';
import { Category } from '../types';

export const EditProfilePage: React.FC = () => {
  const { currentUser, updateCurrentProfile } = useApp();

  const [form, setForm] = useState({
    name: currentUser.name,
    category: currentUser.category,
    skills: currentUser.skills.join(', '),
    portfolioUrl: currentUser.portfolioUrl,
    rate: currentUser.rate,
    availability: currentUser.availability,
    about: currentUser.about,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateCurrentProfile({
      name: form.name.trim(),
      category: form.category,
      skills: form.skills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      portfolioUrl: form.portfolioUrl.trim(),
      rate: form.rate.trim(),
      availability: form.availability.trim(),
      about: form.about.trim(),
    });
  };

  return (
    <AppShell mode="talent">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl sm:text-[38px] font-extrabold tracking-tight text-white">
            Edit Profile
          </h1>
          <p className="mt-1.5 text-[15px] sm:text-base text-[#A7A7B8]">
            Update your skills, portfolio and rate.
          </p>
        </div>
        <Link
          to={`/talent/${currentUser.id}`}
          className="zdots-btn-secondary px-4 py-2.5 text-sm inline-flex items-center gap-2 self-start sm:self-auto"
        >
          Preview Public Profile
          <ExternalLink className="w-3.5 h-3.5 text-[#9DB1FF]" />
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="zdots-card p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="edit-name" className="block text-sm text-[#A7A7B8] mb-2">
              Full name
            </label>
            <input
              id="edit-name"
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="zdots-input"
            />
          </div>

          <div>
            <label htmlFor="edit-category" className="block text-sm text-[#A7A7B8] mb-2">
              Category
            </label>
            <select
              id="edit-category"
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
            <label htmlFor="edit-skills" className="block text-sm text-[#A7A7B8] mb-2">
              Skills
            </label>
            <input
              id="edit-skills"
              type="text"
              value={form.skills}
              onChange={(e) => setForm({ ...form, skills: e.target.value })}
              placeholder="Figma, Web Design"
              className="zdots-input"
            />
          </div>

          <div>
            <label htmlFor="edit-portfolio" className="block text-sm text-[#A7A7B8] mb-2">
              Portfolio link
            </label>
            <input
              id="edit-portfolio"
              type="text"
              value={form.portfolioUrl}
              onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })}
              placeholder="behance.net/yourname"
              className="zdots-input"
            />
          </div>

          <div>
            <label htmlFor="edit-rate" className="block text-sm text-[#A7A7B8] mb-2">
              Your rate
            </label>
            <input
              id="edit-rate"
              type="text"
              value={form.rate}
              onChange={(e) => setForm({ ...form, rate: e.target.value })}
              placeholder="৳5,000 / project"
              className="zdots-input"
            />
          </div>

          <div>
            <label htmlFor="edit-availability" className="block text-sm text-[#A7A7B8] mb-2">
              Availability
            </label>
            <input
              id="edit-availability"
              type="text"
              value={form.availability}
              onChange={(e) => setForm({ ...form, availability: e.target.value })}
              placeholder="Available now"
              className="zdots-input"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="edit-about" className="block text-sm text-[#A7A7B8] mb-2">
              About you
            </label>
            <textarea
              id="edit-about"
              rows={4}
              value={form.about}
              onChange={(e) => setForm({ ...form, about: e.target.value })}
              placeholder="Tell clients about your experience..."
              className="zdots-input resize-none"
            />
          </div>
        </div>

        <button type="submit" className="zdots-btn-primary px-8 py-3.5 text-base cursor-pointer">
          Save Changes
        </button>
      </form>
    </AppShell>
  );
};
