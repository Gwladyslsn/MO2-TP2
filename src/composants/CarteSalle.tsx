import { memo } from 'react';
import { Link } from 'react-router';
import type { Salle } from '../types/agora';
import type { Equipement } from '../types/agora';
import './CarteSalle.css';

type Props = {
  salle: Salle;
  equipements: Equipement[];
};

// Une carte du catalogue : couverture colorée, titre, auteur, année, genre, disponibilité et bouton
export function CarteSalle({ salle, equipements }: Props) {
  const indisponible = salle.disponibles === 0;
  const equipementsAffiches = salle.equipements.slice(0, 3).map((code) => ({
    code,
    libelle: equipements.find((equipement) => equipement.code === code)?.libelle ?? code,
  }));

  return (
    <article className="carte-salle">
      <div className="carte-salle__couverture">
        <span className="carte-salle__couverture-titre"></span>
      </div>
      <div className="carte-salle__corps">
        <h3 className="carte-salle__titre">
          <Link to={`/salles/${salle.id}`}>{salle.nom}</Link>
        </h3>
        <p className="carte-salle__auteur">{salle.quartier}</p>
        <p className="carte-salle__meta">{salle.capacite}</p>
        <ul className="carte-salle__equipements">
          {equipementsAffiches.map(({ code, libelle }) => (
            <li key={code}>{libelle}</li>
          ))}
        </ul>
        <p>Gratuit pour les associations de Monvert</p>
        <p>{salle.tarifHoraire} €/h hors Monvert</p>
        <button type="button" className="bouton bouton--primaire" disabled={indisponible}>
          Voir la salle
        </button>
      </div>
    </article>
  );
}

export const CarteLivreMemo = memo(CarteSalle);
