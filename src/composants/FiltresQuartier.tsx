import type { Quartier } from '../types/agora';
import './FiltresQuartier.css';

type Props = {
  quartiers: Quartier[];
  valeur: Quartier['nom'] | null;
  onChange: (quartier: Quartier['nom'] | null) => void;
};

// Boutons de quartier : null = tous les quartiers. Le bouton actif est enfoncé (aria-pressed)
export function FiltresQuartier({ quartiers, valeur, onChange }: Props) {
  return (
    <fieldset className="filtres-quartier">
      <legend className="champ__libelle">Quartier</legend>
      <div className="filtres-quartier__liste">
        <button
          type="button"
          className="filtres-quartier__bouton"
          aria-pressed={valeur === null}
          onClick={() => onChange(null)}
        >
          Tous
        </button>
        {quartiers.map((quartier) => (
          <button
            key={quartier.nom}
            type="button"
            className="filtres-quartier__bouton"
            aria-pressed={valeur === quartier.nom}
            onClick={() => onChange(quartier.nom)}
          ></button>
        ))}
      </div>
    </fieldset>
  );
}
