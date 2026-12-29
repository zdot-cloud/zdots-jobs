import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Plus, Star } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { CountUp } from '../components/CountUp';
import { StatusBadge } from '../components/StatusBadge';
import { useApp } from '../context/AppContext';
import { ApplicationStatus } from '../types';

const STATUS_OPTIONS: ApplicationStatus[] = [
  'Pending',
  'Shortlisted',
  'Selected',
  'Completed',
  'Rejected',
];

export const AdminDashboardPage: React.FC = () => {
  const {
    talents,
    jobs,
    applications,
    approveTalent,
    rejectTalent,
    updateApplicationStatus,
    rateApplication,
  } = useApp();

  const verifiedCount = talents.filter((t) => t.verified).length;
  const pendingTalents = talents.filter((t) => t.status === 'pending');
  const openJobsCount = jobs.filter((j) => j.status === 'open').length;
  const completedCount = applications.filter((a) => a.status === 'Completed').length;

  return (
    <AppShell mode="admin">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-[38px] font-extrabold tracking-tight text-white">
            Admin Dashboard
          </h1>
          <p className="mt-1.5 text-[15px] sm:text-base text-[#A7A7B8]">
            Verify talent, post jobs and assign work.
          </p>
        </div>

        <Link
          to="/admin/post-job"
          className="zdots-btn-primary px-5 py-3 text-sm inline-flex items-center justify-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Post a New Job
        </Link>
      </div>

      {/* 4 Admin Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <div className="zdots-card p-5">
          <p className="text-xs sm:text-sm text-[#A7A7B8]">Total Talent</p>
          <p className="mt-2.5 text-3xl font-extrabold text-white">
            <CountUp value={verifiedCount} />
          </p>
        </div>
        <div className="zdots-card p-5">
          <p className="text-xs sm:text-sm text-[#A7A7B8]">Pending Approval</p>
          <p className="mt-2.5 text-3xl font-extrabold text-[#FFD166]">
            <CountUp value={pendingTalents.length} />
          </p>
        </div>
        <div className="zdots-card p-5">
          <p className="text-xs sm:text-sm text-[#A7A7B8]">Open Jobs</p>
          <p className="mt-2.5 text-3xl font-extrabold text-white">
            <CountUp value={openJobsCount} />
          </p>
        </div>
        <div className="zdots-card p-5">
          <p className="text-xs sm:text-sm text-[#A7A7B8]">Completed</p>
          <p className="mt-2.5 text-3xl font-extrabold text-[#35D07F]">
            <CountUp value={completedCount} />
          </p>
        </div>
      </div>

      {/* Pending Talent Approvals */}
      <section className="mb-10">
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">
          Pending talent approvals
        </h2>

        {pendingTalents.length === 0 ? (
          <div className="zdots-card p-7 text-center">
            <p className="text-base font-semibold text-white">All caught up!</p>
            <p className="mt-1 text-sm text-[#A7A7B8]">
              No pending talent applications waiting for verification.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {pendingTalents.map((applicant) => (
              <div
                key={applicant.id}
                className="zdots-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-12 h-12 rounded-full bg-[#3A5DFF] flex items-center justify-center text-lg font-bold text-white shrink-0">
                    {applicant.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-white truncate">{applicant.name}</h3>
                    <p className="text-sm text-[#A7A7B8] truncate">
                      {applicant.category} • {applicant.rate} •{' '}
                      <a
                        href={applicant.portfolioUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#9DB1FF] hover:text-white inline-flex items-center gap-1"
                      >
                        Portfolio
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => approveTalent(applicant.id)}
                    className="zdots-btn-primary px-5 py-2.5 text-sm cursor-pointer"
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => rejectTalent(applicant.id)}
                    className="zdots-btn-secondary px-5 py-2.5 text-sm text-[#A7A7B8] hover:text-white cursor-pointer"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Job Applications Management + Post-Work Rating */}
      <section>
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">
          Job applications &amp; ratings
        </h2>

        <div className="space-y-4">
          {applications.map((app) => (
            <div
              key={app.id}
              className="zdots-card p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-base sm:text-lg font-bold text-white">{app.jobTitle}</h3>
                  <StatusBadge status={app.status} />
                </div>
                <p className="mt-1 text-sm text-[#A7A7B8]">
                  Applicant: <span className="text-white">{app.talentName}</span> • {app.appliedAt}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <select
                  aria-label={`Status for ${app.jobTitle}`}
                  value={app.status}
                  onChange={(e) =>
                    updateApplicationStatus(app.id, e.target.value as ApplicationStatus)
                  }
                  className="bg-[#101018] border border-[#262633] rounded-xl px-3 py-2 text-xs font-medium text-white outline-none focus:border-[#3A5DFF]"
                >
                  {STATUS_OPTIONS.map((st) => (
                    <option key={st} value={st} className="bg-[#101018]">
                      {st}
                    </option>
                  ))}
                </select>

                {/* Admin post-work star rating */}
                <div className="inline-flex items-center gap-1 bg-[#101018] border border-[#262633] rounded-xl px-2.5 py-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => rateApplication(app.id, star)}
                      className="p-0.5 cursor-pointer"
                      aria-label={`Rate ${star} stars`}
                    >
                      <Star
                        className={`w-3.5 h-3.5 transition-colors ${
                          (app.adminRating ?? 0) >= star
                            ? 'fill-[#FFD166] text-[#FFD166]'
                            : 'text-[#6E6E80] hover:text-[#FFD166]'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
};
