import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Briefcase,
  ClipboardList,
  LayoutDashboard,
  PlusCircle,
  Settings,
  ShieldCheck,
  User,
  Users,
} from 'lucide-react';
import { Logo } from './Logo';
import { LiquidBottomNav } from './LiquidBottomNav';
import { useApp } from '../context/AppContext';

interface AppShellProps {
  children: React.ReactNode;
  mode?: 'talent' | 'admin';
}

export const AppShell: React.FC<AppShellProps> = ({ children, mode }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { role, setRole, currentUser } = useApp();

  const effectiveMode: 'talent' | 'admin' =
    mode ?? (location.pathname.startsWith('/admin') ? 'admin' : role === 'admin' ? 'admin' : 'talent');

  const talentNav = [
    { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
    { label: 'Jobs', to: '/jobs', icon: Briefcase },
    { label: 'My Applications', to: '/applications', icon: ClipboardList },
    { label: 'Talent Directory', to: '/talent', icon: Users },
    { label: 'Profile', to: '/profile', icon: User },
    { label: 'Settings', to: '/settings', icon: Settings },
  ];

  const adminNav = [
    { label: 'Dashboard', to: '/admin', icon: LayoutDashboard },
    { label: 'Applications', to: '/applications', icon: ClipboardList },
    { label: 'Talent', to: '/talent', icon: Users },
    { label: 'Post a Job', to: '/admin/post-job', icon: PlusCircle },
    { label: 'Settings', to: '/settings', icon: Settings },
  ];

  const navItems = effectiveMode === 'admin' ? adminNav : talentNav;

  const isActive = (to: string) => {
    if (to === '/admin') return location.pathname === '/admin';
    if (to === '/jobs') return location.pathname.startsWith('/jobs');
    return location.pathname === to;
  };

  const switchRole = () => {
    if (effectiveMode === 'admin') {
      setRole('talent');
      navigate('/dashboard');
    } else {
      setRole('admin');
      navigate('/admin');
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-[264px] lg:fixed lg:inset-y-0 bg-[#101018] border-r border-[#262633] px-5 py-7 justify-between z-30">
        <div>
          <div className="px-3 mb-9">
            <Logo to="/" size="md" />
          </div>

          <nav className="space-y-1.5" aria-label="Sidebar Navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center gap-3 px-4 py-3 rounded-[14px] text-[15px] font-medium transition-all duration-200 ${
                    active
                      ? 'bg-[#3A5DFF]/15 text-white border border-[#3A5DFF]/35'
                      : 'text-[#A7A7B8] hover:text-white hover:bg-white/[0.04] border border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-[#3A5DFF]' : 'text-[#A7A7B8]'}`} />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Role Toggle for easy Talent / Admin switching */}
          <div className="mt-7 px-1">
            <button
              type="button"
              onClick={switchRole}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-[12px] bg-[#15151D] border border-[#262633] hover:border-[#3A5DFF]/50 text-xs text-[#A7A7B8] hover:text-white transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#3A5DFF]" />
                {effectiveMode === 'admin' ? 'Admin Mode' : 'Talent Mode'}
              </span>
              <span className="text-[#9DB1FF] font-medium">Switch</span>
            </button>
          </div>
        </div>

        {/* User Footer Card */}
        <Link
          to={effectiveMode === 'admin' ? '/admin' : `/talent/${currentUser.id}`}
          className="flex items-center gap-3 p-3 rounded-[16px] bg-[#15151D] border border-[#262633] hover:border-[#3A5DFF]/40 transition-colors"
        >
          <div className="w-10 h-10 rounded-full bg-[#3A5DFF] flex items-center justify-center font-bold text-sm text-white shrink-0">
            {currentUser.name.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white truncate">
              {effectiveMode === 'admin' ? 'Zihan (ZDOTS)' : currentUser.name}
            </p>
            <p className="text-xs text-[#A7A7B8] truncate">
              {effectiveMode === 'admin'
                ? 'Admin'
                : currentUser.verified
                  ? 'Verified Talent'
                  : 'Pending Verification'}
            </p>
          </div>
        </Link>
      </aside>

      {/* Mobile Top Header */}
      <header className="lg:hidden sticky top-0 z-30 bg-[#0B0B0F]/85 backdrop-blur-xl border-b border-[#262633]/80 px-5 py-3.5 flex items-center justify-between">
        <Logo to="/" size="sm" />
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={switchRole}
            className="px-3 py-1.5 rounded-full text-xs font-medium bg-[#15151D] border border-[#262633] text-[#9DB1FF]"
          >
            {effectiveMode === 'admin' ? 'Admin' : 'Talent'} ⇄
          </button>
          <Link
            to="/settings"
            className="w-8 h-8 rounded-full bg-[#15151D] border border-[#262633] flex items-center justify-center text-[#A7A7B8]"
            aria-label="Settings"
          >
            <Settings className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* Main Content — generous pb-32 on mobile so nothing hides behind floating liquid nav */}
      <main className="flex-1 lg:pl-[264px] min-w-0">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-6 lg:pt-10 pb-32 lg:pb-16 animate-page-fade">
          {children}
        </div>
      </main>

      {/* Exact Liquid Frosted Floating Bottom Navigation */}
      <LiquidBottomNav />
    </div>
  );
};
