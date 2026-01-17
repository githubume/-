
export enum RiskLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH'
}

export type AnalysisMode = 'CONTRACT' | 'CONSULT';

export interface ContractBackground {
  type: string;
  myRole: string;
  amountRange: string;
  urgency: string;
  negotiationPower: string;
  legalArea?: string; // For Consultation
}

export interface RiskPoint {
  title: string;
  reason: string;
  suggestions: {
    label: string;
    text: string;
  }[];
}

export interface AnalysisReport {
  mode: AnalysisMode;
  overallLevel: RiskLevel;
  redRisks: RiskPoint[];
  yellowRisks: RiskPoint[];
  missingClauses: string[]; // Or 'Action Items' for consult
  triggerLawyer: boolean;
  lawyerTriggers: string[];
  auditInfo: {
    version: string;
    timestamp: string;
    traceId: string;
    summary: string;
  };
}

export type Step = 'INPUT' | 'QUESTIONS' | 'REPORT';
