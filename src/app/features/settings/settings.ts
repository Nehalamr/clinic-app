import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PatientData } from '../../core/services/patient-data';
import { MatButtonModule } from '@angular/material/button';
import { CustomInput } from '../../shared/custom-input/custom-input';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
@Component({
  selector: 'app-settings',
imports: [ReactiveFormsModule, MatButtonModule, MatFormFieldModule, MatSelectModule, CustomInput],
  templateUrl: './settings.html',
  styleUrl: './settings.css',
})
export class Settings {
  private data = inject(PatientData);
  private fb = inject(FormBuilder);

  saved = signal(false);
  current = this.data.settings();
currencies = [
  { value: 'EGP', label: 'EGP' },
  { value: 'USD', label: 'USD' },
];
  currency = this.fb.nonNullable.control('EGP');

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