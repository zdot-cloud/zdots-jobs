import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { CountUp } from '../components/CountUp';
import { StatusBadge } from '../components/StatusBadge';
import { useApp } from '../context/AppContext';

export const TalentDashboardPage: React.FC = () => {
  const { currentUser, jobs, applications } = useApp();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), 240);
    return () => window.clearTimeout(t);
  }, []);

  const myApps = applications.filter((a) => a.talentId === currentUser.id);
  const activeAppsCount = myApps.filter(
    (a) => a.status === 'Pending' || a.status === 'Shortlisted' || a.status === 'Selected'
  ).length;
  const completedCount = myApps.filter((a) => a.status === 'Completed').length;
  const openJobs = jobs.filter((j) => j.status === 'open').slice(0, 3);

  return (
    <AppShell mode="talent">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-[38px] font-extrabold tracking-tight text-white">
          Dashboard
        </h1>
        <p className="mt-1.5 text-[15px] sm:text-base text-[#A7A7B8]">
          Welcome back, here is your ZDOTS work overview.
        </p>
      </div>

      {/* 4 Stat Cards with skeleton shimmer + count-up */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {loading ? (
          [0, 1, 2, 3].map((i) => (
            <div key={i} className="h-[112px] rounded-[20px] border border-[#262633] skeleton-shimmer" />
          ))
        ) : (
          <>
            <div className="zdots-card p-5">
              <p className="text-xs sm:text-sm text-[#A7A7B8]">Profile Status</p>
              <p
                className={`mt-2.5 text-2xl sm:text-[28px] font-bold ${
                  currentUser.verified ? 'text-[#35D07F]' : 'text-[#FFD166]'
                }`}
              >
                {currentUser.verified ? 'Verified' : 'Pending'}
              </p>
            </div>

            <div className="zdots-card p-5">
              <p className="text-xs sm:text-sm text-[#A7A7B8]">Applications</p>
              <p className="mt-2.5 text-2xl sm:text-[28px] font-bold text-white">
                <CountUp value={activeAppsCount} suffix=" Active" />
              </p>
            </div>

            <div className="zdots-card p-5">
              <p className="text-xs sm:text-sm text-[#A7A7B8]">Completed Work</p>
              <p className="mt-2.5 text-2xl sm:text-[28px] font-bold text-white">
                <CountUp value={completedCount} suffix=" Tasks" />
              </p>
            </div>

            <div className="zdots-card p-5">
              <p className="text-xs sm:text-sm text-[#A7A7B8]">Rating</p>
              <p className="mt-2.5 text-2xl sm:text-[28px] font-bold text-[#FFD166]">
                {currentUser.rating ? `★ ${currentUser.rating.toFixed(1)}` : 'New'}
              </p>
            </div>
          </>
        )}
      </div>

      {/* New Jobs for you */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl sm:text-2xl font-bold text-white">New jobs for you</h2>
        <Link
          to="/jobs"
          className="text-sm font-semibold text-[#9DB1FF] hover:text-white transition-colors"
        >
          View all →
        </Link>
      </div>

      <div className="space-y-4">
        {openJobs.map((job) => (
          <Link
            key={job.id}
            to={`/jobs/${job.id}`}
            className="block zdots-card zdots-card-interactive p-5 sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h3 className="text-lg sm:text-[21px] font-bold text-white truncate">
                  {job.title}
                </h3>
                <p className="mt-1 text-sm text-[#A7A7B8]">
                  {job.category} • {job.location}
                </p>
                <p className="mt-3 text-[15px] font-medium text-[#9DB1FF]">
                  {job.budget} • Deadline: {job.deadline}
                </p>
              </div>
              <div className="shrink-0 flex flex-col items-end gap-2">
                <StatusBadge status="New" />
                <span className="text-xs font-semibold text-white bg-[#3A5DFF] px-3.5 py-1.5 rounded-full">
                  Apply
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8">
        <Link
          to="/profile"
          className="inline-flex items-center gap-2 text-[15px] sm:text-base font-semibold text-[#9DB1FF] hover:text-white transition-colors"
        >
          Complete your profile to get more work
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </AppShell>
  );
};
