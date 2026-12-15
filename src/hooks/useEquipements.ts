import { useQuery } from '@tanstack/react-query';
import { listerEquipements } from '../api/salles.ts';

// La liste des équipements, mise en cache sous la clé ['equipements'] : elle ne dépend d'aucun filtre
export function useEquipements() {
    return useQuery({
        queryKey: ['equipements'],
        queryFn: ({ signal }) => listerEquipements(signal),
    });
}
