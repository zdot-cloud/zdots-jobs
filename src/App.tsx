import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { ApplyTalentPage } from './pages/ApplyTalentPage';
import { TalentDashboardPage } from './pages/TalentDashboardPage';
import { JobsPage } from './pages/JobsPage';
import { JobDetailsPage } from './pages/JobDetailsPage';
import { ApplicationsPage } from './pages/ApplicationsPage';
import { PublicProfilePage } from './pages/PublicProfilePage';
import { TalentDirectoryPage } from './pages/TalentDirectoryPage';
import { EditProfilePage } from './pages/EditProfilePage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { PostJobPage } from './pages/PostJobPage';
import { SettingsFaqPage } from './pages/SettingsFaqPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
};

const ToastHost: React.FC = () => {
  const { toast } = useApp();
  if (!toast) return null;

  const dotColor =
    toast.tone === 'warning'
      ? 'bg-[#FFD166]'
      : toast.tone === 'info'
        ? 'bg-[#3A5DFF]'
        : 'bg-[#35D07F]';

  return (
    <div className="fixed top-5 right-5 z-[60] max-w-sm animate-slide-up">
      <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#15151D]/95 backdrop-blur-xl border border-[#262633] shadow-2xl shadow-black/60 text-sm text-white">
        <span className={`w-2 h-2 rounded-full shrink-0 ${dotColor}`} />
        <span>{toast.text}</span>
      </div>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <ToastHost />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/apply" element={<ApplyTalentPage />} />
          <Route path="/dashboard" element={<TalentDashboardPage />} />
          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/jobs/:id" element={<JobDetailsPage />} />
          <Route path="/applications" element={<ApplicationsPage />} />
          <Route path="/talent" element={<TalentDirectoryPage />} />
          <Route path="/talent/:id" element={<PublicProfilePage />} />
          <Route path="/profile" element={<EditProfilePage />} />
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/post-job" element={<PostJobPage />} />
          <Route path="/settings" element={<SettingsFaqPage />} />
          <Route path="/faq" element={<SettingsFaqPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
