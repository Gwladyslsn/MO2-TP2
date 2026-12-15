// Types métier d'Agora : à compléter depuis le Swagger (http://localhost:8080/docs, API Agora)
// ou depuis le contrat OpenAPI (http://localhost:8080/openapi/agora.json).
// À écrire : Salle, Page<T>, Quartier, Equipement, Utilisateur, Reservation, Statut, Creneau,
// TableauDeBord… Règle du cours : `type` partout, unions de littéraux plutôt que `enum`.

export type Role = 'ASSOCIATION' | 'AGENT';

export type Utilisateur = {
  id: number;
  nom: string;
  email: string;
  role: Role;
};

export type Identifiants = {
  email: string;
  motDePasse: string;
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
