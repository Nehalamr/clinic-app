import { Component, inject } from '@angular/core';
import { Auth } from '../../../core/services/auth';
import { PatientData } from '../../../core/services/patient-data';

@Component({
  selector: 'app-my-invoices',
  templateUrl: './my-invoices.html',
  styleUrl: './my-invoices.css',
})
export class MyInvoices {
  private id = inject(Auth).session()?.patientId;
  invoices = inject(PatientData).invoices().filter(i => i.patientId === this.id);
}