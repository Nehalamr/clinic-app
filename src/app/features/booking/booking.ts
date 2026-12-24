import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { PatientData, today } from '../../core/services/patient-data';

@Component({
  selector: 'app-booking',
  templateUrl: './booking.html',
  styleUrl: './booking.css',
})
export class Booking {
  data = inject(PatientData);
  private router = inject(Router);

  doctors = this.data.staff().filter(s => s.role === 'Doctor').map(s => s.name);
  times = ['10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30'];
  today = today();
  step = signal(1);
  patientId = signal(0);
  doctor = signal('');
  date = signal(today());
  time = signal('');
  notes = signal('');

  patientName = computed(() => this.data.patients().find(p => p.id === this.patientId())?.name);

  booked = computed(() =>
    this.data.appointments()
      .filter(a => a.doctor === this.doctor() && a.date === this.date())
      .map(a => a.time)
  );

  canContinue = computed(() => {
    if (this.step() === 1) return this.patientId() !== 0;
    if (this.step() === 2) return this.doctor() !== '';
    return this.date() >= this.today && this.time() !== '';
  });

  confirm() {
    this.data.book({
      patientId: this.patientId(),
      doctor: this.doctor(),
      date: this.date(),
      time: this.time(),
      notes: this.notes(),
    });
    this.router.navigate(['/dashboard']);
  }
}