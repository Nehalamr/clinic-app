import { Component, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-articles',
  imports: [MatIconModule],
  templateUrl: './articles.html',
  styleUrl: './articles.css',
})
export class Articles {
  opened = signal('');

  articles = [
    {
      icon: 'monitor_heart',
      title: 'Checking blood pressure at home',
      summary: 'How to measure it correctly and when to call a doctor.',
      points: [
        'Sit and rest for 5 minutes first.',
        'Support your back and arm, with feet flat on the floor.',
        'Keep the cuff at heart level.',
        'Take two readings, one minute apart, and write them down.',
        'If it is 180/120 or higher with chest pain, shortness of breath, blurred vision or weakness, call an ambulance (123).',
      ],
    },
    {
      icon: 'child_care',
      title: 'Your baby’s first year',
      summary: 'Visits worth keeping track of.',
      points: [
        'Follow the official vaccination schedule.',
        'Check weight and length at regular visits.',
        'Write down your questions before each visit.',
      ],
    },
    {
      icon: 'sentiment_satisfied',
      title: 'Daily dental care',
      summary: 'Simple habits that protect your teeth.',
      points: [
        'Brush twice a day with fluoride toothpaste.',
        'Clean between your teeth daily.',
        'Cut down on sugary food and drinks.',
      ],
    },
  ];

  toggle(title: string) {
    this.opened.set(this.opened() === title ? '' : title);
  }
}