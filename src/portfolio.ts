import { Cloud, Code2, Database, Layers, Server, Wrench } from 'lucide-react';

export const profile = {
  name: 'Ngo Quang Phuc',
  location: 'Ho Chi Minh City, Vietnam',
  email: 'ngophuc2911@gmail.com',
  phone: '0962447792',
  github: 'https://github.com/ngophuc29',
  linkedin: 'https://www.linkedin.com/in/phuc-ngo-2685493a5/',
  resume: '/CV_NgoQuangPhuc.pdf',
};

export const experience = {
  company: 'Digitech Solutions',
  role: 'Full-stack Software Engineer',
  dates: 'Mar 2025 – Present',
  progression: 'Promoted from Frontend Developer Intern',
  contributions: [
    { title: 'CMS dashboards', detail: 'Built responsive dashboards and e-learning portals with React, Next.js, and TypeScript. Fixed hydration mismatches and simplified client state for large tables.' },
    { title: 'Form builder', detail: 'Built a drag-and-drop form builder with dynamic data binding and automated email workflows.' },
    { title: 'Backend', detail: 'Implemented Node.js and Express APIs for inventory and debt processing, and worked on tenant data isolation and database routing.' },
  ],
};

export const projects = [
  {
    id: 'megatrip',
    name: 'MegaTrip',
    category: 'Graduation project · Travel booking',
    summary: 'One booking platform for flights, buses, and tours.',
    detail: 'MegaTrip shares dashboard components across three booking flows and uses TanStack Query to manage server data throughout the app.',
    technologies: ['Next.js', 'TypeScript', 'TanStack Query', 'Tailwind CSS', 'Axios'],
    preview: { src: '/megatrip-booking.webp', alt: 'MegaTrip flight booking page with route, departure date, and passenger fields', width: 1105, height: 664 },
    code: 'https://github.com/ngophuc29/MegaTrip',
    demo: 'https://megatrip.id.vn/',
  },
  {
    id: 'chat',
    name: 'Real-time Chat',
    category: 'Messaging · Web app',
    summary: 'A responsive messaging app with media sharing, typing indicators, and online presence.',
    detail: 'I used cursor-based pagination to load older messages, Zustand for client state, and Socket.IO for live updates.',
    technologies: ['React', 'TypeScript', 'Zustand', 'Socket.IO', 'Node.js', 'MongoDB'],
    code: 'https://github.com/ngophuc29/newJourney',
    demo: 'https://new-journey-j9q5.vercel.app/',
  },
  {
    id: 'commerce',
    name: 'E-commerce Microservices',
    category: 'Personal project · Commerce',
    summary: 'An online store with MoMo checkout, Redis caching, and Cloudinary media storage.',
    detail: 'Node.js services run in Docker containers, with build and deployment workflows automated through Jenkins and GitHub Actions.',
    technologies: ['React', 'Express', 'MongoDB', 'Redis', 'Docker', 'MoMo', 'Jenkins', 'GitHub Actions'],
    code: 'https://github.com/ngophuc29/KT-TKPM_PROJECT',
    demo: 'https://kt-tkpm-project.vercel.app',
  },
];

export const skillGroups = [
  {
    name: 'Frontend',
    icon: Code2,
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'React Native', 'shadcn/ui', 'Ant Design', 'Framer Motion'],
  },
  {
    name: 'State & forms',
    icon: Layers,
    items: ['TanStack Query', 'Zustand', 'Redux Toolkit', 'React Hook Form', 'Zod', 'Axios'],
  },
  {
    name: 'Backend & real-time',
    icon: Server,
    items: ['Node.js', 'Express', 'REST APIs', 'Socket.IO', 'WebRTC', 'JWT', 'Google Auth', 'Firebase'],
  },
  {
    name: 'Databases & storage',
    icon: Database,
    items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Redis', 'Firestore', 'Prisma', 'Cloudinary'],
  },
  {
    name: 'Cloud & CI/CD',
    icon: Cloud,
    items: ['Docker', 'Docker Compose', 'GitHub Actions', 'Jenkins', 'Google Cloud', 'Vercel', 'Netlify'],
  },
  {
    name: 'Development tools',
    icon: Wrench,
    items: ['Git', 'GitHub', 'npm', 'Vite', 'Postman', 'Swagger UI', 'Figma', 'VS Code', 'Android Studio', 'YAML', 'JSON', 'Markdown', 'FreeMarker'],
  },
];
