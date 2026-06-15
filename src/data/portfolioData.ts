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
  achievements?: string[]
  liveUrl?: string
  repoUrl?: string
  featured: boolean
}

export interface Experience {
  company: string
  role: string
  period: string
  description: string[]
  details?: string[]
}

export interface OSSContribution {
  id: string
  title: string
  description: string
  url: string
  stars?: number
  tech: string[]
}

export interface SkillCategory {
  category: string
  skills: string[]
}

export interface PortfolioData {
  personal: PersonalInfo
  projects: Project[]
  oss: OSSContribution[]
  skills: SkillCategory[]
  experience: Experience[]
}

export const portfolioData: PortfolioData = {
  personal: {
    name: 'Dipesh Singh',
    tagline: 'Engineering Manager | Full Stack & AI Enthusiast',
    bio: 'Engineering Manager with 11+ years of experience leading the delivery of cloud-native platforms and integrating AI-driven capabilities into healthcare imaging solutions. Proven track record of end-to-end ownership, cross-functional execution, and growing high-performing teams.',
    avatarUrl: '',
    resumeUrl: '/resume.pdf',
    socials: [
      { platform: 'github', url: 'https://github.com/dipeshsingh2012', label: 'GitHub' },
      { platform: 'linkedin', url: 'https://linkedin.com/in/dipeshsingh2012', label: 'LinkedIn' },
      { platform: 'email', url: 'mailto:dipesh.singh2012@gmail.com', label: 'Email' },
    ],
  },
  projects: [
    {
      id: 'imaging-ai-platform',
      title: 'Clinical Imaging AI Platform',
      description: 'Led the integration of AI-powered capabilities into imaging solutions, including image segmentation workflows and annotation platforms for AI model training and validation at OptymEdge.',
      tags: ['React', 'GraphQL', 'TypeScript', 'AWS', 'AI/ML', 'PostgreSQL'],
      achievements: [
        'Managed delivery across 3 engineering teams',
        'Operationalized AI-driven image segmentation workflows'
      ],
      imageUrl: '',
      featured: true,
    },
    {
      id: 'vistaprint-storefront',
      title: 'Vistaprint Storefront SSR',
      description: 'Drove migration from JAMstack to Server-Side Rendering (SSR), reducing CLS by ~30% and improving page latency for high-traffic e-commerce routes.',
      tags: ['Golang', 'React', 'SSR', 'REST APIs', 'Edge CDN'],
      imageUrl: '',
      repoUrl: 'https://github.com/dipeshsingh2012/upsell-recommendations',
      achievements: [
        'Reduced CLS by 25-30%',
        'Lowered p95 page latency by 20-30%'
      ],
      liveUrl: 'https://www.vistaprint.com',
      featured: true,
    },
    {
      id: 'groupe-io',
      title: 'Groupe.io Search & Microfrontends',
      description: 'Engineered search functionality for workflow integration with Camunda and developed scalable APIs for a microfrontend architecture powering modular applications.',
      tags: ['Node.js', 'Express.js', 'MongoDB', 'Elasticsearch'],
      imageUrl: '',
      repoUrl: 'https://github.com/dipeshsingh2012/workspace',
      featured: true,
    },
    {
      id: 'instavc',
      title: 'InstaVC Video Conferencing',
      description: 'Developed core features for InstaVC, a web-based video conferencing platform used by LMS providers and government agencies.',
      tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Meteor.js', 'Socket.io'],
      achievements: [
        'Developed authentication and event management systems',
        'Implemented real-time chat and file upload functionality'
      ],
      imageUrl: '',
      repoUrl: 'https://github.com/dipeshsingh2012/socket.io-tester',
      featured: false,
    },
  ],
  oss: [
    {
      id: 'code-review-agent',
      title: 'code-review-agent',
      description: 'An AI-powered agent designed to automate and assist in the code review process.',
      url: 'https://github.com/dipeshsingh2012/code-review-agent',
      stars: 1,
      tech: ['JavaScript', 'AI', 'Node.js'],
    },
    {
      id: 'figma-mcp',
      title: 'figma-mcp',
      description: 'Model Context Protocol (MCP) server implementation for Figma API integration.',
      url: 'https://github.com/dipeshsingh2012/figma-mcp',
      stars: 0,
      tech: ['JavaScript', 'MCP', 'Figma API'],
    },
    {
      id: 'atlassian-mcp',
      title: 'atlassian-mcp-client',
      description: 'A Model Context Protocol (MCP) client for interacting with Atlassian services.',
      url: 'https://github.com/dipeshsingh2012/atlassian-mcp-client',
      stars: 0,
      tech: ['JavaScript', 'MCP', 'Atlassian'],
    },
    {
      id: 'socket-io-tester',
      title: 'socket.io-tester',
      description: 'An electron app to connect to a socket.io server, subscribe to topics, and send messages.',
      url: 'https://github.com/dipeshsingh2012/socket.io-tester',
      stars: 0,
      tech: ['JavaScript', 'Electron', 'Socket.io'],
    },
    {
      id: 'update-notifier',
      title: 'update-notifier',
      description: 'Update notifications for your CLI app.',
      url: 'https://github.com/dipeshsingh2012/update-notifier',
      stars: 0,
      tech: ['JavaScript', 'Node.js'],
    },
  ],
  skills: [
    {
      category: 'Leadership',
      skills: ['Engineering Management', 'Stakeholder Communication', 'Roadmap & OKRs', 'People Management'],
    },
    {
      category: 'Frontend',
      skills: ['React.js', 'React Native', 'TypeScript', 'Redux', 'GraphQL/Apollo'],
    },
    {
      category: 'Backend',
      skills: ['Node.js', 'Golang', 'Express.js', 'REST APIs', 'WebSockets'],
    },
    {
      category: 'Cloud & DB',
      skills: ['AWS (Lambda, S3, CDK)', 'PostgreSQL', 'DynamoDB', 'MongoDB', 'Elasticsearch', 'Terraform'],
    },
  ],
  experience: [
    {
      company: 'OptymEdge (Emmes Group)',
      role: 'Engineering Manager',
      period: 'Jun 2025 – Present',
      description: ['Leading 3 engineering teams delivering core capabilities for clinical imaging platforms.'],
      details: [
        'Own end-to-end delivery across multiple workstreams, aligning execution with business priorities and regulatory requirements.',
        'Designed and reviewed HLDs, LLDs, API contracts, and data schemas ensuring scalability and security.',
        'Guided implementation of AWS-based backend services using Lambda, PostgreSQL, and DynamoDB via AWS CDK.',
        'Partner closely with Data Science and Product stakeholders to translate AI concepts into production-ready features.',
        'Drive people growth through structured one-on-ones, goal setting, and feedback.'
      ]
    },
    {
      company: 'Cimpress / Vistaprint',
      role: 'Lead Engineer / Engineering Manager',
      period: 'Sep 2021 – Jun 2025',
      description: ['Drove migration to SSR and improved performance for discovery and checkout funnels.'],
      details: [
        'Led a team of 5 engineers delivering customer-facing storefront experiences.',
        'Reduced CLS by ~25–30% by migrating from JAMstack to server-side rendering (SSR).',
        'Lowered p95 page latency by ~20–30% through caching and edge CDN strategies.',
        'Designed and built Golang-based REST APIs powering cross-sell recommendations.',
        'Mentored and coached engineers through performance cycles and career development.'
      ]
    },
    {
      company: 'Pramati Technologies',
      role: 'Senior Software Developer',
      period: 'Apr 2019 – Sep 2021',
      description: ['Engineered search functionality and microfrontend architecture for Groupe.io.'],
      details: [
        'Engineered search functionality for workflow integration with Camunda, improving process discoverability and automation efficiency.',
        'Developed scalable APIs for a microfrontend architecture powering modular applications (calendar, leave management).',
        'Optimized complex MongoDB queries and indexing strategies to reduce latency and improve database performance.'
      ]
    },
    {
      company: 'To The New',
      role: 'Senior Software Developer',
      period: 'Oct 2016 – Apr 2019',
      description: ['Led multiple projects and migrations to modern tech stacks.'],
      details: [
        'Led multiple projects including Kokaihop.se, Spisa.nu, and Trovvit.',
        'Migrated Spisa.nu to a modern stack, improving performance and maintainability.',
        'Acted as the primary engineering point of contact for stakeholders.'
      ]
    },
    {
      company: 'Peoplelink',
      role: 'Software Developer',
      period: 'Oct 2015 – Oct 2016',
      description: ['Developed core features for InstaVC, including authentication, event management, chat, and file uploads.'],
      details: [
        'Developed core features for InstaVC, a web-based video conferencing platform used by LMS providers and government agencies.',
        'Built functionality including authentication, event management, chat, and file uploads.'
      ]
    },
    {
      company: 'Aricent Technologies',
      role: 'Software Developer',
      period: 'Oct 2014 – Oct 2015',
      description: ['Implemented MVP WebRTC-based video conferencing solution.'],
      details: [
        'Implemented an MVP WebRTC-based video conferencing solution enabling real-time peer-to-peer communication.'
      ]
    },
  ],
}
