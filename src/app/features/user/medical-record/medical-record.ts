import { Component, inject } from '@angular/core';
import { Auth } from '../../../core/services/auth';
import { PatientData } from '../../../core/services/patient-data';

@Component({
  selector: 'app-medical-record',
  templateUrl: './medical-record.html',
  styleUrl: './medical-record.css',
})
export class MedicalRecord {
  private data = inject(PatientData);
  private id = inject(Auth).session()?.patientId;

  patient = this.data.patients().find(p => p.id === this.id);
  visits = this.data.visits().filter(v => v.patientId === this.id);
}