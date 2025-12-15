import { Experience, Project, Skill, SocialLink } from './types';

export const PERSONAL_INFO = {
  name: "Alex Sterling",
  title: "Senior Full-Stack Engineer",
  tagline: "Architecting scalable digital solutions with precision and creativity.",
  about: "I am a passionate software engineer with over 8 years of experience in building high-performance web applications. I specialize in the React ecosystem, cloud infrastructure, and AI integration. My goal is to bridge the gap between complex engineering and intuitive user experiences.",
  email: "alex.sterling@example.com",
  location: "San Francisco, CA",
};

export const SKILLS: Skill[] = [
  {
    category: "Frontend",
    items: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Three.js", "Framer Motion"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Python", "Go", "PostgreSQL", "Redis", "GraphQL"],
  },
  {
    category: "DevOps & Cloud",
    items: ["AWS", "Docker", "Kubernetes", "Terraform", "CI/CD Pipelines"],
  },
  {
    category: "AI & ML",
    items: ["Gemini API", "TensorFlow.js", "LangChain", "RAG Architecture"],
  },
];

export const EXPERIENCE: Experience[] = [
  {
    id: "1",
    role: "Senior Software Engineer",
    company: "TechNova Solutions",
    period: "2021 - Present",
    description: [
      "Led the migration of a legacy monolith to a microservices architecture using Go and gRPC.",
      "Improved frontend performance by 40% through code splitting and server-side rendering implementation.",
      "Mentored a team of 5 junior developers and established code quality standards.",
    ],
  },
  {
    id: "2",
    role: "Full Stack Developer",
    company: "Creative Pulse Agency",
    period: "2018 - 2021",
    description: [
      "Developed custom e-commerce solutions for high-profile clients using React and Node.js.",
      "Integrated third-party payment gateways and headless CMS platforms.",
      "Implemented automated testing pipelines, reducing bug reports by 25%.",
    ],
  },
  {
    id: "3",
    role: "Junior Web Developer",
    company: "StartUp Inc.",
    period: "2016 - 2018",
    description: [
      "Collaborated with designers to implement responsive UI components.",
      "Maintained internal tools and optimized database queries for reporting dashboards.",
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "Nebula Dashboard",
    description: "A real-time analytics dashboard for IoT devices, featuring live data visualization and anomaly detection.",
    technologies: ["React", "D3.js", "WebSockets", "AWS IoT"],
    imageUrl: "https://picsum.photos/600/400?random=1",
    link: "#",
    github: "#",
  },
  {
    id: "2",
    title: "Echo Chat",
    description: "A secure, end-to-end encrypted messaging application with AI-powered translation capabilities.",
    technologies: ["TypeScript", "Socket.io", "Gemini API", "Redis"],
    imageUrl: "https://picsum.photos/600/400?random=2",
    link: "#",
    github: "#",
  },
  {
    id: "3",
    title: "Vantage CMS",
    description: "A headless CMS designed for high-performance marketing sites with a visual block editor.",
    technologies: ["Next.js", "PostgreSQL", "Prisma", "Tailwind"],
    imageUrl: "https://picsum.photos/600/400?random=3",
    link: "#",
    github: "#",
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: "GitHub", url: "https://github.com", icon: "github" },
  { platform: "LinkedIn", url: "https://linkedin.com", icon: "linkedin" },
  { platform: "Twitter", url: "https://twitter.com", icon: "twitter" },
];
