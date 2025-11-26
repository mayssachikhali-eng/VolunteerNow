import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as L from 'leaflet';

import { HeaderCommun } from "../shared/headers/header-commun/header-commun";
import { Footer } from "../shared/footer/footer";
import { ChatbotButton } from "../chatbot/chatbot-button/chatbot-button";

import { RouterLink } from '@angular/router';

// Service backend (à créer si pas encore)
import { EventService } from '../services/event.service';

@Component({
  selector: 'app-ajout-evenement',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderCommun, Footer, ChatbotButton, RouterLink],
  templateUrl: './ajout-evenement.html',
  styleUrls: ['./ajout-evenement.css'],
})
export class AjoutEvenement implements OnInit {

  // -------------------------------
  // FORMULAIRE AVEC SIGNAL
  // -------------------------------
  form = signal({
    titre: '',
    description: '',
    date_event: '',
    localisation: '',
    ville: '',
    categorie: '',
    nb_places: 0,
    statut: 'ouvert',

    // Position GPS
    latitude: null as number | null,
    longitude: null as number | null
  });

  // -------------------------------
  // LEAFLET VARIABLES
  // -------------------------------
  private map!: L.Map;
  private marker!: L.Marker;

  constructor(private eventService: EventService) {}

  ngOnInit(): void {
    this.initMap();
  }

  // -------------------------------
  // INITIALISATION DE LA CARTE
  // -------------------------------
  initMap(): void {
    const defaultLat = 36.8;
    const defaultLng = 10.17;

    this.map = L.map('map').setView([defaultLat, defaultLng], 12);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
    }).addTo(this.map);

    // Quand on clique → choisir position
    this.map.on('click', (e: any) => {
      const lat = e.latlng.lat;
      const lng = e.latlng.lng;

      // Supprimer ancien marker
      if (this.marker) {
        this.map.removeLayer(this.marker);
      }

      // Ajouter nouveau marker
      this.marker = L.marker([lat, lng]).addTo(this.map);

      // Mettre à jour le form
      this.form.update(f => ({
        ...f,
        latitude: lat,
        longitude: lng
      }));
    });
  }

  // -------------------------------
  // ENVOI DU FORMULAIRE AU BACKEND
  // -------------------------------
  onSubmit(): void {
    
  }

  // -------------------------------
  // ANNULER
  // -------------------------------
  cancel() {
    window.history.back();
  }

  // -------------------------------
  // LISTE DES CATÉGORIES (si utilisé)
  // -------------------------------
  categories() {
    return [
      { value: "environnement", label: "Environnement", icon: "🌱" },
      { value: "social", label: "Social", icon: "🤝" },
      { value: "sante", label: "Santé", icon: "❤️" },
      { value: "education", label: "Éducation", icon: "📘" },
      { value: "humanitaire", label: "Humanitaire", icon: "🌍" },
    ];
  }

  // -------------------------------
  // LISTE DES PAYS
  // -------------------------------
  countries() {
    return [
      { code: 'FR', name: 'France', flag: '🇫🇷' },
      { code: 'TN', name: 'Tunisie', flag: '🇹🇳' },
      { code: 'BE', name: 'Belgique', flag: '🇧🇪' },
      { code: 'CA', name: 'Canada', flag: '🇨🇦' },
      { code: 'MA', name: 'Maroc', flag: '🇲🇦' },
      { code: 'DZ', name: 'Algérie', flag: '🇩🇿' }
    ];
  }

}
