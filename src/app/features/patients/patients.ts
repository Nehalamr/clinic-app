import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PatientData } from '../../core/services/patient-data';

@Component({
  selector: 'app-patients',
  imports: [RouterLink],
  templateUrl: './patients.html',
  styleUrl: './patients.css',
})
export class Patients {
  private data = inject(PatientData);

  search = signal('');
  gender = signal('All');
  visitDate = signal('');

  filtered = computed(() => {
    const text = this.search().trim().toLowerCase();
    return this.data.patients().filter(p =>
      (p.name.toLowerCase().includes(text) || p.phone.includes(text)) &&
      (this.gender() === 'All' || p.gender === this.gender()) &&
      (!this.visitDate() || p.lastVisit === this.visitDate())
    );
  });
}