import { Component,signal } from '@angular/core';
import {CommonModule} from '@angular/common';
import { HeaderCommun } from "../shared/headers/header-commun/header-commun";
import { ChatbotButton } from "../chatbot/chatbot-button/chatbot-button";
import { Footer } from "../shared/footer/footer";
import { RouterLink } from "@angular/router";

interface Badge {
  icon: string;
  name: string;
  unlocked: boolean;
}

interface Event {
  category:String,
  title: string;
  date: string;
  location: string;
  status: 'completed' | 'upcoming';
}



@Component({
  selector: 'app-profile-benevole',
  imports: [CommonModule, HeaderCommun, ChatbotButton, Footer, RouterLink],
  templateUrl: './profile-benevole.html',
  styleUrl: './profile-benevole.css',
})





export class ProfileBenevole {
  userName = signal('Alexandre Dupont');
  joinYear = signal(2023);
  interests = signal(['Écologie & Environnement', 'Solidarité & Aide sociale']);
  eventsCount = signal(24);
  rating = signal(4.9);
  badgesCount = signal(3);

  badges = signal<Badge[]>([
    { icon: '🌱', name: 'Éco-Héros', unlocked: true },
    { icon: '❤️', name: 'Cœur Solidaire', unlocked: true },
  ]);

  recentEvents = signal<Event[]>([
  {
    category: 'environnement',
    title: 'Nettoyage de plage',
    date: '15 nov.',
    location: 'Marseille',
    status: 'completed'
  },
  {
    category: 'education',
    title: 'Soutien scolaire',
    date: '19 nov.',
    location: 'Lyon',
    status: 'upcoming'
  },
  {
    category: 'alimentaire',
    title: 'Collecte alimentaire',
    date: '10 nov.',
    location: 'Paris',
    status: 'completed'
  }
]);


  openChatbot() {
    alert('🟠🔵 Chatbot en cours de développement !\nPosez-moi vos questions sur votre profil ou vos événements.');
  }
}

