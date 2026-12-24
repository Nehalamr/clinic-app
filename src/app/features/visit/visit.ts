import { Component, computed, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PatientData } from '../../core/services/patient-data';

@Component({
  selector: 'app-visit',
  imports: [ReactiveFormsModule],
  templateUrl: './visit.html',
  styleUrl: './visit.css',
})
export class Visit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private data = inject(PatientData);
  private id = Number(inject(ActivatedRoute).snapshot.paramMap.get('id'));

  patient = computed(() => this.data.patients().find(p => p.id === this.id));

  form = this.fb.nonNullable.group({
    bloodPressure: [''],
    temperature: [''],
    pulse: [''],
    weight: [''],
    complaint: ['', Validators.required],
    diagnosis: ['', Validators.required],
    tests: [''],
    followUp: [''],
  });

  save(writePrescription: boolean) {
    if (!this.patient() || this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.data.saveVisit({ patientId: this.id, ...this.form.getRawValue() });
    this.router.navigate([writePrescription ? '/prescription' : '/patients', this.id]);
  }
}