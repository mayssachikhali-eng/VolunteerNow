import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';  // pour *ngIf ou *ngFor si utilisé
import { RouterModule } from '@angular/router';  // ← nécessaire pour routerLink
import { EventModel } from '../../models/event.model';

@Component({
  selector: 'app-event-card',
  templateUrl: './event-card.html',
  styleUrls: ['./event-card.css'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule
  ]
})
export class EventCard {
  @Input() event!: EventModel;
}
