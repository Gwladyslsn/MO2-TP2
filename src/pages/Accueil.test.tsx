import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Accueil } from './Accueil';
import { MemoryRouter } from 'react-router';

// Test d'exemple : vérifie que l'outillage de test fonctionne. À remplacer par vos tests.
describe('Accueil', () => {
  it('affiche le titre de la page', () => {
    render(
      <MemoryRouter>
        <Accueil />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { level: 1, name: 'Agora' })).toBeInTheDocument();
  });
});
