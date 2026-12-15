export type Role = 'ASSOCIATION' | 'AGENT';

export type StatutReservation = 'EN_ATTENTE' | 'VALIDEE' | 'REFUSEE' | 'ANNULEE';

export type Utilisateur = {
  id: number;
  nom: string;
  email: string;
  role: Role;
  commune: string;
};

export type Identifiants = {
  email: string;
  motDePasse: string;
};

export type Quartier = {
  id: number;
  nom: string;
};

export type Equipement = {
  code: string;
  libelle: string;
};

export type Salle = {
  id: number;
  nom: string;
  quartier: string;
  capacite: number;
  equipements: string[];
  tarifHoraire: number;
  surface: number;
  description: string;
  disponibles: number;
};

// Filtres acceptés par GET /livres (tous facultatifs)
export type FiltresSalles = {
  q?: string;
  disponible?: boolean;
  page?: number;
  capacite?: number;
};

export type Page<Salle> = {
  contenu: Salle[];
  page: number;
  taille: number;
  totalElements: number;
  totalPages: number;
};

export type Creneau = {
  date: string;
  heureDebut: string;
  heureFin: string;
  statut: string;
};

export type Reservation = {
  id: number;
  salleId: number;
  salleNom: string;
  associationId: number;
  associationNom: string;
  date: string;
  heureDebut: string;
  heureFin: string;
  participants: number;
  objet: string;
  besoins: string | null;
  statut: string;
  motifRefus: string | null;
  creeLe: string;
  traiteLe: string | null;
  montant: number;
};

export type TableauDeBord = {
  enAttente: number;
  valideesCeMois: number;
  delaiMoyenHeures: number;
  tauxOccupationParSalle: Array<object>;
};

// Les deux types ci-dessous sont utilisés par src/api/http.ts (erreurs au format RFC 9457).
export type ErreurChamp = {
  champ: string;
  message: string;
};

export type ProblemDetails = {
  type: string;
  title: string;
  status: number;
  detail: string;
  instance?: string;
  /** Présent sur les 400 de validation : une entrée par champ invalide */
  errors?: ErreurChamp[];
};

export type Connexion = {
  token: string;
  utilisateur: Utilisateur;
};
