import { Routes } from '@angular/router';
import { Accueil } from './accueil/accueil';
import { APropos } from './a-propos/a-propos';
import { CarteInteractive } from './carte-interactive/carte-interactive';


export const routes: Routes = [
    {path:'' , component: Accueil, title:'VolunteerNOW'},
    {path:'a-propos' , component: APropos, title:'A Propos | VolunteerNOW'},
    {path:'carte-intercative' , component: CarteInteractive, title:'carte-intercative | VolunteerNOW'}
];
