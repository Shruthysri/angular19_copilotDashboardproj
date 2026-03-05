export type ClaimType = 'In-Network' | 'Out-of-Network';

export interface DisputeRequest {
  providerName: string;
  payerName: string;
  serviceCode: string;
  dateOfService: string; // ISO string (yyyy-mm-dd)
  location: string;
  claimType: ClaimType;
  providerCharge: number;
  payerOffer: number;
}

export interface AiDecision {
  providerProbability: number; // 0..1
  payerProbability: number;    // 0..1
  predictedWinner: 'Provider' | 'Payer';
  confidence: 'Low' | 'Medium' | 'High';
  explanation: string;
  nextStep: string;
  historicalReferenceRange: string; // e.g., "70%–80%"
}
