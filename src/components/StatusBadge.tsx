import React from 'react';
import { ApplicationStatus } from '../types';

interface StatusBadgeProps {
  status: ApplicationStatus | 'New' | 'Verified';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  switch (status) {
    case 'Selected':
      return (
        <span className="animate-badge-pop inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#123324] text-[#35D07F] border border-[#35D07F]/30">
          <span className="w-1.5 h-1.5 rounded-full bg-[#35D07F]" />
          Selected
        </span>
      );
    case 'Verified':
      return (
        <span className="animate-badge-pop inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-[#123324] text-[#35D07F] border border-[#35D07F]/30">
          ✓ Verified
        </span>
      );
    case 'New':
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#123324] text-[#35D07F] border border-[#35D07F]/25">
          New
        </span>
      );
    case 'Shortlisted':
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#FFD166]/12 text-[#FFD166] border border-[#FFD166]/30">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FFD166]" />
          Shortlisted
        </span>
      );
    case 'Pending':
      return (
        <span className="animate-pending-pulse inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/[0.06] text-[#A7A7B8] border border-[#262633]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#A7A7B8]" />
          Pending
        </span>
      );
    case 'Completed':
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#1D2447] text-[#9DB1FF] border border-[#3A5DFF]/35">
          <span className="w-1.5 h-1.5 rounded-full bg-[#3A5DFF]" />
          Completed
        </span>
      );
    case 'Rejected':
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#FF5C7A]/12 text-[#FF5C7A] border border-[#FF5C7A]/30">
          Rejected
        </span>
      );
  }
};
