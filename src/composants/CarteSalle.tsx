import { memo } from 'react';
import { Link } from 'react-router';
import type { Salle } from '../types/agora';
import './CarteSalle.css';

type Props = {
  salle: Salle;
  onEmprunter: (salle: Salle) => void;
};

// Texte de disponibilité : « 2 exemplaires disponibles », « 1 exemplaire disponible » ou « Indisponible »
function texteDisponibilite(disponibles: number): string {
  if (disponibles === 0) return 'Indisponible';
  return `${disponibles} exemplaire${disponibles > 1 ? 's' : ''} disponible${disponibles > 1 ? 's' : ''}`;
}

// Une carte du catalogue : couverture colorée, titre, auteur, année, genre, disponibilité et bouton
export function CarteSalle({ salle, onEmprunter }: Props) {
  const indisponible = salle.disponibles === 0;

  return (
    <article className="carte-livre">
      <div className="carte-livre__couverture">
        <span className="carte-livre__couverture-titre">{salle.nom}</span>
      </div>
      <div className="carte-livre__corps">
        <h3 className="carte-livre__titre">
          <Link to={`/livres/${salle.id}`}>{salle.nom}</Link>
        </h3>
        <p className="carte-livre__auteur">{salle.capacite}</p>
        <p className="carte-livre__meta">
          {salle.quartier} · <span className="carte-livre__genre">{salle.surface}</span>
        </p>
        <p
          className={`carte-livre__dispo ${indisponible ? 'carte-livre__dispo--non' : 'carte-livre__dispo--oui'}`}
        >
          {texteDisponibilite(salle.tarifHoraire)}
        </p>
        <button
          type="button"
          className="bouton bouton--primaire"
          disabled={indisponible}
          onClick={() => onEmprunter(salle)}
        >
          Emprunter
        </button>
      </div>
    </article>
  );
}

export const CarteLivreMemo = memo(CarteSalle);
