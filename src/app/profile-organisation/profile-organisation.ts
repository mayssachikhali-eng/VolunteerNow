import { Component,signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import{ProfileService}from '../services/profile';


type EventItem = {
  id: number;
  titre: string;
  date: string;
  lieu: string;
  categorie: string;
};

type Organisation = {
  nom: string;
  localisation: string;
  description: string;
  secteurs: string[];
  verifie: boolean;
  membres: string[];
  noteMoyenne: number;
  evenementsOrganises: EventItem[];
  logoUrl?: string | null;
  contactEmail?: string;
};

@Component({
  selector: 'app-profile-organisation',
  imports: [CommonModule],
  standalone:true,
  templateUrl: './profile-organisation.html',
  styleUrls: ['./profile-organisation.css'],
})
export class ProfileOrganisation {
    organisation = signal<Organisation>({
    nom: '',
    localisation: '',
    description: '',
    secteurs: [],
    verifie: false,
    membres: [],
    noteMoyenne: 0,
    evenementsOrganises: []
  });

    
  // 🔹 Injection du service
  constructor(private profileService: ProfileService) {
    // On récupère les données depuis le service et on met à jour le signal
    this.organisation.set(this.profileService.getOrganisation());
  }

    getIcon(categorie:string): string {
      return {
        'Santé': 'Heart',
      'Éducation': 'Book',
      'Écologie': 'Leaf',
      'Culture': 'Theater',
      'Social': 'Users'
    }[categorie] || 'Calendar';
  

      }

}
