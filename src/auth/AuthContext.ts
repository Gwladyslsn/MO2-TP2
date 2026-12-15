import { createContext } from 'react';
import type { EtatAuth } from './reducerAuth.ts';

// Ce que les composants reçoivent : l'état d'authentification et les deux actions possibles
export type ContexteAuth = EtatAuth & {
    connecter: (email: string, motDePasse: string) => Promise<boolean>;
    deconnecter: () => void;
};

// Le contexte est dans son propre fichier : ESLint (react-refresh) veut des fichiers de composants purs
export const AuthContext = createContext<ContexteAuth | null>(null);