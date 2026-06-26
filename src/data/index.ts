import type { Project, SkillCategory, SkillMatrixItem, Specialization, Experience, Education, SocialLink, NavigationItem } from '@/types'

export const navigation: NavigationItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export const projects: Project[] = [
  {
    id: 1,
    title: 'MeetNote',
    category: 'AI Assistant',
    overview: 'An AI-powered meeting assistant that captures conversations, converts speech to text, summarizes discussions, and answers follow-up questions using conversational AI.',
    challenges: ['Speech recognition accuracy', 'Long conversation handling', 'Prompt optimization', 'Conversation memory', 'API integration', 'Large transcript processing'],
    technologies: ['React', 'FastAPI', 'Python', 'OpenAI', 'Speech Recognition', 'MongoDB', 'Tailwind'],
    engineeringDecisions: 'FastAPI was chosen for its async capabilities and native Python support, making it ideal for handling concurrent API requests and integrating with OpenAI and speech recognition services. REST APIs provided a clean separation between frontend and backend, allowing independent scaling.',
    outcome: 'Demonstrated practical AI integration with modern backend architecture, handling real-time speech processing and conversational memory in a production-style application.',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 2,
    title: 'AI Resume Builder',
    category: 'Web Application',
    overview: 'A modern resume builder enabling users to create professional resumes through structured forms and export polished PDF documents.',
    challenges: ['Dynamic templates', 'State management', 'PDF rendering', 'Responsive editing', 'Live preview'],
    technologies: ['React', 'TypeScript', 'Tailwind', 'PDF Generation', 'Local Storage'],
    engineeringDecisions: 'TypeScript enforced type safety across form state and template schemas. Component architecture separated editor, preview, and export logic. Local Storage enabled persistence without backend infrastructure.',
    outcome: 'Delivered a fully functional resume builder with real-time preview and PDF export capability.',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 3,
    title: 'Crypto Portfolio Dashboard',
    category: 'Fintech',
    overview: 'A real-time cryptocurrency portfolio tracker using public APIs with interactive charts and portfolio analytics.',
    challenges: ['API rate limits', 'Caching', 'State synchronization', 'Responsive charts', 'Error handling'],
    technologies: ['React', 'Node.js', 'CoinGecko API', 'Tailwind', 'Charts'],
    engineeringDecisions: 'Client-side caching minimized API calls while keeping data fresh. State synchronization ensured portfolio summaries reflected实时 price updates without unnecessary re-renders.',
    outcome: 'Built a responsive dashboard with live market data and interactive visualizations.',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 4,
    title: 'Smart Feedback API',
    category: 'Backend System',
    overview: 'A REST API for customer feedback collection with AI-powered sentiment analysis to classify responses and generate insights.',
    challenges: ['Validation', 'Authentication', 'Logging', 'Rate limiting', 'Error handling', 'Scalable architecture'],
    technologies: ['FastAPI', 'Python', 'PostgreSQL', 'OpenAI', 'Docker', 'JWT'],
    engineeringDecisions: 'FastAPI provided automatic OpenAPI documentation and Pydantic validation. JWT secured endpoints. OpenAI integration included fallback handling. Docker ensured consistent deployment.',
    outcome: 'Delivered a production-ready API with sentiment analysis, secure authentication, and structured error handling.',
    liveUrl: '#',
    githubUrl: '#',
  },
]

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    icon: 'Code2',
    description: 'Building responsive, accessible and performant interfaces that feel smooth across every device.',
    technologies: ['React', 'Next.js', 'TypeScript', 'JavaScript ES6+', 'Tailwind CSS', 'HTML5', 'CSS3', 'Responsive Design', 'Accessibility', 'Animation'],
  },
  {
    id: 'backend',
    title: 'Backend Engineering',
    icon: 'Server',
    description: 'Designing scalable backend systems with secure authentication, efficient APIs and maintainable architecture.',
    technologies: ['Node.js', 'Express.js', 'Python', 'FastAPI', 'REST APIs', 'JWT Authentication', 'Role Based Access', 'API Validation', 'Middleware', 'Error Handling', 'Rate Limiting'],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: 'Database',
    description: 'Designing reliable data models while keeping applications fast and scalable.',
    technologies: ['MongoDB', 'PostgreSQL', 'Firebase', 'Firestore', 'SQL', 'Database Design', 'Migrations', 'Indexing'],
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    icon: 'Brain',
    description: 'Building intelligent software using modern AI tools and language models.',
    technologies: ['OpenAI', 'LLMs', 'Prompt Engineering', 'Speech Recognition', 'Natural Language Processing', 'Automation', 'Embeddings', 'AI Assistants'],
  },
  {
    id: 'cloud',
    title: 'Cloud & Deployment',
    icon: 'Cloud',
    description: 'Deploying production applications using modern cloud platforms and deployment workflows.',
    technologies: ['AWS', 'Vercel', 'Firebase Hosting', 'Docker', 'GitHub Actions', 'Environment Variables', 'CI/CD Basics', 'Domain Configuration', 'SSL', 'Performance Optimization'],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    icon: 'Wrench',
    description: 'Daily tools that improve productivity and software quality.',
    technologies: ['Git', 'GitHub', 'VS Code', 'Postman', 'Figma', 'Notion', 'Linux', 'Terminal', 'npm', 'pnpm', 'Vite'],
  },
]

export const expertiseMatrix: SkillMatrixItem[] = [
  {
    title: 'Frontend',
    skills: ['React', 'Next.js', 'Tailwind', 'TypeScript', 'Animation'],
    level: 'Comfortable',
  },
  {
    title: 'Backend',
    skills: ['Express', 'FastAPI', 'Authentication', 'REST APIs', 'Architecture'],
    level: 'Comfortable',
  },
  {
    title: 'AI',
    skills: ['Prompt Engineering', 'Speech AI', 'LLMs', 'Automation', 'Developer Tools'],
    level: 'Advanced',
  },
  {
    title: 'Infrastructure',
    skills: ['Docker', 'AWS', 'Firebase', 'Git', 'Deployment'],
    level: 'Comfortable',
  },
]

export const specializations: Specialization[] = [
  {
    title: 'AI Applications',
    description: 'Building intelligent assistants, speech recognition systems and LLM powered workflows.',
    icon: 'Brain',
  },
  {
    title: 'Modern Web Applications',
    description: 'Developing responsive, scalable applications with excellent user experience and reliable backend architecture.',
    icon: 'Globe',
  },
  {
    title: 'API Development',
    description: 'Creating secure REST APIs with authentication, validation, structured error handling and database integration.',
    icon: 'Zap',
  },
  {
    title: 'Debugging',
    description: 'Finding production issues systematically using logs, testing and careful investigation instead of guessing.',
    icon: 'Search',
  },
]

export const softSkills = [
  'Responsive Design',
  'Communication',
  'Problem Solving',
  'Team Collaboration',
  'Adaptability',
  'Time Management',
  'Analytical Thinking',
  'Continuous Learning',
]

export const currentToolbox = [
  'React', 'Next.js', 'Node.js', 'Python', 'FastAPI', 'MongoDB',
  'PostgreSQL', 'Docker', 'Git', 'Tailwind', 'Framer Motion',
]

export const experiences: Experience[] = [
  {
    title: 'Technical Support Engineer',
    description: 'Worked with customers to diagnose technical issues, troubleshoot production problems, identify API failures, investigate authentication issues and communicate solutions clearly.',
    highlights: ['Debugging', 'Problem Solving', 'Communication', 'Customer Experience'],
  },
  {
    title: 'Full Stack Development',
    description: 'Built modern web applications using React, Next.js, Express, FastAPI and PostgreSQL.',
    workedWith: ['Authentication', 'REST APIs', 'Responsive Design', 'Database Integration', 'Deployment'],
  },
  {
    title: 'Artificial Intelligence Projects',
    description: 'Designed intelligent software solutions integrating speech recognition, conversational AI and automation into practical products.',
    mention: 'MeetNote',
  },
]

export const education: Education = {
  degree: 'Bachelor of Science in Software Engineering',
  university: 'University of Engineering and Technology',
  years: '2022–2026',
  status: 'Graduated',
  description: 'Focused on software design, algorithms, database systems, operating systems, computer networks, artificial intelligence, and software project management.',
}

export const certifications = [
  { title: 'Cloud Computing', provider: 'AWS', status: 'Completed' },
  { title: 'Google AI', provider: 'Google', status: 'In Progress' },
  { title: 'Meta Frontend', provider: 'Meta', status: 'Completed' },
]

export const techStack = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'FastAPI',
  'MongoDB', 'PostgreSQL', 'Docker', 'AWS', 'Git', 'Tailwind CSS',
]

export const currentlyLearning = [
  'Large Language Models',
  'Agentic AI',
  'RAG Systems',
  'Cloud Architecture',
  'Docker',
  'Kubernetes',
]

export const socials: SocialLink[] = [
  { platform: 'GitHub', url: '#', icon: 'Github' },
  { platform: 'LinkedIn', url: '#', icon: 'Linkedin' },
  { platform: 'Email', url: 'mailto:ahmad.zeeshan@email.com', icon: 'Mail' },
]

export const workflowSteps = [
  { step: 'Discover', icon: 'Search', description: 'Understand the problem, constraints, and success criteria before writing any code.' },
  { step: 'Plan', icon: 'FileText', description: 'Break the problem into smaller pieces and choose the right tools for each part.' },
  { step: 'Prototype', icon: 'Layers', description: 'Build a minimal version to validate assumptions and surface edge cases early.' },
  { step: 'Develop', icon: 'Code2', description: 'Write clean, tested code with clear naming and proper separation of concerns.' },
  { step: 'Test', icon: 'CheckCircle', description: 'Verify functionality, check edge cases, and ensure nothing breaks unexpectedly.' },
  { step: 'Deploy', icon: 'Rocket', description: 'Ship with confidence using CI/CD, monitoring, and rollback strategies.' },
  { step: 'Improve', icon: 'TrendingUp', description: 'Gather feedback, measure performance, and iterate on what matters.' },
]

export const developerPhilosophy = [
  'I write code to be read. If it works but no one else can understand it, it will become a liability.',
  'I think before I type. The best solution is rarely the first one. I sketch ideas, question assumptions, and pick the simplest approach that solves the real problem.',
  'I break problems into small pieces. Large problems become manageable when decomposed into independent, testable units.',
  'I read the documentation. Stack Overflow is useful, but understanding the source material prevents mistakes that copy-paste cannot fix.',
  'I debug patiently. Replacing code randomly rarely helps. I isolate variables, read error messages carefully, and verify fixes with tests.',
  'I learn continuously. Software evolves quickly. I focus on fundamentals so new tools feel familiar rather than foreign.',
  'I work well with others. Clear communication, honest estimates, and respectful code reviews make teams stronger.',
]
