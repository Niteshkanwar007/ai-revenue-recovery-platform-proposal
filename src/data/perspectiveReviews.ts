import { PerspectiveReview } from '../types';

export const PERSPECTIVE_REVIEWS: PerspectiveReview[] = [
  {
    id: 'founder',
    title: 'Founder Perspective',
    role: 'Commercial Strategy & Market Scale',
    avatar: '👔',
    summary:
      'Strong commercial focus on non-linear scaling. The proposal clearly separates core software investment from tenant onboarding cost, protecting long-term gross margins.',
    confidenceScore: 94,
    keyWins: [
      'Configuration-first architecture prevents client-specific code forks as tenant volume grows.',
      'Clear financial upside: converts onboarding from a custom engineering cost into a fast administrative task.',
      'SaaS expansion framework is clearly mapped across 3 distinct product horizons.',
    ],
    unansweredQuestions: [
      'What specific self-service capabilities will tenant administrators have in Phase One versus relying on Shine Dezign support?',
      'How does the pricing model map to API infrastructure usage (AI token costs and SMS units)?',
    ],
    strategicMitigations: [
      'Define an explicit Administrative Self-Service Matrix during the Week 1 Discovery phase.',
      'Implement an automated tenant usage metering subsystem to align software pricing with underlying AI and messaging COGS.',
    ],
  },
  {
    id: 'cto',
    title: 'CTO / Solution Architect',
    role: 'Technical Quality & System Resilience',
    avatar: '💻',
    summary:
      'High-grade microservices architecture with clean layer separation. Provider-independent AI abstraction prevents model lock-in, and PostgreSQL + pgvector reduces database operational footprint.',
    confidenceScore: 92,
    keyWins: [
      'Clean 6-layer architecture with adapter patterns for CRMs (ServiceTitan, Housecall Pro, Jobber).',
      'Unified AI Gateway supporting OpenAI, Claude, and Gemini with model-fallback capabilities.',
      'PostgreSQL + pgvector avoids maintaining redundant external vector database clusters.',
    ],
    unansweredQuestions: [
      'How are CRM API rate limits handled across high-density multi-tenant workloads during peak morning hours?',
      'Will Row-Level Security (RLS) satisfy security compliance requirements for high-tier enterprise home service networks?',
    ],
    strategicMitigations: [
      'Incorporate Redis-backed token bucket rate-limiters and asynchronous queue backoff in the Integration Gateway.',
      'Design schema architecture to allow seamless migration from RLS shared tables to isolated tenant schemas for Tier-1 Enterprise clients.',
    ],
  },
  {
    id: 'pm',
    title: 'Product Manager',
    role: 'User Workflows & Roadmap Execution',
    avatar: '📋',
    summary:
      'Solid domain understanding of home service revenue recovery. Functional capabilities clearly cover missed estimate follow-up, lead reactivation, and human-in-the-loop governance.',
    confidenceScore: 90,
    keyWins: [
      'Human-in-the-loop review queues provide safety controls for AI communication.',
      'Visual drag-and-drop workflow designer allows non-technical team members to adjust campaign timing.',
      'Clear, measurable ROI metrics (recovered estimate revenue) displayed on administrative dashboards.',
    ],
    unansweredQuestions: [
      'What are the precise acceptance criteria for AI confidence thresholds triggering human intervention?',
      'How will field technicians interact with the system when on-site at a customer location?',
    ],
    strategicMitigations: [
      'Conduct user journey mapping for field technicians during Week 1 of Discovery.',
      'Specify configurable confidence score gates (e.g., <85% triggers manual review queue) within the AI Governance module.',
    ],
  },
  {
    id: 'investor',
    title: 'Investor Perspective',
    role: 'Enterprise Value & Risk Profile',
    avatar: '📈',
    summary:
      'High SaaS multi-tenant quality. The architecture mitigates major tech risk factors (AI lock-in, customized code branches, compliance exposure) while building strong long-term gross margin equity.',
    confidenceScore: 95,
    keyWins: [
      'Gross margin profile targets 80%+ software economics by avoiding client-specific custom codebases.',
      'Pervasive audit logging and TCPA compliance safeguards protect the business from legal and brand exposure.',
      'Phase Three product strategy establishes clear network effects via cross-tenant benchmarking.',
    ],
    unansweredQuestions: [
      'What is the expected platform infrastructure unit cost per active client tenant at scale?',
      'How defensible is the platform against competing AI wrappers or native CRM feature additions?',
    ],
    strategicMitigations: [
      'Build proprietary value through vertical-specific recovery workflow libraries and anonymized industry benchmark models.',
      'Establish cloud COGS financial models early in Phase One to prove unit economics.',
    ],
  },
];
