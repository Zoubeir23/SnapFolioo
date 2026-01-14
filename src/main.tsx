import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import './index.css';
import { AuthProvider } from './contexts/AuthContext';
import { heartbeatService } from './utils/heartbeat';
import { printSecurityReport } from './utils/security-check';

// Démarrer le heartbeat pour éviter la suspension Supabase
heartbeatService.start();

// Vérification de sécurité en développement
if (import.meta.env.DEV) {
  // Attendre que le DOM soit prêt
  setTimeout(() => {
    printSecurityReport();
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
