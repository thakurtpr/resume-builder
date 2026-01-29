
export interface Education {
  id: string;
  institution: string;
  location: string;
  degree: string;
  date: string;
}

export interface Experience {
  id: string;
  company: string;
  location: string;
  title: string;
  date: string;
  description: string[];
}

export interface Project {
  id: string;
  name: string;
  technologies: string;
  date: string;
  description: string[];
}

export interface SkillCategory {
  id: string;
  category: string;
  items: string;
}

export interface ResumeData {
  personalInfo: {
    fullName: string;
    phoneNumber: string;
    email: string;
    linkedin: string;
    github: string;
    website: string;
  };
  education: Education[];
  experience: Experience[];
  projects: Project[];
  skills: SkillCategory[];
}
