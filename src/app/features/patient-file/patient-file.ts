import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PatientData } from '../../core/services/patient-data';

@Component({
  selector: 'app-patient-file',
  imports: [RouterLink],
  templateUrl: './patient-file.html',
  styleUrl: './patient-file.css',
})
export class PatientFile {
  private data = inject(PatientData);
  private id = Number(inject(ActivatedRoute).snapshot.paramMap.get('id'));

  tab = signal('info');
  patient = computed(() => this.data.patients().find(p => p.id === this.id));
  visits = computed(() => this.data.visits().filter(v => v.patientId === this.id));
}