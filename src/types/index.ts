export type Theme = 'light' | 'dark';

export interface Project {
  slug: string;
  title: string;
  description: string;
  technologies: string[];
  imageUrl: string;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export interface ProjectCaseStudy {
  problem: string;
  audience: string;
  features: string[];
  decisions: {
    choice: string;
    rationale: string;
  }[];
  alternatives: {
    option: string;
    tradeoff: string;
  }[];
  challenge: string;
  nextSteps: string;
  quality: {
    testing: string;
    validation: string;
    security: string;
    bugFixes: string;
  };
}

export interface Experience {
  company: string;
  position: string;
  period: string;
  description: string[];
  location?: string;
  type?: string;
  impact?: string;
}
export interface Education {
  institution: string;
  degree: string;
  passingYear: string; 
  description: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  description: string;
  imageUrl?: string;
  credentialUrl?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}