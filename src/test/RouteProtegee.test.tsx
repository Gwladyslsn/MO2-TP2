import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';

import { RouteProtegee } from '../auth/RouteProtegee';
import { AuthContext, type ContexteAuth } from '../auth/AuthContext';

const authAnonyme: ContexteAuth = {
  statut: 'anonyme',
  utilisateur: null,
  jeton: null,
  erreur: null,
  connecter: vi.fn(),
  deconnecter: vi.fn(),
};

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

describe('RouteProtegee', () => {
  it('redirige un utilisateur anonyme vers la connexion', () => {
    rendre();

    expect(screen.getByRole('heading', { name: 'Connexion' })).toBeInTheDocument();
  });
});
