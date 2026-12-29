import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-requests',
  imports: [ReactiveFormsModule],
  templateUrl: './requests.html',
  styleUrl: './requests.css',
})
export class Requests {
  types = ['Home visit', 'Online consultation', 'Prescription renewal', 'Lab tests', 'Medical report', 'Complaint'];
  list = signal<{ type: string; details: string }[]>([]);
  form = inject(FormBuilder).nonNullable.group({
    type: ['Home visit'],
    details: ['', Validators.required],
  });

  send() {
    if (this.form.invalid) return;
    this.list.update(l => [...l, this.form.getRawValue()]);
    this.form.reset();
  }
}