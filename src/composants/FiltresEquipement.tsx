import type { Equipement } from '../types/agora';
import './FiltresEquipement.css';

type Props = {
  equipements: Equipement[];
  valeur: string | null;
  onChange: (code: string | null) => void;
};

// Boutons de genre : null = tous les genres. Le bouton actif est enfoncé (aria-pressed)
export function FiltresEquipement({ equipements, valeur, onChange }: Props) {
  return (
    <fieldset className="filtres-equipement">
      <legend className="champ__libelle">Equipements</legend>
      <div className="filtres-equipement__liste">
        <button
          type="button"
          className="filtres-equipement__bouton"
          aria-pressed={valeur === null}
          onClick={() => onChange(null)}
        >
          Tous
        </button>
        {equipements.map((equipement) => (
          <button
            key={equipement.code}
            type="button"
            className="filtres-equipement__bouton"
            aria-pressed={valeur === equipement.code}
            onClick={() => onChange(equipement.code)}
          >
            {equipement.libelle}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
