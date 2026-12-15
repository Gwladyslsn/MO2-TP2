import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';

import { RouteProtegee } from '../auth/RouteProtegee';
import { AuthContext, type ContexteAuth } from '../auth/AuthContext';

// Connecté en mode anonyme
const authAnonyme: ContexteAuth = {
  statut: 'anonyme',
  utilisateur: null,
  jeton: null,
  erreur: null,
  connecter: vi.fn(),
  deconnecter: vi.fn(),
};

// Connecté en mode Association
const authAssociation: ContexteAuth = {
  ...authAnonyme,
  statut: 'connecte',
  utilisateur: {
    id: 1,
    nom: 'Association Test',
    email: 'association@test.fr',
    role: 'ASSOCIATION',
    commune: 'Montvert',
  },
  jeton: 'jeton-test',
};

// Connecté en mode Agent

// Fonction permettant de se connecté avec différents roles
function rendre(auth: ContexteAuth = authAnonyme) {
  render(
    <AuthContext value={auth}>
      <MemoryRouter initialEntries={['/mes-demandes']}>
        <Routes>
          <Route path="/connexion" element={<h1>Connexion</h1>} />

          <Route element={<RouteProtegee roleRequis="ASSOCIATION" />}>
            <Route path="/mes-demandes" element={<h1>Mes demandes</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>
    </AuthContext>,
  );
}

// Déclaration de l'attente du test en anonyme
describe('RouteProtegee', () => {
  it('redirige un utilisateur anonyme vers la connexion', () => {
    rendre();

    expect(screen.getByRole('heading', { name: 'Connexion' })).toBeInTheDocument();
  });

  // Déclaration de l'attente du test en association
  it('autorise une association à consulter ses demandes', () => {
    rendre(authAssociation);

    expect(screen.getByRole('heading', { name: 'Mes demandes' })).toBeInTheDocument();
  });
});
