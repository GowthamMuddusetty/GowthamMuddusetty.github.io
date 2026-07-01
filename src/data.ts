import type {
  Stat, SkillGroup, Experience, Project, Education, Certification, Strength,
} from './types'

// ── EDIT YOUR CONTENT HERE ──────────────────────────────────────────

export const PROFILE = {
  name: 'Gowtham Muddusetty',
  title: 'Backend Engineer',
  location: 'Hyderabad, IN',
  email: 'gowtham171143@gmail.com',
  phone: '+91 79812 30066',
  linkedin: 'https://linkedin.com/in/gowtham-muddusetty',
  github: 'https://github.com/GowthamMuddusetty',
  resume: 'Gowtham_Muddusetty_Resume.pdf', // add this file to /public
  photo: 'profile.jpg',
  roles: ['Backend Engineer', 'Golang Developer', 'Microservices Architect', 'Distributed Systems Builder'],
  tagline: 'I build scalable, low-latency backend systems in Go — for real-time gaming and enterprise SaaS.',
  lead: 'I design and ship production Golang microservices with clean architecture, strong observability, and cloud-native deployment — delivering 10K+ events/sec at sub-100ms latency.',
  badges: ['Go', 'gRPC', 'Kafka', 'Kubernetes', 'PostgreSQL'],
}

export const STATS: Stat[] = [
  { value: '2+', label: 'Years backend' },
  { value: '10K+/s', label: 'Events processed' },
  { value: '<100ms', label: 'p99 latency' },
  { value: '30+', label: 'Tenant orgs served' },
]

// ── HERO SECTION (used only by pages/Home.tsx) ──────────────────────
// Rotating job titles — the first one is the default visible title.
export const HERO_ROLES = [
  'Backend Software Engineer',
  'Golang Backend Engineer',
  'Distributed Systems Engineer',
  'Microservices Engineer',
  'Cloud-Native Backend Developer',
]

// Concise, recruiter-facing summary (kept to ~3 lines).
export const HERO_SUMMARY =
  '3+ years building production Golang microservices and distributed systems — Kafka event pipelines, Kubernetes, and PostgreSQL — delivering high-throughput, cloud-native backends at scale.'

// Hero metrics with matching lucide icon names (resolved in Home.tsx).
export const HERO_STATS: { value: string; label: string; icon: string }[] = [
  { value: '3+', label: 'Years Experience', icon: 'Briefcase' },
  { value: '10K+/s', label: 'Events Processed', icon: 'Activity' },
  { value: '<100ms', label: 'p99 Latency', icon: 'Gauge' },
  { value: 'K8s', label: 'Kubernetes & Docker', icon: 'Container' },
  { value: 'Kafka', label: 'Event Pipelines', icon: 'Workflow' },
]

// ── ABOUT SECTION (used only by pages/About.tsx) ────────────────────
// Short lead-in for the intro card (one or two tight sentences).
export const ABOUT_INTRO: string[] = [
  'I’m a Backend Software Engineer who builds the parts of a system that decide whether it survives scale — event pipelines, data isolation, and observability.',
]

// Scannable highlight bullets for the intro card (recruiter-friendly).
export const ABOUT_HIGHLIGHTS: string[] = [
  '3+ years shipping production Golang backends',
  'Microservices & distributed systems design',
  'Kafka event pipelines at 10K+ events/sec',
  'Kubernetes (GKE) + Docker cloud-native delivery',
  'PostgreSQL data modeling with tenant isolation',
  'Sub-100ms p99 latency under peak load',
]

// Closing "how I work" line for the intro card.
export const ABOUT_APPROACH =
  'I work the full backend lifecycle — from schema and API design to containerized deployment and distributed tracing — keeping services fast, secure, and debuggable in production.'

// Compact professional info panel (right side of the summary row).
export const ABOUT_INFO: { label: string; value: string }[] = [
  { label: 'Role', value: 'Backend Software Engineer' },
  { label: 'Location', value: 'Hyderabad, India' },
  { label: 'Company', value: 'LCS Prime' },
  { label: 'Experience', value: '3+ years' },
  { label: 'Availability', value: 'Open to Software Engineering Roles' },
]

// Career Highlights — impact-first achievement cards.
export const CAREER_HIGHLIGHTS: { title: string; icon: string }[] = [
  { title: 'Built production Golang microservices', icon: 'Boxes' },
  { title: 'Kafka pipelines processing 10K+ events/sec', icon: 'Workflow' },
  { title: 'Kubernetes production deployments on GKE', icon: 'Cloud' },
  { title: 'Multi-tenant SaaS across 30+ organizations', icon: 'Building2' },
  { title: 'OpenTelemetry tracing & Datadog dashboards', icon: 'Eye' },
  { title: 'Sub-100ms p99 latency at scale', icon: 'Gauge' },
]

// "What I Build" — replaces the duplicated Hero stats.
// Each maps to a lucide icon resolved inside pages/About.tsx.
export const WHAT_I_BUILD: { title: string; desc: string; icon: string }[] = [
  { title: 'Distributed Systems', desc: 'Fault-tolerant services that stay consistent and fast as they scale out.', icon: 'Network' },
  { title: 'Microservices', desc: 'Cleanly bounded Go services with clear contracts and independent deploys.', icon: 'Boxes' },
  { title: 'Event-Driven Architecture', desc: 'Kafka pipelines processing 10K+ events/sec without touching live traffic.', icon: 'Workflow' },
  { title: 'Cloud-Native Apps', desc: 'Containerized workloads on GKE with Helm, CI/CD, and zero-downtime rollouts.', icon: 'Cloud' },
  { title: 'High-Performance APIs', desc: 'gRPC, REST, QUIC & UDP endpoints tuned for sub-100ms p99 latency.', icon: 'Gauge' },
  { title: 'Multi-Tenant SaaS', desc: 'Row-level tenant isolation and multi-realm auth across 30+ organizations.', icon: 'Building2' },
]

// Core strengths — impact-first, resolved to lucide icons in pages/About.tsx.
export const STRENGTHS: Strength[] = [
  { title: 'Event-Driven Architecture', desc: 'Kafka pipelines processing 10K+ events/sec asynchronously, without impacting live gameplay or requests.' },
  { title: 'API & Protocol Design', desc: 'gRPC, REST, Protobuf, QUIC & UDP contracts built for high-throughput, low-latency communication.' },
  { title: 'Cloud-Native Delivery', desc: 'Containerized Go services on Kubernetes (GKE) with Helm, CI/CD, and reproducible rollouts.' },
  { title: 'Observability & Reliability', desc: 'OpenTelemetry tracing and Datadog dashboards that cut mean-time-to-detect in production.' },
  { title: 'Multi-Tenant Security', desc: 'Multi-realm JWT auth and strict RBAC with zero cross-portal token reuse across 30+ tenants.' },
  { title: 'Data Modeling at Scale', desc: 'Multi-schema PostgreSQL with row-level isolation, plus CockroachDB, MongoDB & Redis where they fit.' },
]

export const PHILOSOPHY =
  'I care about systems that stay simple as they scale — clear boundaries, predictable performance, and observability built in from day one, not bolted on later.'

export const SKILL_GROUPS: SkillGroup[] = [
  { category: 'Backend', items: ['Go', 'Microservices', 'gRPC', 'REST APIs', 'Gin', 'Protobuf'] },
  { category: 'Cloud & DevOps', items: ['Docker', 'Kubernetes', 'Helm', 'GCP / GKE', 'CI/CD'] },
  { category: 'Data', items: ['PostgreSQL', 'CockroachDB', 'MongoDB', 'Redis', 'MySQL'] },
  { category: 'Messaging', items: ['Kafka', 'Event-Driven', 'QUIC', 'UDP', 'WebSocket'] },
  { category: 'Observability', items: ['OpenTelemetry', 'Datadog', 'Distributed Tracing'] },
  { category: 'Security', items: ['JWT', 'RBAC', 'Multi-tenant Auth'] },
]

export const EXPERIENCE: Experience[] = [
  {
    role: 'Backend Software Engineer',
    company: 'LCS Prime',
    companyShort: 'LCS',
    location: 'Hyderabad, India',
    date: 'Mar 2025 – Present',
    current: true,
    project: 'EVMS — Enterprise Vendor Management System',
    desc: 'Enterprise vendor management platform for organization onboarding, access control, and candidate pipelines.',
    scale: ['Multi-tenant SaaS', '30+ organizations', 'RBAC', 'Candidate onboarding', 'Recruiter workflows'],
    points: [
      'Architected a modular Go backend spanning Admin, Identity, Consulting, Files, Metrics and Audit services.',
      'Designed multi-realm JWT authentication with strict RBAC supporting 30+ tenant organizations.',
      'Engineered a multi-schema PostgreSQL architecture enabling complete tenant data isolation and immutable audit logging.',
      'Owned production delivery on GKE with Helm, containerized rollouts, and OpenTelemetry distributed tracing.',
    ],
    stack: ['Go', 'Gin', 'Kafka', 'PostgreSQL', 'JWT', 'Docker', 'Kubernetes', 'OpenTelemetry'],
    achievement: 'Designed and delivered a production-ready multi-tenant backend spanning Admin, Identity, Consulting, Metrics and File services.',
  },
  {
    role: 'Backend Developer',
    company: 'Gods and Heroes Studio',
    companyShort: 'G&H',
    location: 'Hyderabad, India',
    date: 'Feb 2024 – Feb 2025',
    project: 'Gods of Cricket — Real-Time 11v11 Multiplayer',
    desc: 'Real-time multiplayer cricket platform with live match simulation and blockchain-backed asset ownership.',
    scale: ['Real-time multiplayer', '22 concurrent players', '10K+ events/sec', 'Sub-100ms latency', 'Blockchain assets'],
    points: [
      'Built Go microservices driving real-time match state with sub-100ms latency under peak concurrent load.',
      'Engineered low-latency transport over gRPC, Protobuf, QUIC and UDP for 22 concurrent players across 1,000+ matches.',
      'Designed a Kafka event pipeline sustaining 10K+ events/sec, decoupled from the live gameplay loop.',
      'Optimized the data layer across CockroachDB, MongoDB and Redis for caching and real-time leaderboards.',
    ],
    stack: ['Go', 'gRPC', 'QUIC', 'Kafka', 'CockroachDB', 'Redis', 'Blockchain'],
    achievement: 'Reduced API latency below 100ms while processing 10K+ events/sec in a live multiplayer environment.',
  },
  {
    role: 'Graduate Trainee',
    company: 'Feuji Software Solutions',
    companyShort: 'FSS',
    location: 'Hyderabad, India',
    date: 'Feb 2023 – Sep 2023',
    project: 'Property Investment Platform',
    desc: 'Commercial real-estate platform connecting property owners, builders, and investors.',
    scale: ['REST APIs', '20+ endpoints', 'Role-based access', 'Full-stack delivery'],
    points: [
      'Built backend REST APIs with Spring Boot 2.7 and JPA across 20+ endpoints.',
      'Implemented JWT authentication and role-based authorization for sensitive financial data.',
      'Developed a responsive React.js frontend for property search, filtering, and management.',
    ],
    stack: ['Java', 'Spring Boot', 'JPA', 'React.js', 'MySQL', 'Maven'],
    achievement: 'Delivered a full-stack property investment platform with secure, role-based REST APIs.',
  },
]

// Experience section heading highlight chips.
export const EXPERIENCE_HIGHLIGHTS: string[] = [
  '3+ Years Experience',
  '3 Companies',
  'Enterprise SaaS',
  'Gaming Backend',
  'Go Specialist',
]

// ── PROJECTS ────────────────────────────────────────────────────────
// NOTE: Verify the grocery_shop GitHub URL and stack below.
// The last two are company projects (no public repo by design).
export const PROJECTS: Project[] = [
  {
    title: 'Grocery Shop',
    icon: 'ShoppingCart',
    type: 'Open Source',
    desc: 'A grocery shopping web application with authentication, cart management, and a full checkout flow over a clean REST API.',
    tags: ['REST APIs', 'Authentication', 'CRUD', 'Clean Architecture'],
    stack: ['Go', 'JWT', 'PostgreSQL', 'Docker'], // TODO: confirm real stack from repo
    github: 'https://github.com/GowthamMuddusetty/grocery_shop', // TODO: verify exact URL
    highlights: [
      'Built RESTful endpoints for products, cart, and order management.',
      'Implemented JWT-based authentication and protected user sessions.',
      'Designed data access with a clean repository-pattern architecture.',
    ],
    achievement: 'Implemented complete authentication, cart management, and checkout flow using a clean REST architecture.',
  },
  {
    title: 'EVMS — Enterprise Vendor Management System',
    icon: 'Building2',
    type: 'Production System · Enterprise SaaS',
    desc: 'Multi-tenant SaaS platform for vendor onboarding, RBAC, and candidate pipelines, built in Go.',
    tags: ['Multi-tenant SaaS', 'RBAC', '30+ organizations', 'Recruiter workflows'],
    stack: ['Go', 'Gin', 'PostgreSQL', 'Kafka', 'Docker', 'Kubernetes', 'OpenTelemetry'],
    company: true,
    highlights: [
      'Architected a modular Go backend across Admin, Identity, Consulting, Files, Metrics and Audit services.',
      'Engineered multi-realm JWT authentication with strict RBAC across 30+ tenants.',
      'Delivered production rollouts on GKE with Helm and OpenTelemetry tracing.',
    ],
    achievement: 'Delivered a production-ready multi-tenant backend supporting onboarding, RBAC, and recruiter workflows.',
  },
  {
    title: 'Gods of Cricket — Real-Time Multiplayer',
    icon: 'Gamepad2',
    type: 'Production System · Real-Time Gaming',
    desc: 'Real-time 11v11 cricket simulation with live match state and blockchain-backed asset ownership.',
    tags: ['Real-time multiplayer', '10K+ events/sec', 'Sub-100ms latency', 'Blockchain assets'],
    stack: ['Go', 'gRPC', 'QUIC', 'Kafka', 'CockroachDB', 'Redis'],
    company: true,
    highlights: [
      'Built Go microservices driving real-time match state under peak concurrent load.',
      'Engineered low-latency transport over gRPC, QUIC and UDP for 22 concurrent players.',
      'Optimized a Kafka pipeline sustaining 10K+ events/sec, decoupled from gameplay.',
    ],
    achievement: 'Sustained low-latency multiplayer communication supporting thousands of gameplay events per second.',
  },
]

// Projects section heading highlight chips.
export const PROJECT_HIGHLIGHTS: string[] = [
  '3+ Projects',
  'Go Backend',
  'Enterprise SaaS',
  'Open Source',
]

export const EDUCATION: Education = {
  degree: 'B.Sc. Computer Science',
  school: 'SDHR Degree College, Tirupati',
  years: '2018 – 2021',
}

export const CERTIFICATION: Certification = {
  title: 'Java Full Stack Development',
  org: 'Internship · Feuji Software Solutions',
  detail: 'Spring Boot · REST · React.js · MySQL',
}

export const SHEET_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbzg1jlDRIqkCLSbUpV7RR-GY9_a0CIBuz14oH3_Li-ymPSAIdLOtZNLn5M-2jl8ro5k/exec'