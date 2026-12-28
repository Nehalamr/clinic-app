import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-doctors',
  imports: [RouterLink, MatIconModule],
  templateUrl: './doctors.html',
  styleUrl: './doctors.css',
})
export class Doctors {
  specialties = ['All', 'Internal Medicine', 'Pediatrics', 'Dentistry', 'Dermatology'];
  days = ['All', 'Saturday', 'Sunday', 'Monday', 'Wednesday'];

  search = signal('');
  specialty = signal('All');
  day = signal('All');

  doctors = [
    { name: 'Dr. Ahmed', job: 'Internal Medicine', days: ['Saturday', 'Monday'] },
    { name: 'Dr. Mona', job: 'Pediatrics', days: ['Sunday', 'Wednesday'] },
    { name: 'Dr. Karim', job: 'Dentistry', days: ['Saturday', 'Sunday'] },
    { name: 'Dr. Sara', job: 'Dermatology', days: ['Monday', 'Wednesday'] },
  ];

  filtered = computed(() => {
    const text = this.search().trim().toLowerCase();
    return this.doctors.filter(d =>
      d.name.toLowerCase().includes(text) &&
      (this.specialty() === 'All' || d.job === this.specialty()) &&
      (this.day() === 'All' || d.days.includes(this.day()))
    );
  });
}