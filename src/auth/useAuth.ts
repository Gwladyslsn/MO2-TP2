import { useContext } from 'react';
import { AuthContext, type ContexteAuth } from './AuthContext.ts';

// Accès au contexte d'authentification, avec une erreur claire si le Provider manque
export function useAuth(): ContexteAuth {
    const contexte = useContext(AuthContext);
    if (!contexte) throw new Error('useAuth doit être utilisé dans un <AuthProvider>');
    return contexte;
}