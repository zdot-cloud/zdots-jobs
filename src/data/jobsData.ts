export const ZDOTS_CONTACT = {
  brandName: "ZDOTS Jobs",
  parentBrand: "ZDOTS",
  parentUrl: "https://zdots.net",
  email: "contact@zdots.net",
  // Replace with your exact WhatsApp number in international format (digits only, e.g. "8801XXXXXXXXX")
  whatsappNumber: "",
  whatsappHandle: "@zdotsofficial",
  telegramUrl: "https://t.me/zdotsnet",
  discordUrl: "https://discord.gg/3kj2JdS9Mx",
  githubUrl: "https://github.com/zdot-cloud",
  linkedinUrl: "https://www.linkedin.com/company/zdots",
  instagramUrl: "https://www.instagram.com/zdotsofficial/",
  youtubeUrl: "https://www.youtube.com/@zdotsofficial",
  xUrl: "https://x.com/zdotsnet",
};

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  if (ZDOTS_CONTACT.whatsappNumber.trim()) {
    return `https://wa.me/${ZDOTS_CONTACT.whatsappNumber.replace(/\D/g, "")}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}

export function buildEmailUrl(subject: string, body: string): string {
  return `mailto:${ZDOTS_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export interface TalentCategory {
  id: string;
  name: string;
  shortLabel: string;
  department: string;
  workModes: string[];
  status: "Hiring Now" | "Featured" | "Open Pool";
  description: string;
  idealFor: string;
  skills: string[];
  accentColor: string;
}

export const TALENT_CATEGORIES: TalentCategory[] = [
  {
    id: "ui-ux",
    name: "UI/UX & Product Design",
    shortLabel: "UI/UX",
    department: "Design Studio",
    workModes: ["Remote", "Project-Based", "Part-Time"],
    status: "Featured",
    description:
      "Craft clean, Apple-inspired web interfaces, mobile app flows, and conversion-focused landing pages for ZDOTS products and client brands.",
    idealFor: "Figma Designers, Product Designers & Prototyping Specialists",
    skills: ["Figma", "Auto Layout", "Design Systems", "Web & App UI"],
    accentColor: "#0a84ff",
  },
  {
    id: "graphics",
    name: "Graphics & Brand Design",
    shortLabel: "Design",
    department: "Creative",
    workModes: ["Remote", "Per-Project"],
    status: "Hiring Now",
    description:
      "Create sharp brand identities, logos, social media kits, ad banners, and campaign posters for ZDOTS clients.",
    idealFor: "Logo Designers, Brand Artists & Social Visual Designers",
    skills: ["Illustrator", "Photoshop", "Branding", "Social Media"],
    accentColor: "#8e5cff",
  },
  {
    id: "video",
    name: "Video Editing & Motion",
    shortLabel: "Video",
    department: "Media & Reels",
    workModes: ["Remote", "Per-Video"],
    status: "Hiring Now",
    description:
      "Edit high-retention short-form reels, commercial ad creatives, product promos, and crisp motion typography.",
    idealFor: "Reels Editors, Motion Designers & Ad Creative Editors",
    skills: ["Premiere Pro", "After Effects", "CapCut Pro", "Color Grading"],
    accentColor: "#ff5c8a",
  },
  {
    id: "web-dev",
    name: "Web & App Development",
    shortLabel: "Development",
    department: "Engineering",
    workModes: ["Remote", "Project-Based", "Full-Time"],
    status: "Hiring Now",
    description:
      "Build fast, modern React, Next.js, Tailwind, WordPress, and full-stack web apps for ZDOTS internal tools and client projects.",
    idealFor: "Frontend, Full-Stack & WordPress Developers",
    skills: ["React", "TypeScript", "Next.js", "WordPress", "Tailwind"],
    accentColor: "#30d158",
  },
  {
    id: "seo",
    name: "SEO & Content Growth",
    shortLabel: "SEO",
    department: "Growth",
    workModes: ["Remote", "Monthly Retainer"],
    status: "Open Pool",
    description:
      "Run technical SEO audits, on-page optimization, keyword strategies, and organic traffic growth for e-commerce and SaaS websites.",
    idealFor: "Technical SEO Specialists & Content Strategists",
    skills: ["Technical SEO", "Search Console", "Ahrefs", "Content SEO"],
    accentColor: "#ff9f0a",
  },
  {
    id: "ai-automation",
    name: "AI & Workflow Automation",
    shortLabel: "AI",
    department: "Automation Lab",
    workModes: ["Remote", "Project-Based"],
    status: "Open Pool",
    description:
      "Design smart WhatsApp/Messenger AI lead bots, n8n/Make workflows, and automated business pipelines for modern teams.",
    idealFor: "AI Builders, n8n / Make Engineers & API Integrators",
    skills: ["n8n", "Make.com", "OpenAI / Gemini API", "Webhooks"],
    accentColor: "#2997ff",
  },
];

export interface OpenRole {
  id: string;
  title: string;
  category: string;
  shortCategory: string;
  compensation: string;
  type: string;
  location: string;
  deadline: string;
  description: string;
  skills: string[];
  highlighted?: boolean;
}

export const OPEN_ROLES: OpenRole[] = [
  {
    id: "role-uiux",
    title: "UI/UX Designer (Figma)",
    category: "UI/UX & Product Design",
    shortCategory: "UI/UX",
    compensation: "৳8,000 – ৳25,000 / project",
    type: "Remote · Project / Retainer",
    location: "Remote (Bangladesh / Global)",
    deadline: "Rolling Hiring",
    highlighted: true,
    description:
      "Design clean dark & light landing pages, web apps, and mobile UI flows in Figma with Auto Layout and reusable components.",
    skills: ["Figma", "Auto Layout", "Landing Pages", "Mobile UI"],
  },
  {
    id: "role-graphics",
    title: "Brand & Graphics Designer",
    category: "Graphics & Brand Design",
    shortCategory: "Design",
    compensation: "৳4,000 – ৳15,000 / project",
    type: "Remote · Per-Project",
    location: "Remote",
    deadline: "Urgent · Open Now",
    description:
      "Deliver modern logos, social media campaign creatives, and high-converting ad banners for ZDOTS clients.",
    skills: ["Illustrator", "Photoshop", "Logo Design", "Social Ads"],
  },
  {
    id: "role-video",
    title: "Short-Form Video & Reels Editor",
    category: "Video Editing & Motion",
    shortCategory: "Video",
    compensation: "৳2,500 – ৳8,000 / reel",
    type: "Remote · Per-Video",
    location: "Remote",
    deadline: "Open Now",
    description:
      "Edit crisp 30–60s product reels, commercial ads, and motion graphics with clean pacing, subtitles, and sound design.",
    skills: ["Premiere Pro", "After Effects", "Motion Text", "SFX"],
  },
  {
    id: "role-webdev",
    title: "Frontend / Full-Stack Developer",
    category: "Web & App Development",
    shortCategory: "Development",
    compensation: "৳10,000 – ৳40,000 / project",
    type: "Remote · Project / Part-Time",
    location: "Remote",
    deadline: "Open Now",
    description:
      "Build responsive React, TypeScript, Next.js, or WordPress websites with strong performance and pixel-accurate UI.",
    skills: ["React", "TypeScript", "Tailwind CSS", "WordPress"],
  },
  {
    id: "role-seo",
    title: "Technical SEO Specialist",
    category: "SEO & Content Growth",
    shortCategory: "SEO",
    compensation: "৳7,000 – ৳20,000 / audit",
    type: "Remote · Project / Retainer",
    location: "Remote",
    deadline: "Open Pool",
    description:
      "Audit websites, fix Core Web Vitals & on-page structure, configure schema markup, and build keyword growth roadmaps.",
    skills: ["Technical SEO", "On-Page", "Schema", "Search Console"],
  },
  {
    id: "role-ai",
    title: "AI & Automation Builder",
    category: "AI & Workflow Automation",
    shortCategory: "AI",
    compensation: "৳12,000 – ৳35,000 / workflow",
    type: "Remote · Project-Based",
    location: "Remote",
    deadline: "Open Pool",
    description:
      "Build AI customer support bots, WhatsApp/Messenger lead pipelines, and automated CRM workflows using n8n or Make.",
    skills: ["n8n", "Make.com", "LLM APIs", "Webhooks"],
  },
];

export const FAQ_ITEMS = [
  {
    question: "How do I apply for a job at ZDOTS?",
    answer:
      "Fill out the quick application form below and click either 'Apply via WhatsApp' or 'Apply via Email'—or message/email us directly with your name, skill category, portfolio link, and expected rate.",
  },
  {
    question: "Is there any application fee to join ZDOTS Jobs?",
    answer:
      "No. Applying to ZDOTS Jobs is 100% free. There are no paid memberships, boosts, or hidden fees.",
  },
  {
    question: "What should I include in my WhatsApp message or Email?",
    answer:
      "Include your full name, the role or skill category you are applying for, a link to your best work (Behance, Dribbble, GitHub, Google Drive, or YouTube), your expected rate, and your current availability.",
  },
  {
    question: "How does ZDOTS verify talent and assign work?",
    answer:
      "Our team manually reviews every portfolio submitted via Email or WhatsApp. Once verified, you are added to the ZDOTS talent pool and contacted directly whenever matching client work or team roles open up.",
  },
  {
    question: "Will my phone number or email be shared publicly?",
    answer:
      "Never. Your contact details stay strictly private with the ZDOTS hiring team and are never published on any public page.",
  },
];
