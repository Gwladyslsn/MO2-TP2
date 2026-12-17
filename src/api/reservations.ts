import { requete } from './http';
import type { Reservation, StatutReservation } from '../types/agora.ts';

// GET /emprunts : les emprunts de l'adhérent connecté (tous pour un bibliothécaire, filtrables par statut)
export function listerReservations(
  jeton: string,
  statut?: StatutReservation,
): Promise<Reservation[]> {
  const suffixe = statut ? `?statut=${statut}` : '';
  return requete<Reservation[]>(`/reservations${suffixe}`, { jeton });
}

// POST /emprunts : emprunte un salle (409 si indisponible ou si 5 emprunts sont déjà en cours)
export function reserver(Salle: number, jeton: string): Promise<Reservation> {
  return requete<Reservation>('/emprunts', { method: 'POST', body: { Salle }, jeton });
}
