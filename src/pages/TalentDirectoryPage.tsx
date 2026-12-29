import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/initialData';

export const TalentDirectoryPage: React.FC = () => {
  const { talents } = useApp();
  const [selectedCat, setSelectedCat] = useState<string>('All');
  const [query, setQuery] = useState('');

  const verifiedTalents = useMemo(() => {
    return talents.filter((t) => {
      if (!t.verified) return false;
      const matchesCat = selectedCat === 'All' || t.category === selectedCat;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.skills.some((s) => s.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [talents, selectedCat, query]);

  return (
    <AppShell>
      <div className="mb-7">
        <h1 className="text-3xl sm:text-[38px] font-extrabold tracking-tight text-white">
          Talent Directory
        </h1>
        <p className="mt-1.5 text-[15px] sm:text-base text-[#A7A7B8]">
          Verified ZDOTS talent, contact hidden.
        </p>
      </div>

      {/* Search & Category Filter */}
      <div className="relative mb-5">
        <Search className="w-4 h-4 text-[#6E6E80] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search verified talent by name or skill..."
          className="zdots-input pl-11"
        />
      </div>

      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-7">
        {['All', ...CATEGORIES.map((c) => c.name)].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCat(cat)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
              selectedCat === cat
                ? 'bg-[#3A5DFF] text-white'
                : 'bg-[#15151D] text-[#A7A7B8] border border-[#262633] hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Verified Talent Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {verifiedTalents.map((talent) => (
          <div
            key={talent.id}
            className="zdots-card zdots-card-interactive p-6 text-center flex flex-col items-center"
          >
            <div className="w-16 h-16 rounded-full bg-[#3A5DFF] flex items-center justify-center text-2xl font-extrabold text-white mb-4">
              {talent.name.charAt(0).toUpperCase()}
            </div>
            <h2 className="text-lg font-bold text-white">{talent.name}</h2>
            <p className="text-sm text-[#A7A7B8] mt-0.5">{talent.category}</p>
            <p className="mt-3 text-xs font-semibold text-[#35D07F]">
              ✓ Verified • ★ {talent.rating ? talent.rating.toFixed(1) : 'New'}
            </p>
            <p className="mt-1.5 text-xs text-[#9DB1FF]">{talent.rate}</p>

            <Link
              to={`/talent/${talent.id}`}
              className="mt-5 w-full zdots-btn-secondary py-2.5 text-sm inline-flex items-center justify-center"
            >
              View Profile
            </Link>
          </div>
        ))}
      </div>
    </AppShell>
  );
};
