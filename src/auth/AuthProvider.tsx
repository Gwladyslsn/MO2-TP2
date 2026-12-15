  import { useEffect, useReducer, type ReactNode } from 'react';
  import { useQueryClient } from '@tanstack/react-query';
  import { connecter as connecterApi, moi } from '../api/auth';
  import { ErreurApi } from '../api/http';
  import { AuthContext } from './AuthContext';
  import { etatInitial, reducerAuth } from './reducerAuth';
  import { effacerJeton, enregistrerJeton, lireJeton } from './jeton';

  type Props = {
    children: ReactNode;
  };

  // Fournit l'état d'authentification à toute l'application (useReducer + Context)
  export function AuthProvider({ children }: Props) {
    const [etat, dispatch] = useReducer(reducerAuth, undefined, etatInitial);
    const queryClient = useQueryClient();

    function deconnecter() {
      effacerJeton();
      dispatch({ type: 'deconnexion' });
      // Les données personnelles en cache ne doivent pas survivre à la déconnexion
      queryClient.removeQueries({ queryKey: ['emprunts'] });
    }

    // Déconnexion sur 401 (jeton expiré ou invalide) : toute requête ou mutation qui échoue passe par
    // le cache de TanStack Query, on l'écoute ici. Ainsi http.ts reste le client de l'Exo.7, sans React.
    useEffect(() => {
      function si401(erreur: unknown) {
        if (erreur instanceof ErreurApi && erreur.status === 401) {
          effacerJeton();
          dispatch({ type: 'deconnexion' });
          // Comme deconnecter : les emprunts du compte expiré ne restent pas en cache
          queryClient.removeQueries({ queryKey: ['emprunts'] });
        }
      }
      const arreterRequetes = queryClient.getQueryCache().subscribe((evenement) => {
        if (evenement.type === 'updated' && evenement.action.type === 'error') {
          si401(evenement.action.error);
        }
      });
      const arreterMutations = queryClient.getMutationCache().subscribe((evenement) => {
        if (evenement.type === 'updated' && evenement.action.type === 'error') {
          si401(evenement.action.error);
        }
      });
      // Nettoyage : on se désabonne quand le Provider disparaît
      return () => {
        arreterRequetes();
        arreterMutations();
      };
    }, [queryClient]);

    // Relecture au démarrage : le jeton retrouvé en sessionStorage est validé par l'API
    useEffect(() => {
      const jeton = lireJeton();
      if (!jeton) return;
      moi(jeton)
        .then((utilisateur) => dispatch({ type: 'connecte', utilisateur, jeton }))
        .catch(() => {
          effacerJeton();
          dispatch({ type: 'deconnexion' });
        });
    }, []);

    async function connecter(email: string, motDePasse: string): Promise<boolean> {
      dispatch({ type: 'connexion' });
      try {
        const { token, utilisateur } = await connecterApi({ email, motDePasse });
        enregistrerJeton(token);
        dispatch({ type: 'connecte', utilisateur, jeton: token });
        return true;
      } catch (erreur) {
        const message =
          erreur instanceof ErreurApi && erreur.status === 401
            ? 'Email ou mot de passe incorrect.'
            : 'La connexion a échoué, réessayez plus tard.';
        dispatch({ type: 'echec', message });
        return false;
      }
    }

    return <AuthContext value={{ ...etat, connecter, deconnecter }}> {children} </AuthContext>;
  }
