import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { PatientData } from '../../core/services/patient-data';

@Component({
  selector: 'app-add-patient',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './add-patient.html',
  styleUrl: './add-patient.css',
})
export class AddPatient {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private data = inject(PatientData);

  bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  conditionList = ['Diabetes', 'Blood pressure', 'Heart disease', 'Asthma'];
  selected: string[] = [];
  photo = signal('');

  form = this.fb.nonNullable.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    nationalId: ['', [Validators.required, Validators.pattern(/^\d{14}$/)]],
    birthDate: ['', Validators.required],
    gender: this.fb.nonNullable.control<'Male' | 'Female'>('Male'),
    bloodType: [''],
    phone: ['', [Validators.required, Validators.pattern(/^01[0125]\d{8}$/)]],
    otherPhones: this.fb.array<string>([]),
    allergy: [''],
  });

  addPhone() {
    this.form.controls.otherPhones.push(this.fb.nonNullable.control(''));
  }

  toggle(condition: string) {
    this.selected = this.selected.includes(condition)
      ? this.selected.filter(c => c !== condition)
      : [...this.selected, condition];
  }

  pickPhoto(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => this.photo.set(reader.result as string);
    reader.readAsDataURL(file);
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { firstName, lastName, otherPhones, ...rest } = this.form.getRawValue();
    const age = Math.floor((Date.now() - Date.parse(rest.birthDate)) / (365.25 * 86400000));
    this.data.add({
      ...rest,
      name: `${firstName} ${lastName}`,
      age,
      otherPhones: otherPhones.filter((p): p is string => !!p),
      conditions: this.selected,
      photo: this.photo(),
      lastVisit: '',
    });
    this.router.navigate(['/patients']);
  }
}