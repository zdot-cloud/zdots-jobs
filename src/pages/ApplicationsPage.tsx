import React from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { StatusBadge } from '../components/StatusBadge';
import { useApp } from '../context/AppContext';

export const ApplicationsPage: React.FC = () => {
  const { applications, currentUser, role } = useApp();

  const list =
    role === 'admin'
      ? applications
      : applications.filter((a) => a.talentId === currentUser.id);

  return (
    <AppShell>
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl sm:text-[38px] font-extrabold tracking-tight text-white">
            {role === 'admin' ? 'All Applications' : 'My Applications'}
          </h1>
          <p className="mt-1.5 text-[15px] sm:text-base text-[#A7A7B8]">
            {role === 'admin'
              ? 'Review talent job applications and track statuses.'
              : 'Track every job you applied to.'}
          </p>
        </div>
        <Link
          to="/jobs"
          className="zdots-btn-secondary px-4 py-2.5 text-sm inline-flex items-center justify-center self-start sm:self-auto"
        >
          Browse Jobs
        </Link>
      </div>

      {list.length === 0 ? (
        <div className="zdots-card p-10 text-center">
          <p className="text-lg font-semibold text-white">No applications yet</p>
          <p className="mt-1.5 text-sm text-[#A7A7B8]">
            Explore open ZDOTS client tasks and submit your first application.
          </p>
          <Link to="/jobs" className="zdots-btn-primary inline-block mt-5 px-6 py-3 text-sm">
            Explore Jobs
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {list.map((app) => (
            <div
              key={app.id}
              className="zdots-card zdots-card-interactive p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <h2 className="text-lg sm:text-[21px] font-bold text-white">{app.jobTitle}</h2>
                <p className="mt-1 text-sm text-[#A7A7B8]">
                  {app.appliedAt}
                  {role === 'admin' ? ` • ${app.talentName}` : ''}
                </p>
                <p className="mt-2.5 text-sm font-medium text-[#9DB1FF]">
                  ZDOTS client work • {app.category}
                  {app.adminRating ? ` • ★ ${app.adminRating}.0` : ''}
                </p>
              </div>
              <div className="shrink-0 self-start sm:self-center">
                <StatusBadge status={app.status} />
              </div>
            </div>
          ))}
        </div>
      )}
    </AppShell>
  );
};
