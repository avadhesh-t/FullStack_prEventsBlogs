import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../../AuthGaurd/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login implements OnInit {
  username = '';
  password = '';
  error = '';

  constructor(private auth: Auth, private router: Router) {}

  ngOnInit(): void {
    if (this.auth.isAuthenticated()) this.router.navigate(['/admin']);
  }

  submit() {
    this.error = '';
    const ok = this.auth.login(this.username.trim(), this.password);
    if (ok) {
      this.router.navigate(['/admin']);
    } else {
      this.error = 'Invalid username or password';
    }
  }
}