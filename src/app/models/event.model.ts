export interface EventModel {
  id: number;
  title: string;
  date: string;
  city: string;
  description: string;
  imageUrl: string;
  participantsIds?: number[];
  organizationId?: number;
  public?: boolean;
  status?: 'Ouvert' | 'Fermé' | 'Terminé';  // ← ajouté pour pouvoir mettre à jour le statut
}
