import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { APropos } from "./a-propos/a-propos";
import { CarteInteractive } from "./carte-interactive/carte-interactive";

@Component({
  selector: 'app-root',
  imports: [CarteInteractive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('volunteer-now');
}
