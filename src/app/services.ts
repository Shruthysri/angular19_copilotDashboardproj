import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

// Business domain types are now maintained in a shared model file.
import type { ClaimType, DisputeRequest, AiDecision } from './models';
 
@Injectable({ providedIn: 'root' })
export class Services {
  private backendUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  analyzeDispute(req: DisputeRequest): Observable<AiDecision> {
    // Call AI backend service
    return this.http.post<AiDecision>(`${this.backendUrl}/predict`, req).pipe(
      tap((response) => {
        console.log('✅ AI Prediction received:', response);
      }),
      catchError((error: HttpErrorResponse) => {
        console.error('❌ AI Backend error:', error);
        return throwError(() => new Error(error.error?.message || 'Failed to get AI prediction'));
      })
    );
  }
}
