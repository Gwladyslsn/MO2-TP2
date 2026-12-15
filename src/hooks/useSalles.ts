import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { listerSalles } from '../api/salles.ts'
import type { FiltresSalles } from '../types/agora';

// Le catalogue, mis en cache par TanStack Query sous la clé ['livres', filtres] : une clé par combinaison de filtres
export function useSalles(filtres: FiltresSalles) {
    return useQuery({
        queryKey: ['salles', filtres],
        // taille 50 (le maximum de l'API) : les 24 livres tiennent sur une page, pas de pagination ici
        queryFn: ({ signal }) => listerSalles({ ...filtres, capacite: undefined }, signal),
        // Pendant qu'une nouvelle recherche charge, on garde la liste précédente à l'écran
        placeholderData: keepPreviousData,
    });
}