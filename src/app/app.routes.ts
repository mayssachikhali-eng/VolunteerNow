import { Routes } from '@angular/router';
import { ProfileOrganisation } from './profile-organisation/profile-organisation';
import { ProfileBenevole } from './profile-benevole/profile-benevole';
import { AjoutEvenement } from './ajout-evenement/ajout-evenement';

export const routes: Routes = [
    /*{path: '', redirectTo: '/profile-org', pathMatch: 'full' },*/
    {path:'profile-organisation', component: ProfileOrganisation},
    {path:'profile-benevole',component:ProfileBenevole},
    {path:'ajout-evenement',component:AjoutEvenement},
    { path: '**', redirectTo: '/profile-org' }
];
