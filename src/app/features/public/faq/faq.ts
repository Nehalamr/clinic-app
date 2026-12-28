import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-faq',
  imports: [RouterLink],
  templateUrl: './faq.html',
  styleUrl: './faq.css',
})
export class Faq {
  questions = [
    { q: 'How do I change or cancel an appointment?', a: 'Open My appointments, choose the appointment, then edit or cancel it.' },
    { q: 'Do I need an account to book?', a: 'Yes, so you can follow your appointments and medical record.' },
    { q: 'How can I pay?', a: 'Cash or Visa at the clinic, or online from your invoices page.' },
    { q: 'Who can see my medical record?', a: 'Only you, your doctor and authorized staff.' },
    { q: 'What should I do in an emergency?', a: 'Do not wait for a booking. Go to the nearest emergency room or call an ambulance (123).' },
    { q: 'Is there a follow-up visit?', a: 'Write your follow-up period and price here.' },
  ];
}