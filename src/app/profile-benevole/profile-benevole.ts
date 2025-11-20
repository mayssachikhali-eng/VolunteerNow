import { Component,signal } from '@angular/core';
import {CommonModule} from '@angular/common';

interface Badge {
  icon: string;
  name: string;
  unlocked: boolean;
}

interface Event {
  icon: string;
  title: string;
  date: string;
  location: string;
  status: 'completed' | 'upcoming';
}



@Component({
  selector: 'app-profile-benevole',
  imports: [CommonModule],
  templateUrl: './profile-benevole.html',
  styleUrl: './profile-benevole.css',
})





export class ProfileBenevole {
  userName = signal('Alexandre Dupont');
  joinYear = signal(2023);
  interests = signal(['Écologie', 'Solidarité', 'Éducation']);
  eventsCount = signal(24);
  rating = signal(4.9);
  badgesCount = signal(3);

  badges = signal<Badge[]>([
    { icon: '🌱', name: 'Éco-Héros', unlocked: true },
    { icon: '❤️', name: 'Cœur Solidaire', unlocked: true },
    { icon: '🔒', name: 'À débloquer', unlocked: false },
    { icon: '🔒', name: 'À débloquer', unlocked: false }
  ]);

  recentEvents = signal<Event[]>([
    {
      icon: '🌱',
      title: 'Nettoyage de plage',
      date: '15 nov.',
      location: 'Marseille',
      status: 'completed'
    },
    {
      icon: '🎒',
      title: 'Soutien scolaire',
      date: '19 nov.',
      location: 'Lyon',
      status: 'upcoming'
    },
    {
      icon: '❤️',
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

