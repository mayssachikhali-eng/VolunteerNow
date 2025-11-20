import { Component,signal } from '@angular/core';
import {CommonModule} from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HeaderCommun } from "../shared/headers/header-commun/header-commun";
import { Footer } from "../shared/footer/footer";
import { ChatbotButton } from "../chatbot/chatbot-button/chatbot-button";

interface EventForm {
  title: string;
  description: string;
  city: string;
  postalCode: string;
  street: string;
  country: string;
  datetime: string;
  places: number;
  category: string;
  status: 'ouvert' | 'ferme' | 'termine';
}



@Component({
  selector: 'app-ajout-evenement',
  imports: [CommonModule,
    FormsModule, HeaderCommun, Footer, ChatbotButton],
  templateUrl: './ajout-evenement.html',
  styleUrl: './ajout-evenement.css',
})
export class AjoutEvenement {// Formulaire réactif avec signals
  form = signal<EventForm>({
    title: '',
    description: '',
    city: '',
    postalCode: '',
    street: '',
    country: 'FR',
    datetime: '',
    places: 20,
    category: '',
    status: 'ouvert'
  });

  countries = signal([
    { code: 'FR', name: 'France', flag: 'FR' },
    { code: 'BE', name: 'Belgique', flag: 'BE' },
    { code: 'CH', name: 'Suisse', flag: 'CH' },
    { code: 'CA', name: 'Canada', flag: 'CA' },
    { code: 'MA', name: 'Maroc', flag: 'MA' },
    { code: 'SN', name: 'Sénégal', flag: 'SN' }
  ]);

  categories = signal([
    { value: 'environnement', label: 'Environnement & Écologie', icon: 'Leaf' },
    { value: 'humanitaire', label: 'Action Humanitaire', icon: 'Hand' },
    { value: 'education', label: 'Éducation & Formation', icon: 'Book' },
    { value: 'sante', label: 'Santé & Bien-être', icon: 'Heart' },
    { value: 'culture', label: 'Culture & Patrimoine', icon: 'Palette' },
    { value: 'sport', label: 'Sport & Inclusion', icon: 'Trophy' }
  ]);

  organization = signal({
    name: 'Association Soleil Levant',
    id: 42
  });

  onSubmit() {
    if (this.isFormValid()) {
      console.log('Événement publié :', this.form());
      alert('Événement créé avec succès !');
    }
  }

  isFormValid(): boolean {
    const f = this.form();
    return !!(
      f.title &&
      f.description &&
      f.city &&
      f.postalCode &&
      f.street &&
      f.datetime &&
      f.places > 0 &&
      f.category
    );
  }

  cancel() {
    if (confirm('Voulez-vous vraiment annuler ?')) {
      this.form.set({
        title: '', description: '', city: '', postalCode: '', street: '',
        country: 'FR', datetime: '', places: 20, category: '', status: 'ouvert'
      });
    }
  }
}


