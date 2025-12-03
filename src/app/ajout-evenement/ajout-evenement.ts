import { Component, OnInit, AfterViewInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as L from 'leaflet';

import { HeaderCommun } from "../shared/headers/header-commun/header-commun";
import { Footer } from "../shared/footer/footer";
import { ChatbotButton } from "../chatbot/chatbot-button/chatbot-button";
import { RouterLink } from '@angular/router';

import { EventService } from '../services/event.service';

@Component({
  selector: 'app-ajout-evenement',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderCommun, Footer, ChatbotButton, RouterLink],
  templateUrl: './ajout-evenement.html',
  styleUrls: ['./ajout-evenement.css'],
})
export class AjoutEvenement implements OnInit, AfterViewInit {

  form = signal({
    titre: '',
    description: '',
    date_event: '',
    localisation: '',
    ville: '',
    categorie: '',
    nb_places: 0,
    statut: 'ouvert',
    latitude: null as number | null,
    longitude: null as number | null
  });

  private map!: L.Map;
  private marker: L.Marker | null = null;

  constructor(private eventService: EventService) {}

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    this.initMap();
  }

  // -------------------------------
  // INITIALISATION DE LA CARTE
  // -------------------------------
  initMap(): void {
    const defaultLat = 36.8;
    const defaultLng = 10.17;

    // Initialiser la carte
    this.map = L.map('map').setView([defaultLat, defaultLng], 12);

    // Charger la tuile OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
    }).addTo(this.map);

    // Ajouter un marker simple au clic
    this.map.on('click', (e: any) => {
      const lat = e.latlng.lat;
      const lng = e.latlng.lng;

      // Supprimer l'ancien marker
      if (this.marker) {
        this.map.removeLayer(this.marker);
      }

      // Nouvel emplacement du marker
      this.marker = L.marker([lat, lng]).addTo(this.map);

      // Mettre à jour position dans le formulaire
      this.form.update(f => ({
        ...f,
        latitude: lat,
        longitude: lng
      }));
    });
  }

  // -------------------------------
  // ENVOI DU FORMULAIRE
  // -------------------------------
  onSubmit(): void {
    console.log("Formulaire envoyé :", this.form());
  }

  cancel() {
    window.history.back();
  }
}
