import { Component,OnInit } from '@angular/core';
import { HeaderCommun } from '../shared/headers/header-commun/header-commun';
import { DatePipe, NgStyle } from '@angular/common';
import { Footer } from '../shared/footer/footer';
import { ActivatedRoute, Router } from '@angular/router';
import { EventService } from '../services/detailEvent.service';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { CandidatureService } from '../services/candidature.service';

@Component({
  selector: 'app-event-details',
  imports: [HeaderCommun,Footer, DatePipe, NgStyle, CommonModule],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css',
})
export class EventDetails implements OnInit {

  event: any;
  eventId!: string;
  candidatureStatus: string = "none";



  constructor(
    private route: ActivatedRoute,
    private eventService: EventService,
    private candidatureService: CandidatureService,
    private router: Router,
    private cdr : ChangeDetectorRef
  ) {};


  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    console.log("ID reçu depuis l’URL =", id);    //debug

    //Récuperer les details d'un évènement
    this.eventService.getEventById(id!).subscribe({
      next: (data) => {
        console.log("📌 Détails événement :", data);

        data.date_event = new Date(data.date_event);
        this.event = data;
        this.cdr.detectChanges();
      },
      error: (err) => console.error(err)
    });

    //Récuperer le status de la candidature
    this.candidatureService.getCandidatureStatus(id!).subscribe(res =>{
      this.candidatureStatus = res.status;
      console.log("STATUT CANDIDATURE =", this.candidatureStatus);  //debug
    })
  }

  goToOrganisationProfile(orgId: string) {
    this.router.navigate(['/Profil-organisation', orgId]);
  }

  formatImageUrl(photo: string | undefined) {
  if (!photo) return 'assets/default.png'; // une image par défaut

  // Si la valeur contient déjà http → on ne touche à rien
  if (photo.startsWith('http')) return photo;

  // Si la valeur commence par /uploads → on retire le slash double
  if (photo.startsWith('/')) {
    return 'http://localhost:3000' + photo;
  }

  // Sinon → cas normal
  return 'http://localhost:3000/' + photo;
  
}


}
