import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../../core/services/auth';
import { PatientData } from '../../../core/services/patient-data';

@Component({
  selector: 'app-account',
  imports: [ReactiveFormsModule],
  templateUrl: './account.html',
  styleUrl: './account.css',
})
export class Account {
  private data = inject(PatientData);
  private id = inject(Auth).session()?.patientId;
  private patient = this.data.patients().find(p => p.id === this.id);

  saved = signal(false);
  form = inject(FormBuilder).nonNullable.group({
    name: [this.patient?.name ?? '', Validators.required],
    phone: [this.patient?.phone ?? '', Validators.required],
  });

  save() {
    if (this.form.invalid) return;
    this.data.patients.update(list =>
      list.map(p => (p.id === this.id ? { ...p, ...this.form.getRawValue() } : p))
    );
    this.saved.set(true);
  }
}