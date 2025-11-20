import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ImpactCardComponent } from "../impact-card-component/impact-card-component";

@Component({
  selector: 'app-impact-section-component',
  imports: [CommonModule, ImpactCardComponent],
  templateUrl: './impact-section-component.html',
  styleUrl: './impact-section-component.css',
})
export class ImpactSectionComponent {
  stats = [
  { icon: "👥", value: 8421, label: "Volontaires actifs" },
  { icon: "🏢", value: 127, label: "Associations partenaires" },
  { icon: "🌍", value: 312, label: "Événements réalisés" },
  { icon: "⏰", value: 14280, label: "Heures de bénévolat" }
];
  
}
