import { afterEach, describe, expect, it, vi } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';

import { RouteProtegee } from '../auth/RouteProtegee';
import { AuthContext, type ContexteAuth } from '../auth/AuthContext';

// Simule un utilisateur non authentifié
const authAnonyme: ContexteAuth = {
  statut: 'anonyme',
  utilisateur: null,
  jeton: null,
  erreur: null,
  connecter: vi.fn(),
  deconnecter: vi.fn(),
};

// Simule un utilisateur connecté en Association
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

// Simule un utilisateur connecté avec le rôle AGENT
const authAgent: ContexteAuth = {
  ...authAnonyme,
  statut: 'connecte',
  utilisateur: {
    id: 2,
    nom: 'Agent Test',
    email: 'agent@test.fr',
    role: 'AGENT',
    commune: 'Montvert',
  },
  jeton: 'jeton-test-agent',
};

// Simule la vérification d'une session existante
const authEnCours: ContexteAuth = {
  ...authAnonyme,
  statut: 'connexion',
};

// Prépare le contexte d'authentification et la route à tester
function rendre(auth: ContexteAuth = authAnonyme, chemin: string = '/mes-demandes') {
  render(
    <AuthContext value={auth}>
      <MemoryRouter initialEntries={[chemin]}>
        <Routes>
          <Route path="/" element={<h1>Accueil</h1>} />
          <Route path="/connexion" element={<h1>Connexion</h1>} />

          <Route element={<RouteProtegee roleRequis="ASSOCIATION" />}>
            <Route path="/mes-demandes" element={<h1>Mes demandes</h1>} />
          </Route>

          <Route element={<RouteProtegee roleRequis="AGENT" />}>
            <Route path="/tableau-de-bord" element={<h1>Tableau de bord</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>
    </AuthContext>,
  );
}
afterEach(() => {
  cleanup();
});
describe('RouteProtegee', () => {
  it('redirige un utilisateur anonyme vers la connexion', () => {
    rendre();

    expect(screen.getByRole('heading', { name: 'Connexion' })).toBeInTheDocument();
  });

  it('autorise une association à consulter ses demandes', () => {
    rendre(authAssociation);

    expect(screen.getByRole('heading', { name: 'Mes demandes' })).toBeInTheDocument();
  });

  it('refuse le tableau de bord à une association', () => {
    rendre(authAssociation, '/tableau-de-bord');

    expect(screen.getByRole('heading', { name: 'Accueil' })).toBeInTheDocument();
  });
  it('autorise un agent à consulter le tableau de bord', () => {
    rendre(authAgent, '/tableau-de-bord');

    expect(screen.getByRole('heading', { name: 'Tableau de bord' })).toBeInTheDocument();
  });
  it('attend la vérification de la connexion avant de rediriger', () => {
    rendre(authEnCours);

    expect(screen.getByText('Vérification de la connexion...')).toBeInTheDocument();

    expect(screen.queryByRole('heading', { name: 'Connexion' })).not.toBeInTheDocument();
  });
  it("refuse à un agent l'accès aux demandes d'une association", () => {
    rendre(authAgent, '/mes-demandes');

    expect(screen.getByRole('heading', { name: 'Accueil' })).toBeInTheDocument();
  });
});
