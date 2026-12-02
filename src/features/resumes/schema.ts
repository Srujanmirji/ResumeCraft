import { z } from 'zod';
import type { ResumeContent } from './types';

const trimmedString = z.string().trim();

export const personalInfoDraftSchema = z.object({
  fullName: trimmedString.catch(''),
  contactEmail: trimmedString.catch(''),
  phone: trimmedString.catch(''),
  location: trimmedString.catch(''),
  portfolioUrl: trimmedString.catch(''),
});

export const educationEntrySchema = z.object({
  institution: trimmedString.catch(''),
  degree: trimmedString.catch(''),
  graduationYear: trimmedString.catch(''),
});

export const projectEntrySchema = z.object({
  name: trimmedString.catch(''),
  description: trimmedString.catch(''),
  url: trimmedString.catch(''),
});

export const resumeContentSchema = z.object({
  personal: personalInfoDraftSchema.default({
    fullName: '',
    contactEmail: '',
    phone: '',
    location: '',
    portfolioUrl: '',
  }),
  summary: trimmedString.catch(''),
  education: z.array(educationEntrySchema).default([]),
  skills: z.array(trimmedString).default([]),
  projects: z.array(projectEntrySchema).default([]),
});

export const exportPersonalInfoSchema = z.object({
  fullName: z.string().trim().min(1, 'Enter your full name before exporting.'),
  contactEmail: z
    .string()
    .trim()
    .min(1, 'Enter a contact email before exporting.')
    .pipe(z.email('Enter a valid contact email address.')),
});

export function createEmptyResumeContent(): ResumeContent {
  return {
    personal: {
      fullName: '',
      contactEmail: '',
      phone: '',
      location: '',
      portfolioUrl: '',
    },
    summary: '',
    education: [{ institution: '', degree: '', graduationYear: '' }],
    skills: [],
    projects: [{ name: '', description: '', url: '' }],
  };
}

export function normalizeSkillsInput(rawSkills: string): string[] {
  return rawSkills
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}

export function sanitizeSafeHttpUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function getNonEmptyEducation(content: ResumeContent) {
  return content.education.filter(
    (entry) =>
      entry.institution.trim() !== '' ||
      entry.degree.trim() !== '' ||
      entry.graduationYear.trim() !== ''
  );
}

export function getNonEmptyProjects(content: ResumeContent) {
  return content.projects.filter(
    (entry) =>
      entry.name.trim() !== '' ||
      entry.description.trim() !== '' ||
      entry.url.trim() !== ''
  );
}
