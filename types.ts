
export interface Project {
  title: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
  image: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
  icon: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  points: string[];
}
