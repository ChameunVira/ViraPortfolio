import { LucideIcon } from 'lucide-react';
import { ComponentType, SVGProps } from 'react';

export type WireframeVariant = 'journal' | 'storefront' | 'checkout' | 'dashboard' | 'feed' | 'mobile';
export type ExperienceCategory = 'EDUCATION' | 'CAREER' | 'AWARD';
export type TechCategory = 'Backend' | 'Frontend' | 'Data' | 'Cloud & DevOps' | 'Tools' | 'Hardware';

export interface TechSkill {
  id: string;
  name: string;
  category: TechCategory;
  icon: string;
  brandColor: string;
}

export interface GalleryImage {
  src: string;
  caption: string;
}

export interface Project {
  slug: string;
  index: number;
  title: string;
  thumbnail: string;
  tagline: string;
  githubUrl?: string;
  liveUrl?: string;
  summary: string;
  idea: string[];
  keyFlows: string[];
  techStackIds: string[];
  accentColor: string;
  heroVariant: WireframeVariant;
  gallery: GalleryImage[];
}

export interface ExperienceItem {
  id: string;
  icon: LucideIcon;
  category: ExperienceCategory;
  period: string;
  title: string;
  refUrl?: string;
  organization: string;
  summary: string;
  details: string[];
}

export interface ProjectFilter {
  id: string;
  label: string;
  icon?: string;
}

export type BlogTag = 'dev' | 'backend' | 'frontend' | 'career' | 'tools' | 'thoughts' | 'tutorial';

export interface BlogPost {
  slug: string;
  index: number;
  title: string;
  cover: string;
  coverAlt: string;
  date: string;
  readingTime: number;
  tags: BlogTag[];
  excerpt: string;
  body: BlogSection[];
}

export interface BlogSection {
  type: 'paragraph' | 'heading' | 'list' | 'code' | 'quote';
  content: string;
  items?: string[];
  language?: string;
}

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

export interface ContactChannel {
  id: string;
  label: string;
  value: string;
  href: string;
  external?: boolean;
  copyValue?: string;
  icon: IconComponent;
}
