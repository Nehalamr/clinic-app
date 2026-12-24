import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PatientData } from '../../core/services/patient-data';

@Component({
  selector: 'app-settings',
  imports: [ReactiveFormsModule],
  templateUrl: './settings.html',
  styleUrl: './settings.css',
})
export class Settings {
  private data = inject(PatientData);
  private fb = inject(FormBuilder);

  saved = signal(false);
  current = this.data.settings();

  form = this.fb.nonNullable.group({
    clinicName: [this.current.clinicName, Validators.required],
    phone: [this.current.phone],
    address: [this.current.address],
    visitPrice: [this.current.visitPrice, [Validators.required, Validators.min(0)]],
    followUpPrice: [this.current.followUpPrice, [Validators.required, Validators.min(0)]],
  });

  save() {
    if (this.form.invalid) return;
    this.data.settings.set(this.form.getRawValue());
    this.saved.set(true);
  }
}