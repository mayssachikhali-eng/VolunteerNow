// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { Accueil } from './accueil/accueil';
import { APropos } from './a-propos/a-propos';
import { CarteInteractive } from './carte-interactive/carte-interactive';
import { EventDetails } from './event-details/event-details';


export const routes: Routes = [
    {path:'' , component: Accueil, title:'VolunteerNOW'},
    {path:'a-propos' , component: APropos, title:'A Propos | VolunteerNOW'},
    {path:'carte-interactive' , component: CarteInteractive, title:'carte-intercative | VolunteerNOW'},
    {path:'detail-evenement' , component: EventDetails, title:'detail-evenement | VolunteerNOW'}
];
