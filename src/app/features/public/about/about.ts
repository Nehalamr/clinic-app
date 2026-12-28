import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-about',
  imports: [RouterLink, MatIconModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  values = [
    { icon: 'favorite', title: 'Respect', text: 'We listen and explain before any decision.' },
    { icon: 'visibility', title: 'Clarity', text: 'Prices and steps are clear from the start.' },
    { icon: 'lock', title: 'Privacy', text: 'Your medical information stays private.' },
  ];
}