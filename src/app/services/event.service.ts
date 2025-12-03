import { Injectable } from '@angular/core';
import { EventModel } from '../models/event.model';
import { Observable, of } from 'rxjs'; // ← nécessaire pour simuler les appels HTTP

@Injectable({
  providedIn: 'root'
})
export class EventService {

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
      public: true,
      status: 'Ouvert' // ← ajouté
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
      public: true,
      status: 'Ouvert'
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
      public: true,
      status: 'Ouvert'
    },
     {
      id: 4,
      title: 'Campagne de plantation d’arbres',
      date: '2025-12-05',
      city: 'Tunis',
      description: 'Plantons des arbres pour un environnement plus vert !',
      imageUrl: 'https://images.unsplash.com/photo-1604026491230-1234567890',
      participantsIds: [],
      organizationId: 10, // correspond à ton organisation test
      public: true,
      status: 'Ouvert'
    }
  ];

  // ⭐ Récupérer tous les événements
  getAllEvents(): EventModel[] {
    return this.events;
  }

  // ⭐ Récupérer les événements d’un bénévole
  getEventsByVolunteer(volunteerId: number): EventModel[] {
    return this.events.filter(ev => ev.participantsIds?.includes(volunteerId));
  }

  // ⭐ Récupérer les événements d’une organisation
  getEventsByOrganization(orgId: number): EventModel[] {
    return this.events.filter(ev => ev.organizationId === orgId);
  }

  // ⭐ Supprimer un événement
  deleteEvent(eventId: number): Observable<void> {
    this.events = this.events.filter(ev => ev.id !== eventId);
    return of(); // simule un Observable HTTP
  }

  // ⭐ Mettre à jour le statut d’un événement
  updateEventStatus(eventId: number, status: 'Ouvert' | 'Fermé' | 'Terminé'): Observable<EventModel> {
    const event = this.events.find(ev => ev.id === eventId);
    if (event) {
      event.status = status;
    }
    return of(event!); // simule un Observable HTTP
  }
}
