import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class Auth {
   private isLoggedIn = false;

  constructor(private router: Router) {}

  login(username: string, password: string): boolean {
    // TEMP credentials (replace with API later)
    if (username === 'admin' && password === 'admin123') {
      this.isLoggedIn = true;
      return true;
    }
    return false;
  }

  logout() {
    this.isLoggedIn = false;
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return this.isLoggedIn;
  }
}
