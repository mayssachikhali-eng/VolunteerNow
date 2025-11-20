import { Injectable } from '@angular/core';
import { EventModel } from '../models/event.model';

@Injectable({
  providedIn: 'root'
})
export class EventService {

  // ⭐ Pour le moment : base de données FAKE (plus tard remplacée par une API)
  private events: EventModel[] = [
    {
      id: 1,
      title: 'Nettoyage des plages',
      date: '2025-03-15',
      city: 'La Marsa',
      description: 'Un moment convivial pour protéger notre littoral.',
      imageUrl: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d',
      participantsIds: [1, 3],
      organizationId: 10,
      public: true
    },
    {
      id: 2,
      title: 'Dons de sang',
      date: '2025-03-18',
      city: 'Hôpital Charles Nicolle',
      description: 'Contribuez à sauver des vies par un geste solidaire.',
      imageUrl: 'https://images.unsplash.com/photo-1603570417598-6d9b97f5f66c',
      participantsIds: [1],
      organizationId: 11,
      public: true
    },
    {
      id: 3,
      title: 'Atelier éducation numérique',
      date: '2025-03-22',
      city: 'Ariana',
      description: 'Aidez les jeunes à découvrir les bases de la programmation.',
      imageUrl: 'https://images.unsplash.com/photo-1581578017423-59e2947e9a0b',
      participantsIds: [2],
      organizationId: 12,
      public: true
    }
  ];

  // ⭐ Récupérer tous les événements
  getAllEvents(): EventModel[] {
    return this.events;
  }

  // ⭐ Récupérer les événements d’un bénévole
  // (si on vient de /profile/volunteer)
  getEventsByVolunteer(volunteerId: number): EventModel[] {
    return this.events.filter(ev => ev.participantsIds?.includes(volunteerId));
  }

  // ⭐ Récupérer les événements d’une organisation
  // (si on vient de /profile/organization)
  getEventsByOrganization(orgId: number): EventModel[] {
    return this.events.filter(ev => ev.organizationId === orgId);
  }

}
