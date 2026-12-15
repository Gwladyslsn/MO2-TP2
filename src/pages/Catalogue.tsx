import { useState } from 'react';
//import { useNavigate } from 'react-router';
import { Section } from '../composants/Section';
import { Recherche } from '../composants/Recherche';
import { ListeSalles } from '../composants/ListeSalles';
//import { Panier } from '../composants/Panier';
import { useSalles } from '../hooks/useSalles';
import type { Quartier } from '../types/agora';
import { FiltresQuartier } from '../composants/FiltresQuartier';
//import { messageErreurReservation, useReserver } from '../hooks/useReserver';
//import { useAuth } from '../auth/useAuth';

// Page catalogue : les filtres restent un état local, le panier vient du contexte
export function Catalogue() {
  const [q, setQ] = useState('');
  const [quartier, setQuartier] = useState<Quartier | null>(null);
  //const [messageReservation, setMessageReservation] = useState<string | null>(null);
  //const panier = usePanier();
  //const { utilisateur } = useAuth();
  //const reservations = useReserver();
  //const navigate = useNavigate();

  // Sans filtre de quartier : l'API attend « pas de filtre », pas la valeur null
  const { data, isPending, isError, error } = useSalles({ q, quartier: quartier ?? undefined });

  // État dérivé, calculé au rendu : pas de useState pour ce qui se déduit d'un autre état
  const salles = (data?.contenu ?? []).filter(
    (salle) => quartier === null || String(salle.quartier) === String(quartier),
  );
  const nombreResultats = salles.length;

  return (
    <>
      <h1>Catalogue</h1>
      <Section titre="Rechercher et filtrer">
        <Recherche valeur={q} onChange={setQ} />
        <FiltresQuartier valeur={quartier} onChange={setQuartier} />
      </Section>

      {isPending && (
        <p className="message message--info" role="status">
          Chargement du catalogue…
        </p>
      )}
      {isError && (
        <p className="message message--erreur" role="alert">
          Le catalogue n'a pas pu être chargé : {error.message}
        </p>
      )}
      {data && (
        <>
          <p className="page__compteur">
            {nombreResultats} {nombreResultats > 1 ? 'livres' : 'livre'}
          </p>
          <ListeSalles salles={salles} onEmprunter={panier.ajouter} />
        </>
      )}
    </>
  );
}
