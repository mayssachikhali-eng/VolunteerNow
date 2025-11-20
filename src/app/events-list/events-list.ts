import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';  // pour *ngIf et *ngFor
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';  // pour routerLink
import { ActivatedRoute, Router } from '@angular/router';
import { EventService } from '../services/event.service';
import { AuthService } from '../services/auth.service';
import { EventModel } from '../models/event.model';
import { UserModel } from '../models/user.model';
import { EventCard } from '../components/event-card/event-card';

@Component({
  selector: 'app-events-list',
  templateUrl: './events-list.html',
  styleUrls: ['./events-list.css'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule, 
    EventCard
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
      e.city.toLowerCase().includes(this.searchText.toLowerCase())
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
      if (this.currentUser?.role === 'volunteer') {
        this.events = this.eventService.getEventsByVolunteer(this.currentUser.id);
      } else {
        // fallback : si pas connecté, afficher uniquement les événements publics
        this.events = this.eventService.getAllEvents().filter(e => e.public);
      }
    }
    else if (url.startsWith('/organization')) {
      this.mode = 'organization';
      const orgIdParam = Number(this.route.snapshot.paramMap.get('orgId')) || this.currentUser?.orgId;
      if (orgIdParam) {
        this.events = this.eventService.getEventsByOrganization(orgIdParam);
      } else {
        this.events = [];
      }
    }
    else {
      // page publique /events
      this.mode = 'public';
      this.events = this.eventService.getAllEvents().filter(e => e.public);
    }

    this.loading = false;
  }
}
