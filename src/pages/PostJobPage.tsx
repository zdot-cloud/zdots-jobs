import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/initialData';
import { Category } from '../types';

export const PostJobPage: React.FC = () => {
  const navigate = useNavigate();
  const { postJob } = useApp();

  const [form, setForm] = useState({
    title: '',
    category: 'Graphics Design' as Category,
    budget: '',
    deadline: '',
    skillsNeeded: '',
    description: '',
  });

  const handleSubmit = (status: 'open' | 'draft') => {
    if (!form.title.trim() || !form.budget.trim()) return;
    postJob({
      ...form,
      deadline: form.deadline.trim() || '3 days',
      skillsNeeded: form.skillsNeeded.trim() || form.category,
      description:
        form.description.trim() ||
        'ZDOTS client task. Deliverables and timeline will be coordinated upon selection.',
      status,
    });
    navigate(status === 'open' ? '/jobs' : '/admin');
  };

  return (
    <AppShell mode="admin">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-[38px] font-extrabold tracking-tight text-white">
          Post a New Job
        </h1>
        <p className="mt-1.5 text-[15px] sm:text-base text-[#A7A7B8]">
          Only ZDOTS admin can post client work.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit('open');
        }}
        className="zdots-card p-6 sm:p-8 space-y-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="job-title" className="block text-sm text-[#A7A7B8] mb-2">
              Job title
            </label>
            <input
              id="job-title"
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Logo design for a clothing brand"
              className="zdots-input"
            />
          </div>

          <div>
            <label htmlFor="job-category" className="block text-sm text-[#A7A7B8] mb-2">
              Category
            </label>
            <select
              id="job-category"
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
            <label htmlFor="job-budget" className="block text-sm text-[#A7A7B8] mb-2">
              Budget
            </label>
            <input
              id="job-budget"
              type="text"
              required
              value={form.budget}
              onChange={(e) => setForm({ ...form, budget: e.target.value })}
              placeholder="৳5,000"
              className="zdots-input"
            />
          </div>

          <div>
            <label htmlFor="job-deadline" className="block text-sm text-[#A7A7B8] mb-2">
              Deadline
            </label>
            <input
              id="job-deadline"
              type="text"
              required
              value={form.deadline}
              onChange={(e) => setForm({ ...form, deadline: e.target.value })}
              placeholder="3 days"
              className="zdots-input"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="job-skills" className="block text-sm text-[#A7A7B8] mb-2">
              Skills needed
            </label>
            <input
              id="job-skills"
              type="text"
              value={form.skillsNeeded}
              onChange={(e) => setForm({ ...form, skillsNeeded: e.target.value })}
              placeholder="Illustrator, Branding, Figma"
              className="zdots-input"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="job-desc" className="block text-sm text-[#A7A7B8] mb-2">
              Job description
            </label>
            <textarea
              id="job-desc"
              rows={5}
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Describe the work, deliverables and skills needed..."
              className="zdots-input resize-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3.5 pt-2">
          <button type="submit" className="zdots-btn-primary px-7 py-3.5 text-base cursor-pointer">
            Publish Job
          </button>
          <button
            type="button"
            onClick={() => handleSubmit('draft')}
            className="zdots-btn-secondary px-7 py-3.5 text-base cursor-pointer"
          >
            Save Draft
          </button>
        </div>
      </form>
    </AppShell>
  );
};
