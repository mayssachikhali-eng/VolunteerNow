import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { EventService } from '../services/event.service';
import { AuthService } from '../services/auth.service';
import { UserModel } from '../models/user.model';
import { EventCard } from '../components/event-card/event-card';
import { Footer } from "../shared/footer/footer";
import { HeaderCommun } from '../shared/headers/header-commun/header-commun';
import { ChatbotButton } from "../chatbot/chatbot-button/chatbot-button";

@Component({
  selector: 'app-events-list',
  templateUrl: './events-list.html',
  styleUrls: ['./events-list.css'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    EventCard,
    HeaderCommun,
    Footer,
    ChatbotButton
  ]
})
export class EventsList implements OnInit {

  events: any[] = [];
  loading = true;
  mode: 'public' | 'volunteer' | 'organization' = 'public';
  currentUser: UserModel | null = null;
  title: string = 'Tous les événements près de chez vous 🌍';
  searchText: string = '';

  get filteredEvents(): any[] {
    if (!this.searchText) return this.events;
    return this.events.filter(e =>
      e.titre.toLowerCase().includes(this.searchText.toLowerCase()) ||
      e.localisation.toLowerCase().includes(this.searchText.toLowerCase()) ||
      e.description.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private eventService: EventService,
    private auth: AuthService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    // 🔹 Mock pour test sans localStorage
    // const userJson = localStorage.getItem('currentUser');
    // this.currentUser = userJson ? JSON.parse(userJson) : null;

 /*  this.currentUser = {
  id: '6935924234d871d1cb237507', // id du nouveau bénévole
  name: 'Nour',
  role: 'benevole',  // rôle bénévole
  orgId: undefined
};
*/
this.currentUser = {
  id: '6935929434d871d1cb23750a', // id de l'organisation
  name: 'Mon Organisation',
  role: 'organisation',  // rôle organisation
  orgId: undefined
};


    this.loadEvents();

    this.route.paramMap.subscribe(() => {
      this.loadEvents();
    });
  }

  private loadEvents(): void {
    this.loading = true;
    const url = this.router.url.split('?')[0];

    // 🔹 ROUTE UTILISATEUR
    if (url.startsWith('/user') && this.currentUser?.id) {
      this.mode = this.currentUser.role === 'organisation' ? 'organization' : 'volunteer';
      this.title = "📌 Mes événements";

      this.eventService.getEventsByUser(this.currentUser.id)
        .subscribe({
          next: (events) => {
            this.events = events;
            this.loading = false;
            this.cdr.detectChanges();
          },
          error: () => {
            this.events = [];
            this.loading = false;
            this.cdr.detectChanges();
          }
        });

    // 🔹 ROUTE PUBLIQUE
    } else {
      this.mode = 'public';
      this.title = "🌍 Tous les événements près de chez vous";

      this.eventService.getAllEvents()
        .subscribe({
          next: (events) => {
            this.events = events;
            this.loading = false;
            this.cdr.detectChanges();
          },
          error: () => {
            this.events = [];
            this.loading = false;
            this.cdr.detectChanges();
          }
        });
    }
  }

  handleDeleteEvent(event: any) {
    if (!confirm(`Voulez-vous vraiment supprimer l'événement "${event.titre}" ?`)) return;

    this.eventService.deleteEvent(event._id).subscribe({
      next: () => {
        this.events = this.events.filter(e => e._id !== event._id);
        this.cdr.detectChanges();
        alert('Événement supprimé avec succès !');
      },
      error: () => {
        alert('Erreur lors de la suppression de l’événement.');
      }
    });
  }

    handleEditEvent(event: any) {
    const newStatus = prompt(
      `Statut actuel : ${event.statut || 'Ouvert'}\n\nChoisissez le nouveau statut :\n1 → Terminé\n2 → Fermé`,
      '1'
    );

    if (!newStatus) return;

    let statusValue: 'Ouvert' | 'Fermé' | 'Terminé' = 'Terminé';
    if (newStatus.trim() === '2') {
      statusValue = 'Fermé';
    }

    this.eventService.updateEventStatus(event._id, statusValue).subscribe({
      next: (updatedEvent) => {
        event.statut = updatedEvent.statut;
        this.cdr.detectChanges();
        alert(`Statut mis à jour : ${statusValue}`);
      },
      error: (err) => {
        console.error(err);
        alert('Erreur lors de la mise à jour du statut.');
      }
    });
  }
}
