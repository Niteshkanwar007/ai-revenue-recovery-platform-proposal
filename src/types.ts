export type ActiveTab = 'document' | 'architecture' | 'reviews' | 'audit';

export interface PerspectiveReview {
  id: 'founder' | 'cto' | 'pm' | 'investor';
  title: string;
  role: string;
  avatar: string;
  summary: string;
  confidenceScore: number; // 0 - 100
  keyWins: string[];
  unansweredQuestions: string[];
  strategicMitigations: string[];
}

export interface ParagraphEvaluation {
  id: string;
  originalConcept: string;
  refinedText: string;
  partnerScore: {
    tier1Tone: boolean;
    soundsHuman: boolean;
    clientSpecific: boolean;
    teachesSomething: boolean;
    reducesUncertainty: boolean;
    justifiesRecommendation: boolean;
  };
  partnerNotes: string;
}

export interface ArchitectureLayer {
  id: string;
  name: string;
  tagline: string;
  color: string;
  iconName: string;
  responsibilities: string[];
  technologies: string[];
  configurableElements: string[];
}

export interface ProposalSection {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  executiveObservation?: string;
  assessment?: string;
  recommendation?: string;
  businessImpact?: string;
  executiveTakeaway?: string;
  questionsToValidate?: string[];
  contentParagraphs?: string[];
  tables?: {
    headers: string[];
    rows: string[][];
    caption?: string;
  }[];
  calloutBox?: {
    type: 'insight' | 'strategic' | 'architecture' | 'warning';
    title: string;
    text: string;
  };
  hasDiagram?: boolean;
  diagramType?: 'layers' | 'evolution' | 'governance' | 'capabilities' | 'integration';
}
