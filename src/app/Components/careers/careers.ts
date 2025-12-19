import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-careers',
  imports: [CommonModule],
  templateUrl: './careers.html',
  styleUrl: './careers.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Careers {
  menuOpen = false;

  roles: string[] = [
    'PR Executive',
    'Event Coordinator',
    'Digital Content Creator',
    'Social Media Manager',
    'Graphic Designer'
  ];

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }
}
