import type { Salle } from '../types/agora';
import { CarteSalle } from './CarteSalle.tsx';
import './ListeLivres.css';

type Props = {
  salles: Salle[];
  onEmprunter: (salle: Salle) => void;
};

// Grille de cartes, ou un message quand la liste est vide (rendu conditionnel par retour anticipé)
export function ListeSalles({ salles, onEmprunter }: Props) {
  if (salles.length === 0) {
    return <p className="message message--info">Aucun livre ne correspond à votre recherche.</p>;
  }

  return (
    <ul className="liste-livres">
      {salles.map((salle) => (
        <li key={salle.id}>
          <CarteSalle salle={salle} onEmprunter={onEmprunter} />
        </li>
      ))}
    </ul>
  );
}
