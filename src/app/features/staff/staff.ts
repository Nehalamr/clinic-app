import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PatientData } from '../../core/services/patient-data';

@Component({
  selector: 'app-staff',
  imports: [ReactiveFormsModule],
  templateUrl: './staff.html',
  styleUrl: './staff.css',
})
export class Staff {
  data = inject(PatientData);
  private fb = inject(FormBuilder);

  form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    role: ['Doctor'],
    phone: ['', Validators.required],
    from: ['', Validators.required],
    to: ['', Validators.required],
  });

  save() {
    const person = this.form.getRawValue();
    if (this.form.invalid || person.to <= person.from) {
      this.form.markAllAsTouched();
      return;
    }
    this.data.addStaff(person);
    this.form.reset();
  }
}