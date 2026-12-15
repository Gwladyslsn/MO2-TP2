import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import './index.css';
import { Accueil } from './pages/Accueil';
import { RootLayout } from './layouts/RootLayout';
// Un seul QueryClient pour toute l'application : c'est lui qui garde le cache des données serveur.
const queryClient = new QueryClient();

const racine = document.getElementById('root');
if (racine === null) {
  throw new Error("L'élément #root est introuvable dans index.html.");
}

createRoot(racine).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route element={<RootLayout />}>
            {/* Ajoutez vos routes ici : /salles/:id, /connexion, /demande/:salleId, /mes-demandes, /tableau-de-bord */}
            <Route path="/" element={<Accueil />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </StrictMode>,
);
