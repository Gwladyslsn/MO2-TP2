import type { Utilisateur } from '../types/agora.ts';
import { lireJeton } from './jeton';

export type EtatAuth = {
    statut: 'anonyme' | 'connexion' | 'connecte' | 'erreur';
    utilisateur: Utilisateur | null;
    jeton: string | null;
    erreur: string | null;
};

// Les actions possibles, typées par une union discriminée : le reducer ne peut rien oublier
export type ActionAuth =
    | { type: 'connexion' }
    | { type: 'connecte'; utilisateur: Utilisateur; jeton: string }
    | { type: 'echec'; message: string }
    | { type: 'deconnexion' };

// Fonction pure : (état, action) → nouvel état, sans effet de bord
export function reducerAuth(etat: EtatAuth, action: ActionAuth): EtatAuth {
    switch (action.type) {
        case 'connexion':
            return { ...etat, statut: 'connexion', erreur: null };
        case 'connecte':
            return {
                statut: 'connecte',
                utilisateur: action.utilisateur,
                jeton: action.jeton,
                erreur: null,
            };
        case 'echec':
            return { statut: 'erreur', utilisateur: null, jeton: null, erreur: action.message };
        case 'deconnexion':
            return { statut: 'anonyme', utilisateur: null, jeton: null, erreur: null };
    }
}

// Au démarrage, un jeton en sessionStorage est à vérifier (GET /auth/moi) avant de croire l'utilisateur connecté
export function etatInitial(): EtatAuth {
    const jeton = lireJeton();
    return { statut: jeton ? 'connexion' : 'anonyme', utilisateur: null, jeton, erreur: null };
}
