import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
 
// Angular Material
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatChipsModule } from '@angular/material/chips';
 
 // NGX-Charts
import { NgxChartsModule } from '@swimlane/ngx-charts';
// split type-only imports from value imports to satisfy strict/module settings
import type { AiDecision, ClaimType, DisputeRequest, ProviderSpecialty } from '../models';
import { Services } from '../services';

@Component({
  selector: 'app-idr-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    HttpClientModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatExpansionModule,
    MatChipsModule,
    NgxChartsModule
  ],
  templateUrl: './idr-dashboard.html',
  styleUrl: './idr-dashboard.css',
})
export class IdrDashboard implements OnInit {
 
  form!: FormGroup;
  isLoading = false;
  decision: AiDecision | null = null;
 
  // Chart data
  pieData: { name: string; value: number }[] = [];
  colorScheme = {
    domain: ['#0d9488', '#4338ca'] // teal for provider, indigo for payer
  };

  specialties: ProviderSpecialty[] = [
    'Primary Care',
    'Specialist',
    'Emergency',
    'Surgery',
    'Other'
  ];
 
  constructor(private fb: FormBuilder, private ai: Services) {}
 
  ngOnInit(): void {
    this.form = this.fb.group({
      providerName: ['Dr. Smith', [Validators.required]],
      payerName: ['HealthFirst', [Validators.required]],
      serviceCode: ['99213', [Validators.required]],
      dateOfService: ['2025-01-15', [Validators.required]],
      location: ['New York', [Validators.required]],
      claimType: ['Out-of-Network' as ClaimType, [Validators.required]],
      providerCharge: [500, [Validators.required, Validators.min(1)]],
      payerOffer: [300, [Validators.required, Validators.min(0)]],
      providerSpecialty: ['Primary Care' as ProviderSpecialty],
      patientAge: [45],
    });
  }
 
  submit(): void {
    if (this.form.invalid) return;
 
    this.isLoading = true;
    this.decision = null;
 
    const req = this.form.value as DisputeRequest;
 
    this.ai.analyzeDispute(req).subscribe({
      next: (decision: AiDecision) => {
        this.decision = decision;
 
        // ✅ Ensure pieData is always a valid array of numbers
        this.pieData = [
          { name: 'Provider', value: Math.round((decision?.providerProbability ?? 0) * 100) },
          { name: 'Payer', value: Math.round((decision?.payerProbability ?? 0) * 100) }
        ];
 
        this.isLoading = false;
      },
      error: (err: any) => {
        console.error('AI analysis error:', err);
        alert('Error: ' + (err.message || 'Failed to analyze dispute'));
        this.isLoading = false;
      }
    });
  }
 
  get providerPct(): number {
    return Math.round((this.decision?.providerProbability ?? 0) * 100);
  }
 
  get payerPct(): number {
    return Math.round((this.decision?.payerProbability ?? 0) * 100);
  }
}

