export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  gpa: string;
  period: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface LanguageItem {
  id: string;
  name: string;
  level: string;
}

export interface CvData {
  fullName: string;
  subtitle: string;
  photoUrl: string;
  email: string;
  address: string;
  phone: string;
  github: string;
  website: string;
  about: string;
  skills: string[];
  languages: LanguageItem[];
  education: EducationItem[];
  experience: ExperienceItem[];
}
