// Le seul module qui touche à sessionStorage : le jeton survit à un rechargement, pas à la fermeture de l'onglet
const CLE = 'mediatheque.jeton';

export function lireJeton(): string | null {
    return sessionStorage.getItem(CLE);
}

export function enregistrerJeton(jeton: string): void {
    sessionStorage.setItem(CLE, jeton);
}

export function effacerJeton(): void {
    sessionStorage.removeItem(CLE);
}