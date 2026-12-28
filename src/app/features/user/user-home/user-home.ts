import { Component } from '@angular/core';

@Component({
  selector: 'app-user-home',
  templateUrl: './user-home.html',
  styleUrl: './user-home.css',
})
export class UserHome {
  upcoming = [
    { date: '27/12/2026', time: '10:30', doctor: 'Dr. Ahmed', status: 'Confirmed' },
    { date: '03/01/2027', time: '11:00', doctor: 'Dr. Mona', status: 'Pending' },
  ];

  past = [
    { date: '15/12/2026', doctor: 'Dr. Ahmed', diagnosis: 'Blood pressure follow-up' },
    { date: '02/11/2026', doctor: 'Dr. Mona', diagnosis: 'Sore throat' },
  ];
}