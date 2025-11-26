import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from "@angular/router";


@Component({
  selector: 'app-forgot-password',
  imports: [FormsModule, RouterLink],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css',
})
export class ForgotPassword {

  email: string = '';

  constructor() {}

  onSubmit() {
    if (!this.email) return;

    // 👉 Ici juste un log car tu veux seulement le FRONT-END
    console.log("Email envoyé pour réinitialisation :", this.email);

    alert("Un lien de réinitialisation vous a été envoyé !");
  }
}
