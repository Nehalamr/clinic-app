import { Component, computed, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PatientData } from '../../core/services/patient-data';

@Component({
  selector: 'app-invoice',
  imports: [ReactiveFormsModule],
  templateUrl: './invoice.html',
  styleUrl: './invoice.css',
})
export class Invoice {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private data = inject(PatientData);
  private id = Number(inject(ActivatedRoute).snapshot.paramMap.get('id'));

  patient = computed(() => this.data.patients().find(p => p.id === this.id));

  form = this.fb.nonNullable.group({
    visitPrice: [this.data.settings().visitPrice, [Validators.required, Validators.min(0)]],
    extra: [0, Validators.min(0)],
    discount: [0, [Validators.min(0), Validators.max(100)]],
    tax: [0, Validators.min(0)],
    method: ['Cash'],
  });

  get total() {
    const { visitPrice, extra, discount, tax } = this.form.getRawValue();
    return (visitPrice + extra) * (1 - discount / 100) * (1 + tax / 100);
  }

  pay() {
    if (this.form.invalid) return;
    this.data.saveInvoice(this.id, this.total, this.form.getRawValue().method);
    this.router.navigate(['/dashboard']);
  }

  print() {
    window.print();
  }
}