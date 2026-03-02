export interface Service {
  slug: string;
  name: string;
  shortDescription: string;
  icon: string;
  heroDescription: string;
  painPoints: string[];
  steps: { title: string; description: string }[];
  deliverables: string[];
  idealFor: string[];
  faqs: FAQ[];
}

export interface Testimonial {
  name: string;
  title: string;
  clinic: string;
  city: string;
  quote: string;
  image?: string;
  rating: number;
}

export interface CaseStudy {
  slug: string;
  clinicName: string;
  city: string;
  serviceUsed: string[];
  challenge: string;
  solution: string;
  results: { metric: string; value: string }[];
  testimonial?: string;
  image?: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  coverImage?: string;
}
