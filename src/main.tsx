import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import './index.css';
import { Accueil } from './pages/Accueil';
import { RootLayout } from './layouts/RootLayout';
import { FicheSalle } from './pages/FicheSalle';
import { AuthProvider } from './auth/AuthProvider';
import { RouteProtegee } from './auth/RouteProtegee';
import { Connexion } from './pages/Connexion';
import { Catalogue } from './pages/Catalogue';
// Un seul QueryClient pour toute l'application : c'est lui qui garde le cache des données serveur.
const queryClient = new QueryClient();

const racine = document.getElementById('root');
if (racine === null) {
  throw new Error("L'élément #root est introuvable dans index.html.");
}

createRoot(racine).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<RootLayout />}>
              {/* Routes publiques */}
              <Route path="/" element={<Accueil />} />
              <Route path="/salles/:id" element={<FicheSalle />} />
              <Route path="/connexion" element={<Connexion />} />
              <Route path="/catalogue" element={<Catalogue />} />

              {/* Routes réservées aux associations */}
              <Route element={<RouteProtegee roleRequis="ASSOCIATION" />}>
                <Route path="/demande/:salleId" element={<h1>Demande de réservation</h1>} />
                <Route path="/mes-demandes" element={<h1>Mes demandes</h1>} />
              </Route>

              {/* Routes réservées aux agents */}
              <Route element={<RouteProtegee roleRequis="AGENT" />}>
                <Route path="/tableau-de-bord" element={<h1>Tableau de bord</h1>} />
              </Route>

              {/* Page introuvable */}
              <Route path="*" element={<h1>Page introuvable</h1>} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </StrictMode>,
);
