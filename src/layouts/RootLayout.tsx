import { NavLink, Outlet } from 'react-router';

export function RootLayout() {
  return (
    <>
      <nav aria-label="Navigation principale">
        <NavLink to="/" end>
          Accueil
        </NavLink>

        <NavLink to="/mes-demandes">Mes demandes</NavLink>

        <NavLink to="/tableau-de-bord">Tableau de bord</NavLink>
      </nav>

      <Outlet />
    </>
  );
}
