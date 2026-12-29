import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';

const FILTER_PILLS = ['All', 'Design', 'UI/UX', 'Video', 'Development', 'SEO', 'AI'];

export const JobsPage: React.FC = () => {
  const { jobs, applications, currentUser } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'All';

  const [selectedFilter, setSelectedFilter] = useState(
    FILTER_PILLS.includes(initialCat) ? initialCat : 'All'
  );
  const [query, setQuery] = useState('');

  const appliedJobIds = useMemo(
    () => new Set(applications.filter((a) => a.talentId === currentUser.id).map((a) => a.jobId)),
    [applications, currentUser.id]
  );

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      if (job.status !== 'open') return false;
      const matchesCategory = selectedFilter === 'All' || job.shortCategory === selectedFilter;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.category.toLowerCase().includes(q) ||
        job.skillsNeeded.some((s) => s.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [jobs, selectedFilter, query]);

  const handleSelectFilter = (pill: string) => {
    setSelectedFilter(pill);
    if (pill === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: pill });
    }
  };

  return (
    <AppShell mode="talent">
      <div className="mb-7">
        <h1 className="text-3xl sm:text-[38px] font-extrabold tracking-tight text-white">Jobs</h1>
        <p className="mt-1.5 text-[15px] sm:text-base text-[#A7A7B8]">
          Real tasks from ZDOTS clients, matched to your skill.
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative mb-5">
        <Search className="w-4 h-4 text-[#6E6E80] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by title, skill, or category..."
          className="zdots-input pl-11"
        />
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-2 mb-6">
        {FILTER_PILLS.map((pill) => {
          const active = selectedFilter === pill;
          return (
            <button
              key={pill}
              type="button"
              onClick={() => handleSelectFilter(pill)}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                active
                  ? 'bg-[#3A5DFF] text-white shadow-lg shadow-[#3A5DFF]/30'
                  : 'bg-[#15151D] text-[#A7A7B8] border border-[#262633] hover:text-white hover:border-[#3A5DFF]/45'
              }`}
            >
              {pill}
            </button>
          );
        })}
      </div>

      {/* Jobs List */}
      {filteredJobs.length === 0 ? (
        <div className="zdots-card p-10 text-center">
          <p className="text-lg font-semibold text-white">No open jobs in this category yet</p>
          <p className="mt-1 text-sm text-[#A7A7B8]">
            Try another filter or check back soon for new ZDOTS client tasks.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredJobs.map((job) => {
            const hasApplied = appliedJobIds.has(job.id);
            return (
              <Link
                key={job.id}
                to={`/jobs/${job.id}`}
                className="block zdots-card zdots-card-interactive p-5 sm:p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h2 className="text-lg sm:text-[21px] font-bold text-white">{job.title}</h2>
                    <p className="mt-1 text-sm text-[#A7A7B8]">
                      {job.category} • {job.location}
                    </p>
                    <p className="mt-3 text-[15px] font-medium text-[#9DB1FF]">
                      {job.budget} • {job.deadline}
                    </p>
                  </div>
                  <div className="shrink-0">
                    {hasApplied ? (
                      <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#1D2447] text-[#9DB1FF] border border-[#3A5DFF]/35">
                        Applied
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold bg-[#123324] text-[#35D07F] border border-[#35D07F]/30">
                        Apply
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </AppShell>
  );
};
