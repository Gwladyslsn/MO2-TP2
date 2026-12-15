# Agora – TP2 : l'application de réservation des salles

Code de départ du TP2 du module M02. Un projet Vite, React et TypeScript **configuré, sans aucune fonctionnalité** : l'outillage est en place, l'application est à écrire.

## Contenu

| Fichier ou dossier                | Rôle                                                                                                                                                  |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/main.tsx`                    | Monte l'application : `QueryClientProvider` (TanStack Query), `BrowserRouter` (React Router) et une seule route `/` vers la page provisoire `Accueil` |
| `src/pages/Accueil.tsx`           | Page provisoire « Agora », à remplacer par le catalogue. Son test `Accueil.test.tsx` montre comment écrire un test de composant                       |
| `src/api/http.ts`                 | Le client HTTP : `requete<T>(chemin, options)` et `ErreurApi`. Toutes vos fonctions d'API passent par lui                                             |
| `src/types/agora.ts`              | Les types métier, à compléter depuis le Swagger                                                                                                       |
| `src/index.css`                   | Les variables de la charte Agora et les styles de base. Un fichier CSS par composant pour le reste                                                    |
| `src/test/setup.ts`               | Chargé avant chaque test : les assertions DOM de jest-dom                                                                                             |
| `eslint.config.js`, `.prettierrc` | ESLint (TypeScript, hooks React, jsx-a11y) et Prettier, déjà configurés                                                                               |
| `vite.config.ts`                  | Vite et Vitest (environnement jsdom)                                                                                                                  |
| `.env.example`                    | À copier en `.env` : adresse de l'API                                                                                                                 |
| `.github/workflows/ci.yml`        | Intégration continue : il suffit de pousser le projet sur GitHub                                                                                      |
| `.vscode/`                        | Extensions recommandées (ESLint, Prettier, Error Lens) et formatage à l'enregistrement                                                                |

## 1. Installer

Prérequis : Node.js 22, 24 ou 26, Docker Desktop.

```bash
cd basecode-agora-tp2
npm install
cp .env.example .env
```

Versionnez votre travail dès le départ :

```bash
git init
git add .
git commit -m "Code de départ du TP2"
```

## 2. Lancer le backend Agora

Dans un autre terminal :

```bash
docker run --rm -p 8080:8080 lennylouis/agora-api:2026.1
```

Vérifiez dans le navigateur :

- `http://localhost:8080/docs` : le Swagger, choisissez l'API Agora dans la barre du haut,
- `http://localhost:8080/openapi/agora.json` : le contrat OpenAPI complet, pour écrire vos types,
- `http://localhost:8080/api/agora/salles` : la première page des salles, en JSON.

Les données sont en mémoire et repartent de zéro à chaque démarrage : vous pouvez créer, valider, refuser et annuler sans crainte. Pour fixer la « date du jour » du jeu de données : `docker run --rm -p 8080:8080 -e AGORA_DATE=2026-12-14 lennylouis/agora-api:2026.1`.

### Comptes de test

| Rôle                        | Email                          | Mot de passe  |
| --------------------------- | ------------------------------ | ------------- |
| ASSOCIATION (Montvert)      | `lesamisduport@exemple.fr`     | `association` |
| ASSOCIATION (Montvert)      | `theatredelarive@exemple.fr`   | `association` |
| ASSOCIATION (hors Montvert) | `chorale.saintloup@exemple.fr` | `association` |
| AGENT                       | `camille.durand@montvert.fr`   | `agent`       |

## 3. Lancer le projet

```bash
npm run dev
```

Ouvrez `http://localhost:5173` : la page affiche « Agora ». Gardez le port 5173 : l'API n'accepte les appels du navigateur (CORS) que depuis `http://localhost:5173` et `http://localhost:4173` (`npm run preview`).

## 4. Les scripts

| Commande                                  | Ce qu'elle fait                                                          |
| ----------------------------------------- | ------------------------------------------------------------------------ |
| `npm run dev`                             | Serveur de développement avec rechargement à chaud                       |
| `npm run lint`                            | ESLint sur tout le projet : zéro erreur attendu au rendu                 |
| `npm run typecheck`                       | Vérification TypeScript (`tsc -b`) sans produire de fichiers             |
| `npm run format` / `npm run format:check` | Prettier : formate, ou vérifie le formatage                              |
| `npm test` / `npm run test:watch`         | Vitest : lance les tests une fois, ou en continu                         |
| `npm run verifier`                        | Lint, typage, format et tests à la suite : à lancer avant chaque commit  |
| `npm run build` / `npm run preview`       | Build de production dans `dist/`, puis prévisualisation sur le port 4173 |

## 5. Structure conseillée des dossiers

```text
src/
  api/          http.ts (fourni), salles.ts, reservations.ts, auth.ts : une fonction par route
  types/        agora.ts : les types métier
  components/   un dossier ou un fichier par composant, avec son CSS à côté (CarteSalle.tsx, CarteSalle.css)
  pages/        une page par route (Catalogue.tsx, FicheSalle.tsx, Connexion.tsx, Demande.tsx, MesDemandes.tsx, TableauDeBord.tsx)
  hooks/        useSalles.ts, useSalle.ts, useReservations.ts… : les hooks de données (TanStack Query)
  auth/         AuthContext.tsx, RouteProtegee.tsx : l'authentification et les rôles
  schemas/      demande.ts : le schéma Zod du formulaire de demande
  test/         setup.ts (fourni)
```

Cette structure est un conseil, pas une consigne : une autre organisation cohérente et expliquée dans votre dossier de choix techniques convient aussi.

## 6. Simuler le réseau

L'API sait simuler un réseau lent, une panne ou une liste vide. Ajoutez à une requête l'en-tête `X-Simulation` ou le paramètre `simulation` avec la valeur `lent` (réponse après 2 s), `erreur` (réponse 500) ou `vide` (liste vide sur `/salles`, `/reservations` et `/disponibilites`). Exemple : `http://localhost:8080/api/agora/salles?simulation=lent`. Retirez la simulation avant de rendre.

## 7. Rendre

Archive `NOM-Prenom-TP2-M02.zip` déposée sur Campus Connect, **sans le dossier `node_modules`**, avec le dossier `.git`, le README complété, le dossier de choix techniques en PDF et les douze captures d'écran (voir l'énoncé).
