import { useParams } from 'react-router';

export function FicheSalle() {
  const { id } = useParams();

  return <h1>Fiche de la salle {id}</h1>;
}
