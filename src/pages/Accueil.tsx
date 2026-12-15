import { useSearchParams } from 'react-router';
import { useNavigate } from 'react-router';

// Page provisoire : à remplacer par le catalogue des salles.
export function Accueil() {
  const [searchParams, setSearchParams] = useSearchParams();

  const capacite = searchParams.get('capacite');

  const navigate = useNavigate();

  return (
    <main>
      <h1>Agora</h1>
      <p>Capacité recherchée : {capacite ?? 'Non renseignée'}</p>

      <button type="button" onClick={() => setSearchParams({ capacite: '50' })}>
        Capacité 50
      </button>
      
      <button type="button" onClick={() => navigate('/salles/75')}>
        Voir la salle 75
      </button>
    </main>
  );
}
