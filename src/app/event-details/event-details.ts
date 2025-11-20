import { Component } from '@angular/core';
import { HeaderCommun } from '../shared/headers/header-commun/header-commun';
import { DatePipe, NgStyle } from '@angular/common';
import { Footer } from '../shared/footer/footer';

export type Event = {
  titre:string,
  date:Date,
  lieu:string,
  domaine:string,
  categorie:string,
  statut:string,
  nbPacles:number,
  description:string
}
@Component({
  selector: 'app-event-details',
  imports: [HeaderCommun,Footer, DatePipe, NgStyle],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css',
})
export class EventDetails {
  event: Event = {
  titre: "Nettoyage de la plage de la Marsa",
  date: new Date("2025-03-12T10:00:00"),
  lieu: "La Marsa, Tunis",
  domaine: "Environnement",
  categorie: "Association CleanEarth",
  statut: 'Ouvert',
  nbPacles:100,
  description:
    "Cet événement s’inscrit dans une initiative citoyenne visant à préserver et restaurer la beauté naturelle de la plage de la Marsa. "
    + "L’objectif principal est de mobiliser les bénévoles autour d’une action écologique concrète afin de collecter les déchets plastiques, "
    + "sensibiliser les habitants aux enjeux environnementaux et encourager des comportements responsables. \n\n"
    + "Au programme : une présentation des impacts du plastique sur la faune marine, la distribution de gants, sacs et matériel de nettoyage, "
    + "ainsi qu’une session de tri sélectif accompagnée par les membres de l’association. Des ateliers de sensibilisation pour enfants et adultes "
    + "seront également organisés tout au long de la matinée. \n\n"
    + "Cet événement est ouvert à tous : étudiants, familles, citoyens engagés ou simples curieux souhaitant contribuer à un environnement plus propre. "
    + "Aucune compétence particulière n’est requise, seulement de la motivation et une envie de faire bouger les choses. Refreshments et certificats "
    + "de participation seront offerts à la fin de l’activité."
};

  Demande:string = "En cours";

}
