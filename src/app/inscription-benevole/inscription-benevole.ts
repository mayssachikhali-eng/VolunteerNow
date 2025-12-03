// src/app/inscription-benevole/inscription-benevole.ts
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Footer } from "../shared/footer/footer";
import { ChatbotButton } from '../chatbot/chatbot-button/chatbot-button';
import { RouterLink } from "@angular/router";
import { HeaderInscrit } from "../shared/headers/header-inscrit/header-inscrit";

@Component({
  selector: 'app-inscription-benevole',
  standalone: true,
  imports: [CommonModule, FormsModule, Footer, ChatbotButton, RouterLink, HeaderInscrit],
  templateUrl: './inscription-benevole.html',
  styleUrls: ['./inscription-benevole.css']  // ⚡ corrigé ici
})
export class InscriptionBenevoleComponent {
  submitted = false;

  onSubmit(form: NgForm) {
    if (form.valid && this.countInterets(form) >= 2) {
      this.submitted = true;
      console.log('Inscription OK →', form.value);
    } else {
      console.log('Formulaire invalide ou moins de 2 centres d’intérêt.');
    }
  }

  countInterets(form: NgForm): number {
    const keys = ['ecologie', 'solidarite', 'education', 'sante', 'culture', 'sport'];
    return keys.filter(k => form.value[k]).length;
  }

  openChatbot() {
    alert('Besoin d’aide ?\nJe suis là pour vous guider !');
  }
}
