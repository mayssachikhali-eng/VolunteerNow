import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfileService } from '../services/profile';
import { HeaderCommun } from "../shared/headers/header-commun/header-commun";
import { Footer } from "../shared/footer/footer";
import { ChatbotButton } from "../chatbot/chatbot-button/chatbot-button"; 
import { RouterLink } from "@angular/router";


type EventItem = {
  id: number;
  titre: string;
  date: string;
  lieu: string;
  // categorie: string; ← SUPPRIMÉ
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
  imports: [CommonModule, HeaderCommun, Footer, ChatbotButton, RouterLink
  ],
  standalone: true,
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
currentUser: any = null;

ngOnInit() {
  const user = localStorage.getItem('user');
  if (user) {
    this.currentUser = JSON.parse(user);
  }
}
  notifications = [
  { id: 1, message: "Votre événement a été approuvé." },
  { id: 2, message: "Un bénévole a rejoint votre mission." }
];


  constructor(private profileService: ProfileService) {
    this.organisation.set(this.profileService.getOrganisation());
  }

  notifOpen = false;

toggleNotifications() {
  this.notifOpen = !this.notifOpen;
}

}

