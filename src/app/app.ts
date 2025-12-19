import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './Components/navbar/navbar';
import { Fotter } from './Components/fotter/fotter';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Fotter],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('webApp');
}
