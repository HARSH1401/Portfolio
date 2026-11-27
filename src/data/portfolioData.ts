export interface ProfileConfig {
  name: string;
  monogram: string;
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
  context: string;
  accent?: 'primary' | 'signal';
}

export interface LifecycleStage {
  step: string;
  code: string;
  title: string;
  system: string;
  latencyOrGain: string;
  status: string;
  summary: string;
  telemetry: Array<{ key: string; val: string; tone?: 'signal' | 'primary' }>;
  stack: string[];
}

export interface Engagement {
  id: string;
  company: string;
  role: string;
  period: string;
  clientOrOrg: string;
  location: string;
  focus: string;
  highlights: string[];
  outcomes: Array<{ metric: string; detail: string }>;
  stack: string[];
}

export interface FeaturedSystem {
  id: string;
  tag: string;
  title: string;
  organization: string;
  problem: string;
  architecture: string;
  impact: string;
  stack: string[];
  repoUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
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
  monogram: 'HS',
  role: 'Software Engineer · Digital Specialist Engineer @ Infosys',
  headline: 'Post-trade infrastructure and Java microservices built for zero-break scale.',
  summary:
    'Software Engineer with 4+ years building Java and Spring Boot microservices, REST APIs, and event-driven systems. Deep hands-on experience in post-trade financial workflows—trade booking, SOD/EOD positions, reconciliation, and P&L reporting—paired with cloud migration and AI-accelerated engineering.',
  location: 'Bengaluru, India',
  email: 'vickysahu778@gmail.com',
  phone: '+91 7000331742',
  githubUrl: 'https://github.com/HARSH1401',
  githubHandle: 'HARSH1401',
  resumePdfPath: './Harsh_Sahu_Resume.pdf',
};

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: '40%',
    label: 'Faster trade bookings',
    context: 'Led migration of client booking flow to Coloma (Contract Lot Matcher) for Goldman Sachs.',
    accent: 'primary',
  },
  {
    value: '100+',
    label: 'Trading jobs migrated to cloud',
    context: 'Reduced infrastructure costs by 30% while lifting reliability and performance by 25%.',
    accent: 'signal',
  },
  {
    value: '40+',
    label: 'RESTful APIs shipped at GSTN',
    context: 'Microservices & self-cancellation APIs delivering 30% higher workflow efficiency.',
    accent: 'primary',
  },
  {
    value: '30%',
    label: 'Faster daily ops check-out',
    context: 'Built an AI-guided operations dashboard unifying Jira APIs and live system health.',
    accent: 'signal',
  },
];

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    step: '01',
    code: 'BOOKING',
    title: 'Trade Capture & Coloma Migration',
    system: 'Contract Lot Matcher · Synthetic & Derivatives',
    latencyOrGain: '40% faster bookings',
    status: 'MATCHED · PRODUCTION',
    summary:
      'Led the migration of the client trade booking flow onto Coloma (Contract Lot Matcher), streamlining synthetic instrument and derivatives ingestion across the full trade lifecycle.',
    telemetry: [
      { key: 'Instrument Class', val: 'Synthetic Equity / Derivatives' },
      { key: 'Booking Pipeline', val: 'Coloma Lot Matcher', tone: 'primary' },
      { key: 'Throughput Gain', val: '+40% faster trade booking', tone: 'signal' },
      { key: 'Lifecycle Exceptions', val: 'Zero-break routing', tone: 'signal' },
    ],
    stack: ['Java', 'Spring Boot', 'Microservices', 'REST APIs'],
  },
  {
    step: '02',
    code: 'POSITIONS',
    title: 'SOD / EOD Positions & Cloud Batch',
    system: '100+ Migrated Trading Jobs',
    latencyOrGain: '-30% infra cost · +25% perf',
    status: 'CLOUD SYNCED · SOD/EOD',
    summary:
      'Migrated 100+ on-premises trading batch jobs to the cloud and maintained accurate Start-of-Day and End-of-Day position snapshots across daily synthetic booking runs.',
    telemetry: [
      { key: 'Workloads Migrated', val: '100+ batch trading jobs', tone: 'primary' },
      { key: 'Infrastructure Cost', val: '30% reduction', tone: 'signal' },
      { key: 'Reliability & Speed', val: '+25% improvement', tone: 'signal' },
      { key: 'Position Cadence', val: 'Daily SOD & EOD cycles' },
    ],
    stack: ['AWS', 'Docker', 'Spring Batch', 'Jenkins CI/CD'],
  },
  {
    step: '03',
    code: 'RECON',
    title: 'Reconciliation, Breaks & AI RCA',
    system: 'End-to-End Post-Trade Support',
    latencyOrGain: 'Faster root-cause resolution',
    status: 'RECONCILED · ZERO BREAKS',
    summary:
      'Owned end-to-end production support for daily synthetic booking workflows—resolving trade lifecycle issues, breaks, and exceptions while using AI coding assistants to accelerate codebase root cause analysis.',
    telemetry: [
      { key: 'Support Ownership', val: 'End-to-end daily production' },
      { key: 'Break Triage', val: 'AI-assisted RCA & test fixes', tone: 'primary' },
      { key: 'Book Integrity', val: 'Positions kept accurate', tone: 'signal' },
      { key: 'Stakeholder Loop', val: 'Direct business-user triage' },
    ],
    stack: ['Java', 'SQL', 'AI Code Analysis', 'Automated Testing'],
  },
  {
    step: '04',
    code: 'OPS / P&L',
    title: 'P&L Reporting & Ops Check-Out Console',
    system: 'Jira APIs + System Health Telemetry',
    latencyOrGain: '30% faster daily check-out',
    status: 'SIGNED OFF · EOD READY',
    summary:
      'Architected and built an operations dashboard with AI-guided development that integrates Jira APIs and system health metrics to streamline P&L readiness and daily desk sign-off.',
    telemetry: [
      { key: 'Check-Out Time', val: '30% daily time saved', tone: 'signal' },
      { key: 'Integrations', val: 'Jira APIs + Health Metrics', tone: 'primary' },
      { key: 'Reporting Scope', val: 'Post-trade & P&L readiness' },
      { key: 'Build Approach', val: 'AI-guided full-stack UI' },
    ],
    stack: ['React', 'TypeScript', 'REST APIs', 'AI-Guided UI'],
  },
];

export const ENGAGEMENTS: Engagement[] = [
  {
    id: 'goldman-sachs',
    company: 'Infosys',
    role: 'Digital Specialist Engineer',
    period: 'Jun 2022 – Present',
    clientOrOrg: 'Goldman Sachs',
    location: 'Bengaluru, India',
    focus: 'Post-trade and synthetic trade booking systems',
    highlights: [
      'Led the migration of the client booking flow to Coloma (Contract Lot Matcher), streamlining synthetic instrument and derivatives trade booking across the full trade lifecycle.',
      'Owned end-to-end production support for daily synthetic trade booking systems, resolving trade lifecycle issues, breaks, and exceptions to keep SOD/EOD positions accurate.',
      'Used AI coding assistants to accelerate development, analyze large production codebases, and support root cause analysis—improving fix quality while owning and testing every change.',
      'Architected and built an operations dashboard with AI-guided development integrating Jira APIs and system health metrics.',
      'Migrated 100+ on-premises trading batch jobs to the cloud and collaborated directly with business users and global stakeholders to clarify requirements and resolve production incidents.',
    ],
    outcomes: [
      { metric: '40%', detail: 'Faster trade bookings via Coloma migration' },
      { metric: '100+', detail: 'On-prem trading jobs migrated to cloud' },
      { metric: '30% / 25%', detail: 'Infra cost savings / reliability & perf lift' },
      { metric: '30%', detail: 'Reduction in daily operational check-out time' },
    ],
    stack: [
      'Java',
      'Spring Boot',
      'REST APIs',
      'Coloma',
      'SQL',
      'AWS',
      'Docker',
      'Jenkins',
      'Jira APIs',
      'React / TypeScript',
      'AI Assistants',
    ],
  },
  {
    id: 'gstn',
    company: 'Infosys',
    role: 'Digital Specialist Engineer',
    period: 'Jun 2022 – Present',
    clientOrOrg: 'Goods and Services Tax Network (GSTN)',
    location: 'Bengaluru, India',
    focus: 'High-volume Java / Spring Boot microservices & event-driven batch processing',
    highlights: [
      'Designed and developed 40+ RESTful APIs, including taxpayer self-cancellation APIs, using Java, Spring Boot, and a microservices architecture.',
      'Built regulatory compliant forms (Annexure V & VI) using Spring MVC and Hibernate, streamlining structured submissions between taxpayers and tax officers.',
      'Optimized backend batch jobs using Spring Batch and Apache Kafka event-driven processing to raise throughput on high-volume runs.',
      'Enhanced digital workflows between tax officers and taxpayers and contributed actively in Agile/Scrum ceremonies and peer code reviews.',
    ],
    outcomes: [
      { metric: '40+', detail: 'RESTful APIs delivered (+30% efficiency)' },
      { metric: '100%', detail: 'Form compliance with 50% error reduction' },
      { metric: '25%', detail: 'Batch job performance gain via Spring Batch + Kafka' },
      { metric: '40%', detail: 'Communication efficiency lift for officer-taxpayer flows' },
    ],
    stack: [
      'Java',
      'Spring Boot',
      'Spring MVC',
      'Hibernate',
      'Spring Batch',
      'Apache Kafka',
      'Microservices',
      'REST APIs',
      'SQL',
      'GitLab',
    ],
  },
  {
    id: 'thesmartbridge',
    company: 'theSmartBridge',
    role: 'Machine Learning Intern',
    period: 'Jun 2021 – Aug 2021',
    clientOrOrg: 'Applied Computer Vision',
    location: 'Remote / India',
    focus: 'Deep-learning image classification web service',
    highlights: [
      'Developed "Garbage Classification with Images", a Convolutional Neural Network (CNN) model that categorizes waste streams from uploaded imagery.',
      'Implemented the image detection and inference endpoints using Python, Flask, Keras, and TensorFlow.',
    ],
    outcomes: [
      { metric: 'CNN', detail: 'Multi-class waste image classifier' },
      { metric: 'Flask API', detail: 'End-to-end model serving pipeline' },
    ],
    stack: ['Python', 'Flask', 'TensorFlow', 'Keras', 'CNN'],
  },
];

export const FEATURED_SYSTEMS: FeaturedSystem[] = [
  {
    id: 'coloma-migration',
    tag: 'POST-TRADE · GOLDMAN SACHS',
    title: 'Coloma Contract Lot Matcher Migration',
    organization: 'Goldman Sachs (via Infosys)',
    problem:
      'Legacy client booking paths added friction across synthetic instrument and derivatives trade capture and downstream lifecycle stages.',
    architecture:
      'Led migration of the client booking flow onto Coloma (Contract Lot Matcher), unifying trade lifecycle validation and position alignment across synthetic swaps and derivatives.',
    impact: 'Delivered 40% faster bookings and cleaner downstream trade lifecycle integrity.',
    stack: ['Java', 'Spring Boot', 'Microservices', 'Synthetic Instruments', 'Derivatives'],
  },
  {
    id: 'ops-health-dashboard',
    tag: 'OBSERVABILITY · AI-GUIDED',
    title: 'Post-Trade Operations & Jira Health Console',
    organization: 'Goldman Sachs (via Infosys)',
    problem:
      'Daily operational check-out required cross-checking multiple batch statuses, open incident tickets, and system health signals manually.',
    architecture:
      'Architected and built a unified operations dashboard using AI-guided development, aggregating live system health metrics alongside Jira API incident telemetry.',
    impact: 'Cut daily operational check-out time by 30% and accelerated morning production sign-off.',
    stack: ['TypeScript', 'React', 'Jira APIs', 'REST APIs', 'AI-Guided Development'],
  },
  {
    id: 'gstn-kafka-batch',
    tag: 'EVENT-DRIVEN · GSTN',
    title: 'GSTN Self-Cancellation APIs & Kafka Batch Pipeline',
    organization: 'Goods & Services Tax Network (via Infosys)',
    problem:
      'Taxpayer-officer workflows and statutory Annexure V & VI filings required strict compliance validation and scalable batch processing.',
    architecture:
      'Built 40+ Spring Boot REST microservices, Spring MVC/Hibernate compliant forms, and event-driven Spring Batch + Kafka pipelines.',
    impact:
      'Achieved 100% form compliance, 50% fewer errors, 40% better officer-taxpayer workflow efficiency, and 25% faster batch execution.',
    stack: ['Java', 'Spring Boot', 'Spring Batch', 'Kafka', 'Hibernate', 'Spring MVC'],
  },
  {
    id: 'garbage-classification',
    tag: 'OPEN SOURCE · COMPUTER VISION',
    title: 'Garbage Classification with Images',
    organization: 'theSmartBridge Internship',
    problem:
      'Automated waste sorting requires fast image categorization across recyclable and non-recyclable materials.',
    architecture:
      'Trained a Convolutional Neural Network using Keras and TensorFlow and wrapped image detection inference behind a lightweight Python Flask web interface.',
    impact: 'Built and published end-to-end CNN waste detection application.',
    stack: ['Python', 'TensorFlow', 'Keras', 'Flask', 'CNN'],
    repoUrl: 'https://github.com/HARSH1401/Garbage-Classification',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Java', 'TypeScript', 'SQL', 'JavaScript', 'Python', 'HTML', 'CSS'],
  },
  {
    category: 'Backend & Messaging',
    items: [
      'Spring Boot',
      'Spring MVC',
      'Hibernate',
      'REST APIs',
      'Microservices',
      'Spring Batch',
      'Kafka',
    ],
  },
  {
    category: 'Frontend Engineering',
    items: ['Angular', 'React', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    category: 'Cloud, DevOps & Testing',
    items: [
      'AWS',
      'Docker',
      'CI/CD (Jenkins)',
      'Git',
      'GitLab',
      'Cloud Migration of Batch Workloads',
      'Automated Testing',
    ],
  },
  {
    category: 'Post-Trade Financial Domain',
    items: [
      'Post-Trade Workflows',
      'Trade Booking',
      'Trade Lifecycle',
      'Positions (SOD & EOD)',
      'Reconciliation',
      'P&L Reporting',
      'Synthetic Instruments',
      'Derivatives',
    ],
  },
  {
    category: 'AI-Assisted Workflow & Tooling',
    items: [
      'AI Coding Assistants',
      'Codebase & Root Cause Analysis',
      'AI-Guided Dashboard Development',
      'IntelliJ',
      'VSCode',
      'Eclipse',
      'Antigravity',
    ],
  },
];

export const EDUCATION: EducationItem = {
  institution: 'Lakshmi Narain College of Technology',
  location: 'Bhopal, India',
  degree: 'B.Tech, Computer Science & Engineering',
  score: '8.87 CGPA',
  period: 'Jun 2018 – Jun 2022',
};

export const CERTIFICATIONS: Array<{ title: string; issuer: string }> = [
  {
    title: 'Infosys Certified Java SE8 Developer',
    issuer: 'Infosys',
  },
  {
    title: 'Infosys Certified Front End Web Developer',
    issuer: 'Infosys',
  },
];
