export type Nullable<T> = T | null;

export type SocialPlatform = "GitHub" | "LinkedIn" | "Email" | "Instagram";

export interface NavItem {
  label: string;
  href: string;
}

export interface SectionNavItem {
  id: string;
  label: string;
}

export interface BasePageProps {
  title?: string;
  description?: string;
}

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  url: string;
}

export interface RailSocialLink {
  label: string;
  ariaLabel: string;
  url: string;
  external: boolean;
}

export interface Profile {
  name: string;
  role: string;
  targetRole: string;
  educationStatus: string;
  expectedGraduation: string;
  domicile: string;
  headline: string;
  shortBio: string;
  hero: {
    greeting: string;
    introName: string;
    paragraphs: [string, string, string];
    resumeLabel: string;
  };
  about: {
    headline: string;
    paragraphs: [string, string];
    highlights: [string, string, string];
    background: string;
    focus: string;
    workingStyle: string;
    currentlyLearning: string;
  };
  location: string;
  email: string;
  availability: string;
  resumeUrl: string;
  socials: SocialLink[];
}

export interface SkillItem {
  name: string;
}

export interface SkillCategory {
  category: "Languages" | "Backend" | "Database" | "QA & DevOps" | "Frontend & Mobile";
  items: SkillItem[];
}

export type ProjectStatus = "completed" | "in-progress" | "planned";

export interface ProjectStatusBadge {
  label: string;
  iconSrc: string;
}

export interface Project {
  title: string;
  slug: string;
  description: string;
  overview: string;
  objective: string;
  problem: string;
  imageProblem: string;
  process: string[];
  imageProcess: string;
  solution: string;
  keyFeatures: string[];
  lessonsLearned: string[];
  techStack: string[];
  toolsUsed?: string[];
  role: string;
  year: number;
  featured: boolean;
  enabled?: boolean;
  status: ProjectStatus;
  statusBadge: ProjectStatusBadge;
  demoUrl: Nullable<string>;
  sourceCodeUrl: Nullable<string>;
  caseStudyUrl: Nullable<string>;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  imageFit?: "cover" | "contain";
}

export interface Experience {
  role: string;
  company: string;
  type: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  techStack: string[];
  featured?: boolean;
  enabled?: boolean;
}

export interface Article {
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  slug: string;
  url: string;
  featured?: boolean;
}

declare global {
  interface Window {
    showAdminToast?: (message: string, isError?: boolean) => void;
    showAdminConfirm?: (
      message: string,
      title?: string,
      confirmLabel?: string,
      isDanger?: boolean,
    ) => Promise<boolean>;
    showAdminPrompt?: (
      message: string,
      defaultValue?: string,
      title?: string,
    ) => Promise<string | null>;
    showAdminAlert?: (message: string, title?: string) => Promise<void>;
  }
}
