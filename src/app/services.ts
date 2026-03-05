import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

// Business domain types are now maintained in a shared model file.
import type { ClaimType, DisputeRequest, AiDecision } from './models';
 
@Injectable({ providedIn: 'root' })
export class Services {
  analyzeDispute(req: DisputeRequest): Observable<AiDecision> {
    // --- Mock logic (simple, transparent, and stable) ---
    const gap = Math.max(req.providerCharge - req.payerOffer, 0);
    const gapRatio = gap / Math.max(req.providerCharge, 1); // 0..1
 
    // Base probability: start near 0.5 and move with the gap.
    let providerProb = 0.5 + 0.35 * gapRatio;
 
    // Network effect: out-of-network tends to favor provider slightly.
    if (req.claimType === 'Out-of-Network') providerProb += 0.1;
    else providerProb -= 0.05;
 
    // Clamp to [0.05, 0.95]
    providerProb = Math.min(0.95, Math.max(0.05, providerProb));
    const payerProb = 1 - providerProb;
 
    const predictedWinner = providerProb >= payerProb ? 'Provider' : 'Payer';
 
    const delta = Math.abs(providerProb - payerProb);
    const confidence: AiDecision['confidence'] =
      delta >= 0.25 ? 'High' : delta >= 0.12 ? 'Medium' : 'Low';
 
    const explanation =
      `Based on historical patterns for ${req.claimType.toLowerCase()} disputes ` +
      `with CPT ${req.serviceCode}, a ${Math.round(providerProb * 100)}% likelihood favors the ${predictedWinner.toLowerCase()}.`;
 
    const stepForPayer =
      `Consider increasing offer by ${Math.round(100 * gapRatio * 0.4)}% ` +
      `to strengthen payer position.`;
    const stepForProvider =
      `Proceed to IDR; consider documenting clinical + market rate support.`;
 
    const nextStep = predictedWinner === 'Payer' ? stepForPayer : stepForProvider;
 
    const historicalReferenceRange =
      predictedWinner === 'Provider' ? '68%–82%' : '55%–65%';
 
    const result: AiDecision = {
      providerProbability: providerProb,
      payerProbability: payerProb,
      predictedWinner,
      confidence,
      explanation,
      nextStep,
      historicalReferenceRange
    };
 
    // Simulate network/LLM latency
    return of(result).pipe(delay(1200));
  }
}
