import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, RouterLink],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css'],
})
export class Navbar {
  isMenuOpen = signal(false);

  toggleMenu() {
    this.isMenuOpen.set(!this.isMenuOpen());
  }

  closeMenu() {
    this.isMenuOpen.set(false);
  }

  navItems = [
    { label: 'Home', link: '' },
    { label: 'About Us', link: '/about' },
    { label: 'Services', link: '/sarvices' },
    { label: 'Sectors', link: '/sectors' },
    { label: 'Why Us', link: '/why-us' },
    { label: 'Clients', link: '/klients' },
    { label: 'Blogs', link: '/blogs' },
    { label: 'Careers', link: '/careers' },
    { label: 'Contact', link: '/contact' },
    { label: 'Admin', link: '/login' }
  ];
}
