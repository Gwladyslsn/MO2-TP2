import { useId, useState, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { Champ } from '../composants/Champ';
import { useAuth } from '../auth/useAuth';
import './Connexion.css';

export function Connexion() {
  const idBase = useId();
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const { statut, erreur, connecter } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const state: unknown = location.state;
  const destination =
    typeof state === 'object' && state !== null && 'from' in state && typeof state.from === 'string'
      ? state.from
      : '/';

  async function soumettre(evenement: FormEvent<HTMLFormElement>) {
    evenement.preventDefault();
    const connecte = await connecter(email, motDePasse);
    if (connecte) void navigate(destination, { replace: true });
  }

  return (
    <div className="connexion">
      <h1>Connexion</h1>
      <form className="connexion__formulaire" onSubmit={soumettre}>
        {statut === 'erreur' && erreur && (
          <p className="message message--erreur" role="alert">
            {erreur}
          </p>
        )}
        <Champ
          id={`${idBase}-email`}
          libelle="Adresse e-mail"
          type="email"
          valeur={email}
          autoComplete="email"
          onChange={setEmail}
          onBlur={() => {}}
        />
        <Champ
          id={`${idBase}-mot-de-passe`}
          libelle="Mot de passe"
          type="password"
          valeur={motDePasse}
          autoComplete="current-password"
          onChange={setMotDePasse}
          onBlur={() => {}}
        />
        <button type="submit" className="bouton bouton--primaire" disabled={statut === 'connexion'}>
          {statut === 'connexion' ? 'Connexion…' : 'Se connecter'}
        </button>
      </form>
    </div>
  );
}
