import { ParagraphEvaluation } from '../types';

export const PARAGRAPH_EVALUATIONS: ParagraphEvaluation[] = [
  {
    id: 'eval-1',
    originalConcept:
      'The long-term success of this platform will be determined less by the AI models it integrates and more by how effectively customer-specific behavior is isolated through configuration.',
    refinedText:
      'The long-term commercial value of this platform will be determined less by the individual language models integrated today and more by how effectively customer-specific operational behavior is isolated through centralized configuration. Establishing this architectural boundary early ensures the platform scales efficiently without multiplying engineering maintenance.',
    partnerScore: {
      tier1Tone: true,
      soundsHuman: true,
      clientSpecific: true,
      teachesSomething: true,
      reducesUncertainty: true,
      justifiesRecommendation: true,
    },
    partnerNotes:
      'Transformed generic AI phrasing into an authoritative commercial boundary definition. Directly connects technical architecture to scalable profit margins.',
  },
  {
    id: 'eval-2',
    originalConcept:
      'The opportunity extends beyond developing another AI-powered automation platform. The objective is to establish a reusable software product capable of serving multiple home service businesses without creating a new engineering project for every customer.',
    refinedText:
      'The primary business opportunity extends beyond building an isolated automation utility. The objective is establishing a reusable, multi-tenant software product capable of serving dozens of home service enterprises without requiring a bespoke software project for each new client.',
    partnerScore: {
      tier1Tone: true,
      soundsHuman: true,
      clientSpecific: true,
      teachesSomething: true,
      reducesUncertainty: true,
      justifiesRecommendation: true,
    },
    partnerNotes:
      'Refined sentence rhythm and eliminated sales-heavy terminology. Replaced generic claims with concrete SaaS multi-tenancy business framing.',
  },
  {
    id: 'eval-3',
    originalConcept:
      'Workflow definitions, CRM mappings, AI prompts, branding, communication templates, approval policies, business rules, and feature availability should exist as configurable platform assets rather than application logic.',
    refinedText:
      'We recommend a configuration-first architecture where business-specific rules, workflows, AI prompts, CRM schema mappings, communication templates, and approval policies exist as metadata-driven platform assets rather than hardcoded application logic.',
    partnerScore: {
      tier1Tone: true,
      soundsHuman: true,
      clientSpecific: true,
      teachesSomething: true,
      reducesUncertainty: true,
      justifiesRecommendation: true,
    },
    partnerNotes:
      'Strengthened executive clarity by introducing "metadata-driven platform assets" and linking it explicitly to onboarding efficiency.',
  },
  {
    id: 'eval-4',
    originalConcept:
      'The AI layer should coordinate interactions with multiple language models through a unified abstraction rather than coupling workflows directly to individual providers.',
    refinedText:
      'The AI Orchestration Layer decouples workflow logic from third-party foundation models using a unified AI Gateway abstraction. This isolates business applications from provider API changes and allows dynamic cost and quality routing across OpenAI, Claude, and Gemini.',
    partnerScore: {
      tier1Tone: true,
      soundsHuman: true,
      clientSpecific: true,
      teachesSomething: true,
      reducesUncertainty: true,
      justifiesRecommendation: true,
    },
    partnerNotes:
      'Teaches the strategic rationale behind AI gateway abstractions: preventing lock-in, mitigating vendor pricing shifts, and improving model reliability.',
  },
  {
    id: 'eval-5',
    originalConcept:
      'External platforms should communicate through standardized adapters. Potential integrations include CRM systems, Calendar platforms, Email providers, SMS gateways.',
    refinedText:
      'External applications integrate through standardized platform adapters using strongly-typed contracts. Integrations for home service CRMs (ServiceTitan, Housecall Pro, Jobber) encapsulate custom API schemas, rate limits, and webhooks without polluting core application services.',
    partnerScore: {
      tier1Tone: true,
      soundsHuman: true,
      clientSpecific: true,
      teachesSomething: true,
      reducesUncertainty: true,
      justifiesRecommendation: true,
    },
    partnerNotes:
      'Injected explicit home-service domain context (ServiceTitan, Housecall Pro, Jobber) to prove tailored architectural understanding for the client.',
  },
];
