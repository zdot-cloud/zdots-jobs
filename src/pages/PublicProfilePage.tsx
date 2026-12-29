import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ExternalLink, Lock, Mail, MessageCircle, X } from 'lucide-react';
import { Logo } from '../components/Logo';
import { StatusBadge } from '../components/StatusBadge';
import { LiquidBottomNav } from '../components/LiquidBottomNav';
import { useApp } from '../context/AppContext';

export const PublicProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { talents, currentUser } = useApp();
  const [hireModalOpen, setHireModalOpen] = useState(false);

  const talent = talents.find((t) => t.id === id) ?? currentUser;

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white pb-32 lg:pb-20">
      {/* Header */}
      <header className="max-w-[1040px] mx-auto px-5 sm:px-8 pt-7 pb-5 flex items-center justify-between">
        <Logo to="/" size="md" />
        <div className="flex items-center gap-3">
          <Link
            to="/talent"
            className="hidden sm:inline-block text-sm font-medium text-[#A7A7B8] hover:text-white transition-colors"
          >
            Talent Directory
          </Link>
          <button
            type="button"
            onClick={() => setHireModalOpen(true)}
            className="zdots-btn-primary px-5 py-2.5 text-sm cursor-pointer"
          >
            Hire via ZDOTS
          </button>
        </div>
      </header>

      <main className="max-w-[1040px] mx-auto px-5 sm:px-8 pt-6 animate-page-fade">
        {/* Profile Header Card */}
        <div className="zdots-card p-6 sm:p-9 mb-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
            <div className="w-24 h-24 rounded-full bg-[#3A5DFF] flex items-center justify-center text-4xl font-extrabold text-white shadow-xl shadow-[#3A5DFF]/30 shrink-0">
              {talent.name.charAt(0).toUpperCase()}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-center sm:justify-start">
                <h1 className="text-3xl sm:text-[42px] font-extrabold tracking-tight text-white">
                  {talent.name}
                </h1>
                {talent.verified && <StatusBadge status="Verified" />}
              </div>
              <p className="mt-2 text-base sm:text-lg text-[#A7A7B8]">
                {talent.category} • {talent.location}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center sm:justify-start gap-3">
                <a
                  href={talent.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="zdots-btn-secondary px-4 py-2 text-sm inline-flex items-center gap-2"
                >
                  View Portfolio
                  <ExternalLink className="w-3.5 h-3.5 text-[#9DB1FF]" />
                </a>
                <button
                  type="button"
                  onClick={() => setHireModalOpen(true)}
                  className="sm:hidden zdots-btn-primary px-5 py-2 text-sm cursor-pointer"
                >
                  Hire via ZDOTS
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* About & Skills */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
          <div className="lg:col-span-7 zdots-card p-6 sm:p-8">
            <h2 className="text-xl font-bold text-white mb-3">About</h2>
            <p className="text-[15px] sm:text-base text-[#A7A7B8] leading-relaxed">
              {talent.about}
            </p>
          </div>

          <div className="lg:col-span-5 zdots-card p-6 sm:p-8">
            <h2 className="text-xl font-bold text-white mb-4">Skills</h2>
            <div className="flex flex-wrap gap-2.5">
              {talent.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 rounded-full text-sm font-medium bg-[#1D2447] text-[#B9C6FF]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Rate, Availability & Privacy Banner */}
        <div className="zdots-card p-6 sm:p-8">
          <p className="text-lg sm:text-xl font-bold text-white flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="text-[#FFD166]">
              ★ {talent.rating ? `${talent.rating.toFixed(1)} (${talent.completedTasks} tasks)` : 'New talent'}
            </span>
            <span className="text-[#262633]">•</span>
            <span>Rate: {talent.rate}</span>
            <span className="text-[#262633]">•</span>
            <span className="text-[#35D07F]">{talent.availability}</span>
          </p>
          <p className="mt-3 text-sm sm:text-base text-[#A7A7B8] inline-flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#3A5DFF] shrink-0" />
            Phone and email are hidden. Contact through ZDOTS.
          </p>
        </div>
      </main>

      {/* Hire via ZDOTS Modal */}
      {hireModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setHireModalOpen(false)}
        >
          <div
            className="w-full sm:max-w-md bg-[#15151D] border border-[#262633] rounded-t-[28px] sm:rounded-[24px] p-6 sm:p-7 animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">Hire {talent.name} via ZDOTS</h3>
              <button
                type="button"
                onClick={() => setHireModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#101018] border border-[#262633] flex items-center justify-center text-[#A7A7B8] hover:text-white cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-[#A7A7B8] leading-relaxed mb-5">
              To protect talent privacy, personal phone numbers and email addresses are never
              exposed publicly. Reach out to the ZDOTS team with your project brief and we will
              assign <span className="text-white font-semibold">{talent.name}</span> to your task.
            </p>
            <div className="space-y-3">
              <a
                href={`mailto:hello@zdots.net?subject=Hire%20${encodeURIComponent(talent.name)}%20via%20ZDOTS%20Jobs`}
                className="zdots-btn-primary w-full py-3.5 text-sm inline-flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4" />
                Email ZDOTS Team (hello@zdots.net)
              </a>
              <a
                href="https://zdots.net"
                target="_blank"
                rel="noopener noreferrer"
                className="zdots-btn-secondary w-full py-3.5 text-sm inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-[#35D07F]" />
                Contact via zdots.net
              </a>
            </div>
          </div>
        </div>
      )}

      <LiquidBottomNav />
    </div>
  );
};
