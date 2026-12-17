import type { Equipement, Salle } from '../types/agora';
import { CarteSalle } from './CarteSalle.tsx';
import './ListeSalles.css';

type Props = {
  salles: Salle[];
  equipements: Equipement[];
};

// Grille de cartes, ou un message quand la liste est vide (rendu conditionnel par retour anticipé)
export function ListeSalles({ salles, equipements }: Props) {
  if (salles.length === 0) {
    return <p className="message message--info">Aucune salle ne correspond à votre recherche.</p>;
  }

  return (
    <ul className="liste-salles">
      {salles.map((salle) => (
        <li key={salle.id}>
          <CarteSalle salle={salle} equipements={equipements} />
        </li>
      ))}
    </ul>
  );
}
