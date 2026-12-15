import { requete } from './http';
import type { Equipement, FiltresSalles, Salle, Page } from '../types/agora';

// Construit la chaîne de requête (?q=verne&genre=ROMAN) en ignorant les filtres vides
function versQueryString(filtres: FiltresSalles): string {
    const params = new URLSearchParams();
    for (const [cle, valeur] of Object.entries(filtres)) {
        if (valeur !== undefined && valeur !== '') params.set(cle, String(valeur));
    }
    const chaine = params.toString();
    return chaine ? `?${chaine}` : '';
}

// GET /livres : une page du catalogue, filtrée par q, genre, disponible, triée par titre ou année
export function listerSalles(
    filtres: FiltresSalles = {},
    signal?: AbortSignal,
): Promise<Page<Salle>> {
    return requete<Page<Salle>>(`/livres${versQueryString(filtres)}`, { signal });
}

// GET /equipements : la liste des équipements disponibles (code + libellé)
export function listerEquipements(signal?: AbortSignal): Promise<Equipement[]> {
    return requete<Equipement[]>('/equipements', { signal });
}

// GET /livres/{id} : la fiche d'un livre (404 si inconnu)
export function obtenirSalle(id: number, signal?: AbortSignal): Promise<Salle> {
    return requete<Salle>(`/livres/${id}`, { signal });
}
