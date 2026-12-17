import { memo } from 'react';
import { Link } from 'react-router';
import type { Salle } from '../types/agora';
import './CarteSalle.css';

type Props = {
  salle: Salle;
};

// Texte de disponibilité : « 2 exemplaires disponibles », « 1 exemplaire disponible » ou « Indisponible »
function texteDisponibilite(disponibles: number): string {
  if (disponibles === 0) return 'Indisponible';
  return `${disponibles} exemplaire${disponibles > 1 ? 's' : ''} disponible${disponibles > 1 ? 's' : ''}`;
}

// Une carte du catalogue : couverture colorée, titre, auteur, année, genre, disponibilité et bouton
export function CarteSalle({ salle }: Props) {
  const indisponible = salle.disponibles === 0;

  return (
    <article className="carte-salle">
      <div className="carte-salle__couverture">
        <span className="carte-salle__couverture-titre">{salle.nom}</span>
      </div>
      <div className="carte-salle__corps">
        <h3 className="carte-salle__titre">
          <Link to={`/salles/${salle.id}`}>{salle.nom}</Link>
        </h3>
        <p className="carte-salle__auteur">{salle.capacite}</p>
        <p className="carte-salle__meta">
          {salle.quartier} · <span className="carte-salle__genre">{salle.surface}</span>
        </p>
        <p
          className={`carte-salle__dispo ${indisponible ? 'carte-salle__dispo--non' : 'carte-salle__dispo--oui'}`}
        >
          {texteDisponibilite(salle.disponibles)}
        </p>
        <button type="button" className="bouton bouton--primaire" disabled={indisponible}>
          Emprunter
        </button>
      </div>
    </article>
  );
}

export const CarteLivreMemo = memo(CarteSalle);
