// src/app/app.routes.ts
import { Routes } from '@angular/router';

// Import de tes composants
import { EventsList } from './events-list/events-list';
import { InscriptionBenevoleComponent } from './inscription-benevole/inscription-benevole';
import { InscriptionOrganisationComponent } from './inscription-organisation/inscription-organisation';

export const routes: Routes = [
  { path: '', component: EventsList },
  { path: 'events', component: EventsList },
  { path: 'volunteer', component: EventsList }, // ← ajout
  { path: 'benevole', component: InscriptionBenevoleComponent },
  { path: 'organization', component: EventsList },
  { path: 'organisation', component: InscriptionOrganisationComponent },
  { path: '**', redirectTo: '' }
];

