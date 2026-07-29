import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import './index.css';
import { AuthProvider } from './contexts/AuthContext';
import { heartbeatService } from './utils/heartbeat';
import { initSentry } from './lib/sentry';

// Initialise Sentry si VITE_SENTRY_DSN est configurée (no-op sinon)
initSentry();

// Démarrer le heartbeat pour éviter la suspension Supabase
heartbeatService.start();

// Vérification de sécurité en développement (dynamic import pour etre
// tree-shake du bundle de production)
if (import.meta.env.DEV) {
  // Attendre que le DOM soit prêt
  setTimeout(() => {
    import('./utils/security-check').then(({ printSecurityReport }) => printSecurityReport());
  }, 1000);
}

// Le mode clair/sombre est géré par DarkModeProvider dans App.tsx

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <AuthProvider>
          <App />
        </AuthProvider>
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
);
