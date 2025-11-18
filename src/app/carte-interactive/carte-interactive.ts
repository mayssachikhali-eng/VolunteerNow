import { Component, AfterViewInit } from '@angular/core';
import { Footer } from "../shared/footer/footer";
import { HeaderCommun } from '../shared/headers/header-commun/header-commun';
import * as L from 'leaflet';

@Component({
  selector: 'app-carte-interactive',
  standalone: true,
  imports: [Footer, HeaderCommun],
  templateUrl: './carte-interactive.html',
  styleUrls: ['./carte-interactive.css']
})
export class CarteInteractive implements AfterViewInit {

  event = {
    name:"Don du Sang",
    localisation: "tunis"
  };
  
  cityCoords: any = {
  "tunis": [36.8065, 10.1815],
  "sousse": [35.8256, 10.63699],
  "nabeul": [36.4560, 10.7340],
  "bizerte": [37.2746, 9.8739],
  "sfax": [34.7406, 10.7603]
  };



  private map!: L.Map;
  private userMarker?: L.Marker;

  ngAfterViewInit(): void {
    this.initMap();
  }

  private initMap(): void {
    // Initialisation de la carte centrée sur Tunis
    this.map = L.map('map').setView([36.8065, 10.1815], 10);

    // Tuiles OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap contributors'
    }).addTo(this.map);

    /**********************************************************************/
    const coords = this.cityCoords[this.event.localisation.toLowerCase()];
if (coords) {
  const icon = L.divIcon({
    className:'',
    html:`<div style="font-size: 30px;
          filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
          animation: bounceIn 1s ease-out forwards;
          transform-origin: center bottom;
          display: inline-block;">&#x1F4CD;</div>`,
    iconSize: [40, 40],
    iconAnchor: [20, 40],
    popupAnchor: [0, -40]
  });

  // Crée le popup avec <style> intégré
  const popupContent = `
    <div style="font-family: 'Open Sans', sans-serif; text-align:center; padding:10px; min-width:160px;">
      <style>
        .participate-btn {
          margin-top: 8px;
          background: #0097A7;
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 8px;
          font-size: 0.9rem;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.25s ease;
          box-shadow: 0 2px 6px rgba(0,151,167,0.3);
          display: inline-block;
        }
        .participate-btn:hover {
          background: #007a87 !important;
          transform: translateY(-2px) !important;
          box-shadow: 0 4px 12px rgba(0,151,167,0.5) !important;
        }
      </style>

      <h3 style="margin:0 0 6px; color:#FFA500; font-weight:600; font-size:1.1rem;">
        ${this.event.name}
      </h3>
      <button class="participate-btn">
        Participer
      </button>
    </div>
  `;

  L.marker(coords, { icon })
    .addTo(this.map)
    .bindPopup(popupContent);
}


/***********************************************************/

    // === ICÔNE PERSONNALISÉE SVG (Orange animé) ===
    const redIcon = L.divIcon({
      className: 'custom-location-marker',
      html: `
        <div style="position: relative; width: 40px; height: 40px;">
          <!-- Cercle pulse -->
          <div style="
            position: absolute; top: 0; left: 0;
            width: 40px; height: 40px;
            background: #FFA500; border-radius: 50%;
            opacity: 0.4; animation: pulse 2s infinite;
          "></div>
          
          <!-- Pin central -->
          <div style="
            position: absolute; top: 4px; left: 4px;
            width: 32px; height: 32px;
            background: #FFA500; border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            display: flex; align-items: center; justify-content: center;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          ">
            <span style="
              color: white; font-size: 16px;
              transform: rotate(45deg); font-weight: bold;
            ">📍</span>
          </div>
        </div>
      `,
      iconSize: [40, 40],
      iconAnchor: [20, 40],
      popupAnchor: [0, -40]
    });

    // === LOCALISATION UTILISATEUR ===
    this.map.on('locationfound', (e: L.LocationEvent) => {
      const lat = e.latlng.lat;
      const lng = e.latlng.lng;

      // Supprimer l'ancien marqueur
      if (this.userMarker) {
        this.map.removeLayer(this.userMarker);
      }

      // Ajouter le marqueur
      this.userMarker = L.marker([lat, lng], { icon: redIcon })
        .addTo(this.map)
        .bindPopup('<b style="color:#FFA500; font-size:1.1rem;">📍 Vous êtes ici !</b><br><span style="color:#0097A7;">Prêt à aider près de chez vous ?</span>')
        .openPopup();

      // Cercle de précision
      L.circle([lat, lng], {
        radius: e.accuracy / 2,
        color: '#0097A7',
        weight: 2,
        opacity: 0.7,
        fillColor: '#0097A7',
        fillOpacity: 0.1
      }).addTo(this.map);
      setTimeout(() => {
    this.removeUserLocation();
  }, 10000);
    });

    this.map.on('locationerror', () => {
      alert('Impossible de vous localiser. Vérifiez les permissions de géolocalisation.');
    });

    // === BOUTON LOCALISATION PERSONNALISÉ ===
    const LocateControl = L.Control.extend({
      options: { position: 'bottomright' },

      onAdd: () => {
        const div = L.DomUtil.create('div', 'leaflet-bar leaflet-control leaflet-control-custom');
        div.innerHTML = `
          <a href="#" title="Me localiser" role="button"
             style="background:#FFA500;color:white;width:40px;height:40px;
                    display:flex;align-items:center;justify-content:center;
                    border-radius:50%;box-shadow:0 3px 10px rgba(255,165,0,0.4);
                    font-size:1.4rem;transition:all 0.2s ease;">📍</a>
        `;

        div.onclick = (event) => {
          L.DomEvent.preventDefault(event);
          this.map.locate({ setView: true, maxZoom: 15 });
        };

        return div;
      }
    });

    this.map.addControl(new LocateControl());
  }

  private removeUserLocation(): void {
  if (this.userMarker) {
    this.map.removeLayer(this.userMarker);
    this.userMarker = undefined;
  }
}
}