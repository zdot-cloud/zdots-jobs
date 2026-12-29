export type Category =
  | 'Graphics Design'
  | 'UI/UX Design'
  | 'Video Editing'
  | 'Web Development'
  | 'SEO'
  | 'AI Automation';

export type ApplicationStatus = 'Pending' | 'Shortlisted' | 'Selected' | 'Completed' | 'Rejected';

export type UserRole = 'guest' | 'talent' | 'admin';

export interface TalentProfile {
  id: string;
  name: string;
  email: string; // Stored privately; never displayed on public profile
  category: Category;
  skills: string[];
  portfolioUrl: string;
  rate: string;
  availability: string;
  location: string;
  about: string;
  verified: boolean;
  status: 'pending' | 'approved' | 'rejected';
  rating: number | null; // null = "New"
  completedTasks: number;
  appliedAt: string;
}

export interface JobPosting {
  id: string;
  title: string;
  category: Category;
  shortCategory: string;
  budget: string;
  deadline: string;
  location: string;
  description: string;
  deliverables: string[];
  skillsNeeded: string[];
  applicantsCount: number;
  postedAt: string;
  status: 'open' | 'draft' | 'closed';
  isNew?: boolean;
}

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  talentId: string;
  talentName: string;
  category: Category;
  appliedAt: string;
  status: ApplicationStatus;
  note?: string;
  adminRating?: number;
}

export interface UserSettings {
  emailNotifications: boolean;
  profileVisibility: boolean;
}
