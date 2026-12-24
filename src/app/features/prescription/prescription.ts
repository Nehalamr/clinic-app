import { Component, computed, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PatientData } from '../../core/services/patient-data';

@Component({
  selector: 'app-prescription',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './prescription.html',
  styleUrl: './prescription.css',
})
export class Prescription {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private data = inject(PatientData);
  private id = Number(inject(ActivatedRoute).snapshot.paramMap.get('id'));

  patient = computed(() => this.data.patients().find(p => p.id === this.id));
  visit = computed(() => this.data.visits().find(v => v.patientId === this.id));

  form = this.fb.nonNullable.group({
    drugs: this.fb.array([this.newDrug()]),
    instructions: [''],
  });

  newDrug() {
    return this.fb.nonNullable.group({
      name: ['', Validators.required],
      dose: ['', Validators.required],
      times: ['Once daily'],
      days: ['', Validators.required],
    });
  }

  addDrug() {
    this.form.controls.drugs.push(this.newDrug());
  }

  removeDrug(index: number) {
    this.form.controls.drugs.removeAt(index);
  }

  print() {
    window.print();
  }

  save() {
    const visit = this.visit();
    if (!visit || this.form.invalid || this.form.controls.drugs.length === 0) {
      this.form.markAllAsTouched();
      return;
    }
    const { drugs, instructions } = this.form.getRawValue();
    const lines = drugs.map(d => `${d.name}, ${d.dose}, ${d.times}, ${d.days} days`);
    if (instructions) lines.push(instructions);
    this.data.savePrescription(visit.id, lines.join(' | '));
    this.router.navigate(['/invoice', this.id]);
  }
}