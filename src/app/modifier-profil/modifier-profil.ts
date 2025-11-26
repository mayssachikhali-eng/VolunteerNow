import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HeaderCommun } from "../shared/headers/header-commun/header-commun";
import { ChatbotButton } from "../chatbot/chatbot-button/chatbot-button";
import { Footer } from "../shared/footer/footer";


@Component({
  selector: 'app-modifier-profil',
  imports: [FormsModule, CommonModule, HeaderCommun, ChatbotButton, Footer],
  templateUrl: './modifier-profil.html',
  styleUrl: './modifier-profil.css',
})
export class ModifierProfil {
  // Champs utilisateur pré-remplis
  name: string = "";
  email: string = "";
  phone: string = "";
  ville: string = "";
  bio: string = "";

  // Mot de passe
  oldPassword: string = "";
  changePassword: boolean = false;
  newPassword: string = "";
  confirmPassword: string = "";

  // Photo
  profilePhoto: File | null = null;
  previewUrl: any = null;

  constructor() {}

  ngOnInit(): void {
    // 🚀 Pré-remplir le formulaire depuis le backend plus tard
    // Pour l’instant : valeurs exemple
    this.name = "Utilisateur Test";
    this.email = "user@gmail.com";
    this.phone = "22000000";
    this.ville = "Tunis";
    this.bio = "Ma bio actuelle...";

    // Si tu as l'URL de la photo actuelle depuis le backend :
    // this.previewUrl = "http://localhost:3000/uploads/users/user.png";
  }

  // 📸 Gestion du changement de photo + aperçu
  onFileSelected(event: any) {
    this.profilePhoto = event.target.files[0];

    if (!this.profilePhoto) return;

    const reader = new FileReader();
    reader.onload = () => {
      this.previewUrl = reader.result; // affichage instantané de l'aperçu
    };
    reader.readAsDataURL(this.profilePhoto);
  }

  // 💾 Soumission du formulaire
  updateProfile() {
    const formData = new FormData();

    // Données texte
    formData.append("name", this.name);
    formData.append("email", this.email);
    formData.append("phone", this.phone);
    formData.append("ville", this.ville);
    formData.append("bio", this.bio);
    formData.append("oldPassword", this.oldPassword);

    // Si l’utilisateur veut changer le mot de passe
    if (this.changePassword) {
      formData.append("newPassword", this.newPassword);
      formData.append("confirmPassword", this.confirmPassword);
    }

    // Si une nouvelle photo est sélectionnée
    if (this.profilePhoto) {
      formData.append("photo", this.profilePhoto);
    }

    // ❗ Pour le moment frontend only :
    console.log("📤 Données envoyées au backend :", formData);

    alert("Formulaire prêt ! (Test en mode frontend)");
  }
}
