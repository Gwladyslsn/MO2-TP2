import { useMutation, useQueryClient } from '@tanstack/react-query';
import { reserver } from '../api/reservations';
import { ErreurApi } from '../api/http';
import { useAuth } from '../auth/useAuth';

// Mutation POST /emprunts : après succès, le stock a changé, donc on invalide les requêtes concernées
export function useReserver() {
    const queryClient = useQueryClient();
    const { jeton } = useAuth();

    return useMutation({
        // Sans jeton, l'API répond 401 : messageErreurEmprunt invite alors à se connecter
        mutationFn: (Salle: number) => reserver(Salle, jeton ?? ''),
        onSuccess: async () => {
            // La clé ['livres'] est un préfixe : elle couvre le catalogue ['livres', filtres] et la fiche ['livres', id]
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: ['salles'] }),
                queryClient.invalidateQueries({ queryKey: ['emprunts'] }),
            ]);
        },
    });
}

// Message à afficher quand un emprunt échoue : le 409 porte une règle de gestion lisible
export function messageErreurReservation(erreur: unknown): string {
    if (erreur instanceof ErreurApi) {
        if (erreur.status === 409) return erreur.detail; // plus d'exemplaire, ou 5 emprunts en cours
        if (erreur.status === 401) return 'Connectez-vous pour réserver une salle.';
    }
    return "La réservation a échouée, réessayez plus tard.";
}