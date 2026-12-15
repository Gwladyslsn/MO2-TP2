import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from './useAuth';
import type { Role } from '../types/agora';

type Props = {
  roleRequis: Role;
};

export function RouteProtegee({ roleRequis }: Props) {
  const { statut, utilisateur } = useAuth();
  const location = useLocation();

  if (statut === 'connexion') {
    return <p>Vérification de la connexion...</p>;
  }

  if (statut !== 'connecte' || utilisateur === null) {
    return <Navigate to="/connexion" state={{ from: location }} replace />;
  }

  if (utilisateur.role !== roleRequis) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
