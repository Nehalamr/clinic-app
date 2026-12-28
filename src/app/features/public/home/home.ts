import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-home',
  imports: [RouterLink, MatIconModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  specialties = ['All', 'Internal Medicine', 'Pediatrics', 'Dentistry'];
  selected = signal('All');

  doctors = [
    { name: 'Dr. Ahmed', job: 'Internal Medicine' },
    { name: 'Dr. Mona', job: 'Pediatrics' },
    { name: 'Dr. Karim', job: 'Dentistry' },
  ];

  filtered = computed(() =>
    this.doctors.filter(d => this.selected() === 'All' || d.job === this.selected())
  );
}