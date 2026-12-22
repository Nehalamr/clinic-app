import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  stats = [
    { label: "Today's appointments", value: '12' },
    { label: 'Waiting', value: '3' },
    { label: 'New patients', value: '4' },
    { label: "Today's income", value: 'EGP 3,600' },
  ];

  appointments = [
    { id: 1, time: '10:00', patient: 'Patient 1', doctor: 'Dr. Ahmed', status: 'Waiting' },
    { id: 2, time: '10:30', patient: 'Patient 2', doctor: 'Dr. Mona', status: 'Confirmed' },
    { id: 3, time: '11:00', patient: 'Patient 3', doctor: 'Dr. Ahmed', status: 'Confirmed' },
  ];
}