
export enum RiskLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH'
}

export interface ContractBackground {
  type: string;
  myRole: '甲方' | '乙方';
  amountRange: string;
  urgency: string;
  negotiationPower: string;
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
  overallLevel: RiskLevel;
  redRisks: RiskPoint[];
  yellowRisks: RiskPoint[];
  missingClauses: string[];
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
