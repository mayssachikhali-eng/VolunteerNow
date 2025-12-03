import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';  // pour *ngIf et *ngFor
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { EventService } from '../services/event.service';
import { AuthService } from '../services/auth.service';
import { EventModel } from '../models/event.model';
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

  events: EventModel[] = [];
  loading = true;
  mode: 'public' | 'volunteer' | 'organization' = 'public';
  currentUser: UserModel | null = null;
  title: string = 'Tous les événements près de chez vous 🌍';
  searchText: string = '';
get filteredEvents(): EventModel[] {
  if (!this.searchText) return this.events;
  return this.events.filter(e =>
    e.title.toLowerCase().includes(this.searchText.toLowerCase()) ||
    e.city.toLowerCase().includes(this.searchText.toLowerCase()) ||
    e.description.toLowerCase().includes(this.searchText.toLowerCase())  // 🔹 ajout pour la description
  );
}


  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private eventService: EventService,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    // 1️⃣ récupérer l'utilisateur courant
    this.auth.getCurrentUser().subscribe(user => {
      this.currentUser = user;
      this.loadEvents();
    });

    // 2️⃣ recharger si les params changent (ex: orgId)
    this.route.paramMap.subscribe(() => {
      this.loadEvents();
    });
  }

  // 3️⃣ Charger les événements selon le contexte
 private loadEvents(): void {
  this.loading = true;
  const url = this.router.url.split('?')[0];

  if (url.startsWith('/volunteer')) {
    this.mode = 'volunteer';
    this.title = "📌 Mes événements";

    if (this.currentUser?.role === 'volunteer') {
      this.events = this.eventService.getEventsByVolunteer(this.currentUser.id);
    } else {
      this.events = this.eventService.getAllEvents().filter(e => e.public);
    }
  }
  else if (url.startsWith('/organization')) {
    this.mode = 'organization';
    this.title = "📌 Mes événements";

    const orgIdParam = Number(this.route.snapshot.paramMap.get('orgId')) || this.currentUser?.orgId;
    if (orgIdParam) {
      this.events = this.eventService.getEventsByOrganization(orgIdParam);
    } else {
      this.events = [];
    }
  }
  else {
    this.mode = 'public';
    this.title = "🌍 Tous les événements près de chez vous";

    this.events = this.eventService.getAllEvents().filter(e => e.public);
  }

  this.loading = false;
}



  // ⚡ Supprimer un événement
  handleDeleteEvent(event: EventModel) {
    if (!confirm(`Voulez-vous vraiment supprimer l'événement "${event.title}" ?`)) return;

    this.eventService.deleteEvent(event.id).subscribe({
      next: () => {
        this.events = this.events.filter(e => e.id !== event.id);
        alert('Événement supprimé avec succès !');
      },
      error: (err) => {
        console.error(err);
        alert('Erreur lors de la suppression de l’événement.');
      }
    });
  }

  // ⚡ Modifier le statut d’un événement
  handleEditEvent(event: EventModel) {
    const newStatus = prompt(
      `Marquer l'événement "${event.title}" comme :\n1. Terminé\n2. Fermé`,
      'Terminé'
    );

    if (!newStatus) return;

    const statusValue = newStatus.toLowerCase() === 'fermé' ? 'Fermé' : 'Terminé';

    this.eventService.updateEventStatus(event.id, statusValue).subscribe({
      next: (updatedEvent) => {
        event.status = updatedEvent.status; // Met à jour le tableau local
        alert(`Statut mis à jour : ${statusValue}`);
      },
      error: (err) => {
        console.error(err);
        alert('Erreur lors de la mise à jour du statut.');
      }
    });
  }
}
