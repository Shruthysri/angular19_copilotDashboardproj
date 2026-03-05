export type ClaimType = 'In-Network' | 'Out-of-Network';
export type ProviderSpecialty = 'Primary Care' | 'Specialist' | 'Emergency' | 'Surgery' | 'Other';

export interface DisputeRequest {
  providerName: string;
  payerName: string;
  serviceCode: string;
  dateOfService: string; // ISO string (yyyy-mm-dd)
  location: string;
  claimType: ClaimType;
  providerCharge: number;
  payerOffer: number;
  providerSpecialty?: ProviderSpecialty;
  patientAge?: number;
}

export interface AiDecision {
  providerProbability: number; // 0..1
  payerProbability: number;    // 0..1
  predictedWinner: 'Provider' | 'Payer';
  confidence: 'Low' | 'Medium' | 'High';
  explanation: string;
  reasoning: {
    gapAnalysis: string;
    historicalTrend: string;
    marketFactor: string;
    aiInsight: string;
  };
  similarCases: {
    caseId: string;
    outcome: string;
    similarity: number; // 0-100%
    settlementAmount?: number;
  }[];
  nextStep: string;
  historicalReferenceRange: string; // e.g., "70%–80%"
}
