import { Link, useLocation, useNavigate, useParams } from 'react-router';
import { useAuth } from '../auth/useAuth';
import { useSalle } from '../hooks/useSalle';
import { messageErreurReservation, useReserver } from '../hooks/useReserver';
import { ErreurApi } from '../api/http';
import './FicheLivre.css';
import { useParams } from 'react-router';

export function FicheSalle() {
  const { id } = useParams();

  return <h1>Fiche de la salle {id}</h1>;
}
// Fiche d'une salle : l'id vient de l'URL (/salles/:id), les données du cache Query
export function FicheSalle() {
  const { id } = useParams();
  const salleId = Number(id);
  const reservation = useReserver();
  const { data: salle, isPending, isError, error } = useSalle(salleId);
  const navigate = useNavigate();
  const location = useLocation();
  const { utilisateur } = useAuth();

  function surReserver() {
    // Après l'emprunt, on emmène l'utilisateur voir sa liste : navigation programmatique
    reservation.mutate(salleId, { onSuccess: () => void navigate('/mes-reservations') });
  }

  // Garde : /salles/abc donne NaN, inutile d'appeler l'API (elle répondrait 400)
  if (!Number.isInteger(salleId)) return <SalleIntrouvable id={id} />;

  if (isPending) {
    return (
      <p className="message message--info" role="status">
        Chargement de la salle…
      </p>
    );
  }

  if (isError) {
    if (error instanceof ErreurApi && error.status === 404) return <SalleIntrouvable id={id} />;
    return (
      <>
        <h1>Erreur</h1>
        <p className="message message--erreur" role="alert">
          {messageErreurReservation(reservation.error)};
        </p>
        <Link to="/">Retour au catalogue</Link>
      </>
    );
  }

  const indisponible = salle.disponibles === 0;

  return (
    <article className="fiche-salle">
      <div className="fiche-salle__couverture">
        <span className="fiche-salle__couverture-titre">{salle.nom}</span>
      </div>
      <div className="fiche-salle__corps">
        <p className="fiche-salle__retour">
          <Link to="/">← Catalogue</Link>
        </p>
        <h1>{salle.nom}</h1>
        <div className="fiche-salle__actions">
          {utilisateur ? (
            <button
              type="button"
              className="bouton bouton--primaire"
              disabled={indisponible || reservation.isPending}
              onClick={surReserver}
            >
              {reservation.isPending
                ? 'Emprunt en cours…'
                : indisponible
                  ? 'Indisponible'
                  : 'Emprunter'}
            </button>
          ) : (
            <Link
              className="bouton bouton--primaire"
              to="/connexion"
              state={{ from: location.pathname }}
            >
              Se connecter pour emprunter
            </Link>
          )}
          <button
            type="button"
            className="bouton bouton--secondaire"
            disabled={indisponible}
            //onClick={() => panier.ajouter(salle)}
          >
            Ajouter au panier
          </button>
        </div>
      </div>
    </article>
  );
}

// Message commun au 404 de l'API et à un id non numérique dans l'URL
function SalleIntrouvable({ id }: { id: string | undefined }) {
  return (
    <>
      <h1>Salle introuvable</h1>
      <p className="message message--erreur" role="alert">
        Aucune salle ne porte le numéro {id}.
      </p>
      <Link to="/">Retour au catalogue</Link>
    </>
  );
}
