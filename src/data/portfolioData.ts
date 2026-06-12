export interface SocialLink {
  platform: string
  url: string
  label: string
}

export interface PersonalInfo {
  name: string
  tagline: string
  bio: string
  avatarUrl: string
  resumeUrl?: string
  socials: SocialLink[]
}

export interface Project {
  id: string
  title: string
  description: string
  tags: string[]
  imageUrl: string
  liveUrl?: string
  repoUrl?: string
  featured: boolean
}

export interface SkillCategory {
  category: string
  skills: string[]
}

export interface PortfolioData {
  personal: PersonalInfo
  projects: Project[]
  skills: SkillCategory[]
}

export const portfolioData: PortfolioData = {
  personal: {
    name: 'Your Name',
    tagline: 'Full-Stack Developer & Builder',
    bio: 'I build fast, accessible, and beautiful web applications.',
    avatarUrl: '',
    socials: [
      { platform: 'github', url: 'https://github.com', label: 'GitHub' },
      { platform: 'linkedin', url: 'https://linkedin.com', label: 'LinkedIn' },
    ],
  },
  projects: [
    {
      id: 'proj-001',
      title: 'Project One',
      description: 'A short description of what this project does.',
      tags: ['React', 'TypeScript', 'Vite'],
      imageUrl: '',
      repoUrl: 'https://github.com',
      featured: true,
    },
    {
      id: 'proj-002',
      title: 'Project Two',
      description: 'Another project showcasing your skills.',
      tags: ['Node.js', 'REST API'],
      imageUrl: '',
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com',
      featured: false,
    },
  ],
  skills: [
    { category: 'Languages', skills: ['TypeScript', 'JavaScript', 'Python'] },
    { category: 'Frontend', skills: ['React', 'Vite', 'MUI'] },
    { category: 'Backend', skills: ['Node.js', 'Express', 'REST APIs'] },
    { category: 'Tools', skills: ['Git', 'Docker', 'VS Code'] },
  ],
}
