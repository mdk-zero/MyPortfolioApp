export interface Skill {
  name: string;
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  codeUrl?: string;
}

export interface Certificate {
  id: string;
  title: string;
  url?: string;
}

export interface SocialLink {
  id: string;
  name: string;
  url: string;
}

export interface PortfolioProfile {
  name: string;
  tagline: string;
  bio: string;
  yearsOfExperience: number;
  projectsCompleted: number;
  certificatesCount: number;
  email: string;
  location: string;
  skills: Skill[];
  projects: Project[];
  certificates: Certificate[];
  socials: SocialLink[];
}

export const portfolioProfile: PortfolioProfile = {
  name: 'Linux Adona',
  tagline: 'Full Stack Developer',
  bio: 'Passionate full-stack developer with ~2 years of experience building scalable web applications. I enjoy creating seamless user experiences that combine beautiful design with secure development.',
  yearsOfExperience: 2,
  projectsCompleted: 15,
  certificatesCount: 14,
  email: 'linuxadona17@gmail.com',
  location: 'Balayan, Batangas, PH',
  skills: [
    { name: 'React', icon: 'react' },
    { name: 'React Native', icon: 'mobile-alt' },
    { name: 'Next.js', icon: 'cube' },
    { name: 'TypeScript', icon: 'code' },
    { name: 'Python', icon: 'python' },
    { name: 'Java', icon: 'java' },
    { name: 'C++', icon: 'cuttlefish' },
    { name: 'PHP', icon: 'php' },
    { name: 'Laravel', icon: 'laravel' },
    { name: 'MySQL', icon: 'database' },
    { name: 'PostgreSQL', icon: 'database' },
    { name: 'Supabase', icon: 'server' },
    { name: 'Tailwind', icon: 'wind' },
    { name: 'Figma', icon: 'figma' },
    { name: 'Git', icon: 'git-alt' },
  ],
  projects: [
    {
      id: 'coffee-shop-pos',
      title: 'Coffee Shop POS and Inventory Management',
      description:
        'A simple point of sale system for coffee orders and intelligent inventory management with real-time analytics and reporting.',
      technologies: ['PHP', 'JavaScript', 'MySQL'],
      liveUrl: 'https://broscafe.store',
      codeUrl: 'https://github.com/mdk-zero/Bros-Cafe',
    },
    {
      id: 'gatherly',
      title: 'Gatherly: Event Management System',
      description:
        'A centralized platform for Event Managers and Venue Owners for planning an event with the help of an AI Chatbot with real-time analytics and interactive charts.',
      technologies: ['PHP', 'JavaScript', 'MySQL', 'Python'],
      liveUrl: 'https://gather-ly.app',
      codeUrl: 'https://github.com/mdk-zero/Gatherly',
    },
    {
      id: 'transglobal-movers',
      title: 'Transglobal Movers Website',
      description:
        'Redesigned a legacy corporate website with a modern UI and improved UX, reducing bounce-prone navigation paths and integrating reCAPTCHA for spam-free quote submissions.',
      technologies: ['React', 'Tailwind CSS', 'JavaScript'],
      liveUrl: 'https://transglobalmovers.com',
    },
    {
      id: 'tuy-government',
      title: 'Tuy Government Website',
      description:
        'Built a custom CMS for a municipal government site, enabling non-technical staff to manage content and downloadable forms without developer intervention.',
      technologies: ['React', 'TypeScript', 'MySQL', 'Git'],
      liveUrl: 'https://tuybatangas.gov.ph',
    },
  ],
  certificates: [
    { id: 'cert-1', title: 'AI Fundamentals with IBM SkillsBuild' },
    { id: 'cert-2', title: 'Apply AI - Analyze Customer Reviews' },
    { id: 'cert-3', title: 'CCNA Switching Routing and Wireless Essentials' },
    { id: 'cert-4', title: 'Data Analytics Essentials' },
    { id: 'cert-5', title: 'English for IT 1' },
    { id: 'cert-6', title: 'English for IT 2' },
    { id: 'cert-7', title: 'Introduction to Data Science' },
    { id: 'cert-8', title: 'Introduction to Modern AI' },
    { id: 'cert-9', title: 'Introduction to Packet Tracer' },
    { id: 'cert-10', title: 'IoT Cybersecurity Webinar Certificate' },
    { id: 'cert-11', title: 'ITS - Data Analytics' },
    { id: 'cert-12', title: 'ITS - Databases' },
    { id: 'cert-13', title: 'ITS - Device Configuration and Management' },
    { id: 'cert-14', title: 'Microsoft Office Specialist' },
  ],
  socials: [
    { id: 'social-facebook', name: 'Facebook', url: 'https://www.facebook.com/Linux.Sale.Adona' },
    { id: 'social-github', name: 'GitHub', url: 'https://github.com/mdk-zero' },
  ],
};
