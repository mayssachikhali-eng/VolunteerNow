import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProfileOrganisation } from './profile-organisation/profile-organisation';
import { ProfileBenevole } from './profile-benevole/profile-benevole';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
      ProfileOrganisation,
      ProfileBenevole
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('volunteer-now');
}
