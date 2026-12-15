import { useEffect, useRef, type ChangeEvent, type FormEvent } from 'react';
import './Recherche.css';

type Props = {
  valeur: string;
  onChange: (valeur: string) => void;
  capacite: number | null;
  onChangeCapacite: (capacite: number | null) => void;
};

// Champs de recherche contrôlés : les valeurs vivent dans le parent, le composant remonte chaque frappe
export function Recherche({ valeur, onChange, capacite, onChangeCapacite }: Props) {
  const champ = useRef<HTMLInputElement>(null);

  // Au montage, le focus va dans le champ de recherche : une interaction avec le DOM, donc un effet
  useEffect(() => {
    champ.current?.focus();
  }, []);

  function surSaisie(evenement: ChangeEvent<HTMLInputElement>) {
    onChange(evenement.target.value);
  }

  // Champ vide = pas de filtre (null), sinon le nombre saisi
  function surSaisieCapacite(evenement: ChangeEvent<HTMLInputElement>) {
    const texte = evenement.target.value;
    onChangeCapacite(texte === '' ? null : Number(texte));
  }

  // La recherche est déjà faite à chaque frappe : la soumission ne doit pas recharger la page
  function surSoumission(evenement: FormEvent<HTMLFormElement>) {
    evenement.preventDefault();
  }

  return (
    <form className="recherche" role="search" onSubmit={surSoumission}>
      <label className="champ__libelle" htmlFor="recherche">
        Recherche
      </label>
      <div className="recherche__ligne">
        <input
          ref={champ}
          className="champ__saisie recherche__saisie"
          id="recherche"
          type="search"
          placeholder="Rechercher une salle ou un quartier"
          value={valeur}
          onChange={surSaisie}
        />
        <button type="submit" className="bouton bouton--secondaire">
          Rechercher
        </button>
      </div>
      <label className="champ__libelle" htmlFor="recherche_capacite">
        Capacité
      </label>
      <div className="recherche__ligne">
        <input
          className="champ__saisie recherche__saisie"
          id="recherche_capacite"
          type="number"
          min={0}
          placeholder="Ex : 50"
          value={capacite ?? ''}
          onChange={surSaisieCapacite}
        />
      </div>
    </form>
  );
}
