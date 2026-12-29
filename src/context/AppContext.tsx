import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ApplicationStatus,
  Category,
  JobApplication,
  JobPosting,
  TalentProfile,
  UserRole,
  UserSettings,
} from '../types';
import {
  INITIAL_APPLICATIONS,
  INITIAL_JOBS,
  INITIAL_TALENTS,
} from '../data/initialData';

interface ToastMessage {
  id: number;
  text: string;
  tone?: 'success' | 'info' | 'warning';
}

interface AppContextValue {
  role: UserRole;
  setRole: (role: UserRole) => void;
  currentUser: TalentProfile;
  talents: TalentProfile[];
  jobs: JobPosting[];
  applications: JobApplication[];
  settings: UserSettings;
  toast: ToastMessage | null;
  showToast: (text: string, tone?: 'success' | 'info' | 'warning') => void;
  loginAs: (role: 'talent' | 'admin', email?: string) => void;
  logout: () => void;
  submitTalentApplication: (data: {
    name: string;
    email: string;
    category: Category;
    skills: string;
    portfolioUrl: string;
    rate: string;
    availability: string;
    about: string;
  }) => void;
  updateCurrentProfile: (patch: Partial<TalentProfile>) => void;
  applyToJob: (jobId: string, note?: string) => boolean;
  approveTalent: (talentId: string) => void;
  rejectTalent: (talentId: string) => void;
  postJob: (job: {
    title: string;
    category: Category;
    budget: string;
    deadline: string;
    description: string;
    skillsNeeded: string;
    status: 'open' | 'draft';
  }) => void;
  updateApplicationStatus: (appId: string, status: ApplicationStatus) => void;
  rateApplication: (appId: string, rating: number) => void;
  updateSettings: (patch: Partial<UserSettings>) => void;
}

const STORAGE_KEY = 'zdots_jobs_state_v1';

interface PersistedState {
  role: UserRole;
  talents: TalentProfile[];
  jobs: JobPosting[];
  applications: JobApplication[];
  settings: UserSettings;
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        role: parsed.role ?? 'talent',
        talents: parsed.talents?.length ? parsed.talents : INITIAL_TALENTS,
        jobs: parsed.jobs?.length ? parsed.jobs : INITIAL_JOBS,
        applications: parsed.applications ?? INITIAL_APPLICATIONS,
        settings: parsed.settings ?? {
          emailNotifications: true,
          profileVisibility: true,
        },
      };
    }
  } catch {
    // ignore storage errors
  }
  return {
    role: 'talent',
    talents: INITIAL_TALENTS,
    jobs: INITIAL_JOBS,
    applications: INITIAL_APPLICATIONS,
    settings: {
      emailNotifications: true,
      profileVisibility: true,
    },
  };
}

const CATEGORY_SHORT: Record<Category, string> = {
  'Graphics Design': 'Design',
  'UI/UX Design': 'UI/UX',
  'Video Editing': 'Video',
  'Web Development': 'Development',
  SEO: 'SEO',
  'AI Automation': 'AI',
};

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadState);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  const showToast = (text: string, tone: 'success' | 'info' | 'warning' = 'success') => {
    const id = Date.now();
    setToast({ id, text, tone });
    window.setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 3200);
  };

  const currentUser =
    state.talents.find((t) => t.id === 'talent-me') ?? state.talents[0] ?? INITIAL_TALENTS[0];

  const setRole = (role: UserRole) => {
    setState((prev) => ({ ...prev, role }));
  };

  const loginAs = (role: 'talent' | 'admin', email?: string) => {
    setState((prev) => ({
      ...prev,
      role,
      talents: email
        ? prev.talents.map((t) => (t.id === 'talent-me' ? { ...t, email } : t))
        : prev.talents,
    }));
    showToast(role === 'admin' ? 'Signed in as ZDOTS Admin' : 'Welcome back to ZDOTS Jobs');
  };

  const logout = () => {
    setState((prev) => ({ ...prev, role: 'guest' }));
    showToast('Logged out', 'info');
  };

  const submitTalentApplication: AppContextValue['submitTalentApplication'] = (data) => {
    const newTalent: TalentProfile = {
      id: `talent-${Date.now()}`,
      name: data.name.trim(),
      email: data.email.trim(),
      category: data.category,
      skills: data.skills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      portfolioUrl: data.portfolioUrl.trim().startsWith('http')
        ? data.portfolioUrl.trim()
        : `https://${data.portfolioUrl.trim()}`,
      rate: data.rate.trim() || '৳5,000 / project',
      availability: data.availability.trim() || 'Available now',
      location: 'Bangladesh',
      about:
        data.about.trim() ||
        'Applying to join the verified ZDOTS talent pool.',
      verified: false,
      status: 'pending',
      rating: null,
      completedTasks: 0,
      appliedAt: 'Just now',
    };

    setState((prev) => ({
      ...prev,
      talents: [newTalent, ...prev.talents],
    }));
    showToast('Application submitted! ZDOTS will review and verify your profile.');
  };

  const updateCurrentProfile = (patch: Partial<TalentProfile>) => {
    setState((prev) => ({
      ...prev,
      talents: prev.talents.map((t) => (t.id === currentUser.id ? { ...t, ...patch } : t)),
    }));
    showToast('Profile updated successfully');
  };

  const applyToJob = (jobId: string, note?: string): boolean => {
    const job = state.jobs.find((j) => j.id === jobId);
    if (!job) return false;
    const already = state.applications.some(
      (a) => a.jobId === jobId && a.talentId === currentUser.id
    );
    if (already) {
      showToast('You already applied to this job', 'warning');
      return false;
    }

    const newApp: JobApplication = {
      id: `app-${Date.now()}`,
      jobId: job.id,
      jobTitle: job.title,
      talentId: currentUser.id,
      talentName: currentUser.name,
      category: job.category,
      appliedAt: 'Just now',
      status: 'Pending',
      note,
    };

    setState((prev) => ({
      ...prev,
      applications: [newApp, ...prev.applications],
      jobs: prev.jobs.map((j) =>
        j.id === jobId ? { ...j, applicantsCount: j.applicantsCount + 1 } : j
      ),
    }));
    showToast(`Applied to "${job.title}"`);
    return true;
  };

  const approveTalent = (talentId: string) => {
    setState((prev) => ({
      ...prev,
      talents: prev.talents.map((t) =>
        t.id === talentId ? { ...t, verified: true, status: 'approved' } : t
      ),
    }));
    showToast('Talent approved and verified ✓');
  };

  const rejectTalent = (talentId: string) => {
    setState((prev) => ({
      ...prev,
      talents: prev.talents.map((t) =>
        t.id === talentId ? { ...t, verified: false, status: 'rejected' } : t
      ),
    }));
    showToast('Application rejected', 'info');
  };

  const postJob: AppContextValue['postJob'] = (data) => {
    const newJob: JobPosting = {
      id: `job-${Date.now()}`,
      title: data.title.trim(),
      category: data.category,
      shortCategory: CATEGORY_SHORT[data.category],
      budget: data.budget.trim(),
      deadline: data.deadline.trim(),
      location: 'Remote',
      description: data.description.trim(),
      deliverables: [
        'Source files included',
        'Clean delivery on deadline',
        'Coordination via ZDOTS team',
      ],
      skillsNeeded: data.skillsNeeded
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      applicantsCount: 0,
      postedAt: 'Just now',
      status: data.status,
      isNew: true,
    };

    setState((prev) => ({
      ...prev,
      jobs: [newJob, ...prev.jobs],
    }));
    showToast(
      data.status === 'open'
        ? 'Job published to ZDOTS Jobs!'
        : 'Job saved as draft',
      data.status === 'open' ? 'success' : 'info'
    );
  };

  const updateApplicationStatus = (appId: string, status: ApplicationStatus) => {
    setState((prev) => ({
      ...prev,
      applications: prev.applications.map((a) =>
        a.id === appId ? { ...a, status } : a
      ),
    }));
    showToast(`Status updated to ${status}`);
  };

  const rateApplication = (appId: string, rating: number) => {
    setState((prev) => ({
      ...prev,
      applications: prev.applications.map((a) =>
        a.id === appId ? { ...a, adminRating: rating, status: 'Completed' } : a
      ),
    }));
    showToast(`Rated ★ ${rating}.0`);
  };

  const updateSettings = (patch: Partial<UserSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
    showToast('Settings saved');
  };

  return (
    <AppContext.Provider
      value={{
        role: state.role,
        setRole,
        currentUser,
        talents: state.talents,
        jobs: state.jobs,
        applications: state.applications,
        settings: state.settings,
        toast,
        showToast,
        loginAs,
        logout,
        submitTalentApplication,
        updateCurrentProfile,
        applyToJob,
        approveTalent,
        rejectTalent,
        postJob,
        updateApplicationStatus,
        rateApplication,
        updateSettings,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
