import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';


@Component({
  selector: 'app-services',
  imports: [RouterLink, MatIconModule],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {
  services = [
    { icon: 'monitor_heart', name: 'Internal Medicine', text: 'Check-ups and chronic disease follow-up.', price: 300 },
    { icon: 'child_care', name: 'Pediatrics', text: 'Growth and vaccination follow-up.', price: 300 },
    { icon: 'medical_services', name: 'Dentistry', text: 'Fillings, cleaning and extractions.', price: 250 },
    { icon: 'face', name: 'Dermatology', text: 'Skin and hair care.', price: 350 },
    { icon: 'pregnant_woman', name: 'Obstetrics & Gynecology', text: 'Pregnancy and women’s health.', price: 350 },
    { icon: 'science', name: 'Lab Tests', text: 'Samples and results in your record.', price: 150 },
  ];
}