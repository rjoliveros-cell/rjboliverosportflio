export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  details?: string[];
}

export interface EducationItem {
  school: string;
  degree: string;
  year: string;
  honors?: string;
  level?: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface LeadershipRole {
  role: string;
  organization: string;
  year: string;
}

export enum Section {
  HOME = 'Home',
  ABOUT = 'About Me',
  PHILOSOPHY = 'My Teaching Philosophy',
  EXPERIENCE = 'Work Experiences',
  EDUCATION = 'Educational Background',
  SKILLS = 'Skills',
  CONTACT = 'Contact',
}