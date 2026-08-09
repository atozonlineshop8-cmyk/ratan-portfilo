export interface Project {
  id: string;
  title: string;
  category: 'web' | 'ai' | 'ecommerce' | 'admin' | 'landing';
  description: string;
  fullDescription: string;
  thumbnail: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  features: string[];
  architecture?: string;
  demoType: 'iframe' | 'mockup' | 'external';
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'Full Stack' | 'AI & IT' | 'Design & Media' | 'Business & Services';
  iconName: string;
  level: number; // 0 to 100
  description: string;
  experience: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  iconName: string;
  startingPrice: string;
  deliveryTime: string;
  popular?: boolean;
}

export interface TimelineItem {
  id: string;
  year: string;
  role: string;
  company: string;
  description: string;
  highlights: string[];
  type: 'experience' | 'education' | 'achievement';
}

export interface StatItem {
  label: string;
  value: string;
  subtext: string;
  iconName: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  service: string;
  budget: string;
  message: string;
}
