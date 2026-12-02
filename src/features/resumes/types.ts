export type P0TemplateId = 'classic';

export interface PersonalInfo {
  fullName: string;
  contactEmail: string;
  phone: string;
  location: string;
  portfolioUrl: string;
}

export interface EducationEntry {
  institution: string;
  degree: string;
  graduationYear: string;
}

export interface ProjectEntry {
  name: string;
  description: string;
  url: string;
}

export interface ResumeContent {
  personal: PersonalInfo;
  summary: string;
  education: EducationEntry[];
  skills: string[];
  projects: ProjectEntry[];
}

export interface ResumeSummaryRecord {
  id: string;
  title: string;
  template: P0TemplateId;
  updated_at: string;
}

export interface ResumeRecord extends ResumeSummaryRecord {
  owner_id: string;
  content: ResumeContent;
  created_at: string;
}
