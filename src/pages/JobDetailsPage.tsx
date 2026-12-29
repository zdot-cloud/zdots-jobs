import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, CheckCircle2, Lock, X } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';

export const JobDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { jobs, applications, currentUser, applyToJob } = useApp();

  const [sheetOpen, setSheetOpen] = useState(false);
  const [note, setNote] = useState('');

  const job = jobs.find((j) => j.id === id) ?? jobs[0];
  const alreadyApplied = applications.some(
    (a) => a.jobId === job.id && a.talentId === currentUser.id
  );

  const handleConfirmApply = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = applyToJob(job.id, note);
    setSheetOpen(false);
    if (ok) {
      navigate('/applications');
    }
  };

  return (
    <AppShell mode="talent">
      <div className="mb-6">
        <Link
          to="/jobs"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A7A7B8] hover:text-white transition-colors mb-3"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Jobs
        </Link>
        <h1 className="text-3xl sm:text-[38px] font-extrabold tracking-tight text-white">
          Job Details
        </h1>
        <p className="mt-1 text-sm sm:text-base text-[#A7A7B8]">
          {job.category} • {job.location} • Posted by ZDOTS
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Job Brief */}
        <div className="lg:col-span-8 zdots-card p-6 sm:p-8">
          <h2 className="text-2xl sm:text-[32px] font-extrabold text-white leading-tight">
            {job.title}
          </h2>

          <p className="mt-5 text-[15px] sm:text-[17px] text-[#A7A7B8] leading-relaxed">
            {job.description}
          </p>

          <div className="mt-7">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-3">
              Deliverables
            </h3>
            <ul className="space-y-2.5">
              {job.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#A7A7B8]">
                  <CheckCircle2 className="w-4 h-4 text-[#35D07F] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 pt-6 border-t border-[#262633]">
            <p className="text-sm text-[#A7A7B8] mb-3">Skills needed:</p>
            <div className="flex flex-wrap gap-2">
              {job.skillsNeeded.map((skill) => (
                <span
                  key={skill}
                  className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-[#1D2447] text-[#B9C6FF]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Summary Card */}
        <div className="lg:col-span-4">
          <div className="zdots-card p-6 sm:p-7 space-y-5 lg:sticky lg:top-8">
            <div>
              <p className="text-xs sm:text-sm text-[#A7A7B8]">Budget</p>
              <p className="mt-1 text-3xl font-extrabold text-white">{job.budget}</p>
            </div>

            <div className="pt-4 border-t border-[#262633] flex items-center justify-between lg:block">
              <p className="text-xs sm:text-sm text-[#A7A7B8]">Deadline</p>
              <p className="lg:mt-1 text-lg sm:text-xl font-bold text-white">{job.deadline}</p>
            </div>

            <div className="pt-4 border-t border-[#262633] flex items-center justify-between lg:block">
              <p className="text-xs sm:text-sm text-[#A7A7B8]">Applicants</p>
              <p className="lg:mt-1 text-lg sm:text-xl font-bold text-white">
                {job.applicantsCount} applied
              </p>
            </div>

            <div className="pt-2">
              {alreadyApplied ? (
                <Link
                  to="/applications"
                  className="zdots-btn-secondary w-full py-3.5 text-center block text-sm"
                >
                  Already Applied — Track Status
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => setSheetOpen(true)}
                  className="zdots-btn-primary w-full py-3.5 text-base cursor-pointer"
                >
                  Apply Now
                </button>
              )}
              <p className="mt-3 text-center text-xs text-[#A7A7B8] inline-flex items-center justify-center gap-1.5 w-full">
                <Lock className="w-3.5 h-3.5 text-[#3A5DFF]" />
                Contact stays private
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Slide-up Application Sheet / Modal */}
      {sheetOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setSheetOpen(false)}
        >
          <div
            className="w-full sm:max-w-lg bg-[#15151D] border border-[#262633] rounded-t-[28px] sm:rounded-[24px] p-6 sm:p-7 animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">Apply to this task</h3>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                className="w-8 h-8 rounded-full bg-[#101018] border border-[#262633] flex items-center justify-center text-[#A7A7B8] hover:text-white cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-[#A7A7B8] mb-5">
              Applying as <span className="text-white font-semibold">{currentUser.name}</span> for{' '}
              <span className="text-[#9DB1FF]">{job.title}</span> ({job.budget}).
            </p>

            <form onSubmit={handleConfirmApply} className="space-y-4">
              <div>
                <label htmlFor="apply-note" className="block text-sm text-[#A7A7B8] mb-1.5">
                  Short note to ZDOTS (optional)
                </label>
                <textarea
                  id="apply-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Share relevant portfolio samples or turnaround estimate..."
                  className="zdots-input resize-none"
                />
              </div>

              <div className="flex gap-3 pt-1">
                <button
                  type="submit"
                  className="zdots-btn-primary flex-1 py-3.5 text-sm cursor-pointer"
                >
                  Confirm Application
                </button>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  className="zdots-btn-secondary px-5 py-3.5 text-sm cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  );
};
