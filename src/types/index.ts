import type { IconType } from 'react-icons';

export interface Technology {
  name: string;
  category: string;
  context: string;
  icon: IconType;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
  /**
   * Optional slot binding to place a capture next to a specific feature or
   * decision inside the case study page (e.g. 'built-0', 'built-1', 'decision-0', 'decision-1').
   * Leave omitted for the main cover image.
   */
  slot?: string;
}

export interface Project {
  id: string;
  title: string;
  status: 'staging' | 'deployed' | 'active' | 'study' | 'archived';
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
  docsUrl?: string;
  screenshots?: ProjectScreenshot[];
  featured: boolean;
}

export interface ExperienceItem {
  id: string;
  company: string;
  startDate: string;
  endDate?: string;
  current?: boolean;
  technologies?: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  startDate: string;
  endDate?: string;
  current?: boolean;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}
