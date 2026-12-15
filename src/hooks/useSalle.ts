import { skipToken, useQuery } from '@tanstack/react-query';
import { obtenirSalle } from '../api/salles';

// La fiche d'un livre, sous la clé ['livres', id] : invalidée en même temps que le catalogue
export function useSalle(id: number) {
  return useQuery({
    queryKey: ['salles', id],
    // skipToken : un id non entier (/livres/abc) ne part pas à l'API, la fiche affiche « introuvable »
    queryFn: Number.isInteger(id) ? ({ signal }) => obtenirSalle(id, signal) : skipToken,
  });
}
