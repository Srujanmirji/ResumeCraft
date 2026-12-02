import type { ResumeContent } from './types';

export const SAMPLE_RESUME_TITLE = 'Frontend Engineering Intern';

export const SAMPLE_RESUME_CONTENT: ResumeContent = {
  personal: {
    fullName: 'Maya Lin',
    contactEmail: 'maya.lin@example.edu',
    phone: '+1 (555) 014-8290',
    location: 'Seattle, WA',
    portfolioUrl: 'https://mayalin.example.com',
  },
  summary:
    'First-year Computer Science undergraduate focused on accessible web interfaces, TypeScript fundamentals, and collaborative student software projects.',
  education: [
    {
      institution: 'Pacific Institute of Technology',
      degree: 'B.S. in Computer Science',
      graduationYear: 'Expected 2029',
    },
  ],
  skills: [
    'TypeScript',
    'React',
    'HTML & CSS',
    'Tailwind CSS',
    'Git',
    'PostgreSQL',
  ],
  projects: [
    {
      name: 'Campus Study Room Finder',
      description:
        'Built a responsive room availability tracker for student study groups with keyboard navigation and filterable floor maps.',
      url: 'https://github.com/example/study-room-finder',
    },
    {
      name: 'Coursework Deadline Planner',
      description:
        'Created a browser-based weekly assignment checklist with local persistence and color-contrast checked badges.',
      url: 'https://github.com/example/deadline-planner',
    },
  ],
};
