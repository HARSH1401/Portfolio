export interface ProfileConfig {
  name: string;
  role: string;
  headline: string;
  summary: string;
  location: string;
  email: string;
  phone: string;
  githubUrl: string;
  githubHandle: string;
  resumePdfPath: string;
  /** Optional external profile URLs — populate when ready to publish links */
  linkedinUrl?: string;
  leetcodeUrl?: string;
}

export interface ImpactMetric {
  value: string;
  label: string;
}

export interface Engagement {
  id: string;
  title: string;
  organization: string;
  period: string;
  highlights: string[];
  stack: string;
}

export interface FeaturedSystem {
  id: string;
  title: string;
  context: string;
  description: string;
  stack: string;
  repoUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string;
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  score: string;
  period: string;
}

export const PROFILE: ProfileConfig = {
  name: 'Harsh Sahu',
  role: 'Software Engineer · Infosys (4+ years)',
  headline: 'Building post-trade infrastructure and Java microservices.',
  summary:
    'Software Engineer in Bengaluru with 4+ years building Java and Spring Boot microservices, REST APIs, and event-driven systems. Deep hands-on experience in post-trade financial workflows—trade booking, SOD/EOD positions, reconciliation, and P&L reporting—alongside cloud migration and AI-assisted development.',
  location: 'Bengaluru, India',
  email: 'vickysahu778@gmail.com',
  phone: '+91 7000331742',
  githubUrl: 'https://github.com/HARSH1401',
  githubHandle: 'HARSH1401',
  resumePdfPath: './Harsh_Sahu_Resume.pdf',
};

export const IMPACT_METRICS: ImpactMetric[] = [
  { value: '40%', label: 'Faster bookings via Coloma migration' },
  { value: '100+', label: 'Trading batch jobs moved to cloud' },
  { value: '40+', label: 'RESTful APIs built for GSTN' },
  { value: '30%', label: 'Faster daily ops check-out' },
];

export const ENGAGEMENTS: Engagement[] = [
  {
    id: 'goldman-sachs',
    title: 'Post-Trade & Trade Booking Systems',
    organization: 'Infosys · Client: Goldman Sachs, Bengaluru',
    period: 'Jun 2022 – Present',
    highlights: [
      'Led migration of the client booking flow to Coloma (Contract Lot Matcher) for synthetic instruments and derivatives, delivering 40% faster bookings.',
      'Owned end-to-end production support for daily synthetic trade booking systems, resolving lifecycle issues, breaks, and exceptions to keep SOD/EOD positions accurate.',
      'Architected an AI-guided operations dashboard integrating Jira APIs and system health metrics, cutting daily check-out time by 30%.',
      'Migrated 100+ on-premises trading jobs to the cloud, lowering infrastructure costs by 30% and lifting reliability and performance by 25%.',
      'Used AI coding assistants for codebase analysis and root cause analysis while collaborating directly with business users and global stakeholders.',
    ],
    stack: 'Java · Spring Boot · REST APIs · SQL · AWS · Docker · Jenkins · Jira APIs',
  },
  {
    id: 'gstn',
    title: 'Java / Spring Boot Microservices',
    organization: 'Infosys · Client: Goods and Services Tax Network (GSTN), Bengaluru',
    period: 'Jun 2022 – Present',
    highlights: [
      'Designed and built 40+ RESTful APIs, including self-cancellation APIs, improving workflow efficiency by 30%.',
      'Built statutory forms (Annexure V & VI) using Spring MVC and Hibernate, achieving 100% compliance and reducing errors by 50%.',
      'Optimized backend batch jobs using Spring Batch and Apache Kafka event-driven processing for a 25% performance gain.',
      'Streamlined communication workflows between tax officers and taxpayers (+40% efficiency) across Agile/Scrum code reviews.',
    ],
    stack: 'Java · Spring Boot · Spring MVC · Hibernate · Spring Batch · Kafka · GitLab',
  },
  {
    id: 'thesmartbridge',
    title: 'Machine Learning Intern',
    organization: 'theSmartBridge',
    period: 'Jun 2021 – Aug 2021',
    highlights: [
      'Built "Garbage Classification with Images", a Convolutional Neural Network categorizing waste types from uploaded imagery.',
      'Implemented model serving and image detection endpoints using Python, Flask, Keras, and TensorFlow.',
    ],
    stack: 'Python · Flask · TensorFlow · Keras · CNN',
  },
];

export const FEATURED_SYSTEMS: FeaturedSystem[] = [
  {
    id: 'coloma-migration',
    title: 'Coloma Contract Lot Matcher Migration',
    context: 'Goldman Sachs',
    description:
      'Migrated client synthetic instrument and derivatives booking flows onto Coloma, unifying full trade-lifecycle capture and delivering 40% faster bookings.',
    stack: 'Java · Spring Boot · Microservices · Synthetic Derivatives',
  },
  {
    id: 'ops-health-dashboard',
    title: 'Operations & Jira Health Console',
    context: 'Goldman Sachs',
    description:
      'Built an AI-guided operations console combining Jira APIs and live system health metrics, cutting daily operational check-out time by 30%.',
    stack: 'TypeScript · React · Jira APIs · REST APIs',
  },
  {
    id: 'gstn-kafka-batch',
    title: 'GSTN Self-Cancellation APIs & Kafka Batch Pipeline',
    context: 'GSTN',
    description:
      'Delivered 40+ Spring Boot REST APIs, 100%-compliant Annexure V & VI forms, and Kafka event-driven Spring Batch jobs with 25% faster throughput.',
    stack: 'Java · Spring Boot · Spring Batch · Kafka · Hibernate',
  },
  {
    id: 'garbage-classification',
    title: 'Garbage Classification with Images',
    context: 'theSmartBridge · Open Source',
    description:
      'Convolutional Neural Network trained with Keras/TensorFlow and served through a lightweight Python Flask web interface for waste image classification.',
    stack: 'Python · Flask · TensorFlow · Keras · CNN',
    repoUrl: 'https://github.com/HARSH1401/Garbage-Classification',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    items: 'Java, TypeScript, SQL, JavaScript, Python, HTML, CSS',
  },
  {
    category: 'Backend',
    items: 'Spring Boot, Spring MVC, Hibernate, REST APIs, Microservices, Spring Batch, Kafka',
  },
  {
    category: 'Frontend',
    items: 'Angular, React, TypeScript, JavaScript, HTML, CSS',
  },
  {
    category: 'Cloud & DevOps',
    items: 'AWS, Docker, CI/CD (Jenkins), Git, GitLab, Cloud Batch Migration, Automated Testing',
  },
  {
    category: 'Post-Trade Domain',
    items:
      'Post-Trade Workflows, Trade Booking, Trade Lifecycle, Positions (SOD & EOD), Reconciliation, P&L Reporting, Synthetic Instruments, Derivatives',
  },
  {
    category: 'AI & Tooling',
    items:
      'AI Coding Assistants, Codebase & Root Cause Analysis, AI-Guided Dashboards, IntelliJ, VSCode, Eclipse, Antigravity',
  },
];

export const EDUCATION: EducationItem = {
  institution: 'Lakshmi Narain College of Technology',
  location: 'Bhopal',
  degree: 'B.Tech, Computer Science & Engineering',
  score: '8.87 CGPA',
  period: 'Jun 2018 – Jun 2022',
};

export const CERTIFICATIONS: string[] = [
  'Infosys Certified Java SE8 Developer',
  'Infosys Certified Front End Web Developer',
];
