export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  features: string[];
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  location: string;
  description: string;
  featured: boolean;
  gradient: string;
}

export type ProjectCategory = 'residential' | 'agricultural' | 'commercial' | 'garden-rooms';

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQCategory {
  category: string;
  items: FAQItem[];
}

export interface NavLink {
  label: string;
  href: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  location: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}
