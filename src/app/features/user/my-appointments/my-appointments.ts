import { Component, computed, inject } from '@angular/core';
import { Auth } from '../../../core/services/auth';
import { PatientData, today } from '../../../core/services/patient-data';

@Component({
  selector: 'app-my-appointments',
  templateUrl: './my-appointments.html',
})
export class MyAppointments {
  private data = inject(PatientData);
  private id = inject(Auth).session()?.patientId;

  upcoming = computed(() =>
    this.data.appointments().filter(a => a.patientId === this.id && a.date >= today() && a.status !== 'Done')
  );
  past = computed(() => this.data.visits().filter(v => v.patientId === this.id));
}