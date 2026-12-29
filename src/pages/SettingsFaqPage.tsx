import React, { useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';
import { FAQ_ITEMS } from '../data/initialData';

export const SettingsFaqPage: React.FC = () => {
  const { settings, updateSettings, showToast } = useApp();
  const [faqOpen, setFaqOpen] = useState(true);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const [passwordModal, setPasswordModal] = useState(false);

  return (
    <AppShell>
      <div className="mb-8">
        <h1 className="text-3xl sm:text-[38px] font-extrabold tracking-tight text-white">
          Settings
        </h1>
        <p className="mt-1.5 text-[15px] sm:text-base text-[#A7A7B8]">
          Account, notifications and help.
        </p>
      </div>

      <div className="space-y-4">
        {/* Email notifications */}
        <div className="zdots-card p-6 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-white">Email notifications</h2>
            <p className="mt-1 text-sm text-[#A7A7B8]">Job alerts and application updates</p>
          </div>
          <button
            type="button"
            onClick={() => updateSettings({ emailNotifications: !settings.emailNotifications })}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
              settings.emailNotifications
                ? 'bg-[#1D2447] text-[#B9C6FF] border border-[#3A5DFF]/40'
                : 'bg-[#101018] text-[#A7A7B8] border border-[#262633]'
            }`}
          >
            {settings.emailNotifications ? 'On' : 'Off'}
          </button>
        </div>

        {/* Profile visibility */}
        <div className="zdots-card p-6 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-white">Profile visibility</h2>
            <p className="mt-1 text-sm text-[#A7A7B8]">Show my verified public profile</p>
          </div>
          <button
            type="button"
            onClick={() => updateSettings({ profileVisibility: !settings.profileVisibility })}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
              settings.profileVisibility
                ? 'bg-[#1D2447] text-[#B9C6FF] border border-[#3A5DFF]/40'
                : 'bg-[#101018] text-[#A7A7B8] border border-[#262633]'
            }`}
          >
            {settings.profileVisibility ? 'On' : 'Off'}
          </button>
        </div>

        {/* Password */}
        <div className="zdots-card p-6 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-white">Password</h2>
            <p className="mt-1 text-sm text-[#A7A7B8]">Change your account password</p>
          </div>
          <button
            type="button"
            onClick={() => setPasswordModal(true)}
            className="px-5 py-2 rounded-full text-sm font-semibold bg-[#1D2447] text-[#B9C6FF] border border-[#3A5DFF]/40 hover:bg-[#3A5DFF] hover:text-white transition-all cursor-pointer"
          >
            Change
          </button>
        </div>

        {/* Help / FAQ */}
        <div className="zdots-card p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-white">Help / FAQ</h2>
              <p className="mt-1 text-sm text-[#A7A7B8]">How verification and payment work</p>
            </div>
            <button
              type="button"
              onClick={() => setFaqOpen((v) => !v)}
              className="px-5 py-2 rounded-full text-sm font-semibold bg-[#1D2447] text-[#B9C6FF] border border-[#3A5DFF]/40 hover:bg-[#3A5DFF] hover:text-white transition-all cursor-pointer"
            >
              {faqOpen ? 'Hide' : 'Open'}
            </button>
          </div>

          {faqOpen && (
            <div className="mt-6 pt-5 border-t border-[#262633] space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
                const open = expandedIndex === idx;
                return (
                  <div
                    key={item.q}
                    className="rounded-2xl bg-[#101018] border border-[#262633] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedIndex(open ? null : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <span className="text-sm sm:text-[15px] font-semibold text-white">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#A7A7B8] shrink-0 transition-transform duration-200 ${
                          open ? 'rotate-180 text-[#3A5DFF]' : ''
                        }`}
                      />
                    </button>
                    {open && (
                      <div className="px-5 pb-4 text-sm text-[#A7A7B8] leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Password Modal */}
      {passwordModal && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setPasswordModal(false)}
        >
          <div
            className="w-full sm:max-w-md bg-[#15151D] border border-[#262633] rounded-t-[28px] sm:rounded-[24px] p-6 sm:p-7 animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-xl font-bold text-white">Change Password</h3>
              <button
                type="button"
                onClick={() => setPasswordModal(false)}
                className="w-8 h-8 rounded-full bg-[#101018] border border-[#262633] flex items-center justify-center text-[#A7A7B8] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setPasswordModal(false);
                showToast('Password updated successfully');
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm text-[#A7A7B8] mb-1.5">Current password</label>
                <input type="password" required placeholder="••••••••" className="zdots-input" />
              </div>
              <div>
                <label className="block text-sm text-[#A7A7B8] mb-1.5">New password</label>
                <input type="password" required placeholder="••••••••" className="zdots-input" />
              </div>
              <button type="submit" className="zdots-btn-primary w-full py-3.5 text-sm cursor-pointer">
                Update Password
              </button>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  );
};
