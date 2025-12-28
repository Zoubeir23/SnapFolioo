import { useEffect, lazy, Suspense } from 'react';
import { useAuth } from './contexts/AuthContext';
import { Auth } from './components/Auth';
import { SetupRequired } from './components/SetupRequired';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Loading } from './components/Loading';
import { ToastProvider, ToastContainer } from './contexts/ToastContext';
import { useHistoryBlocker, replaceUrlWithoutHistory } from './hooks/useHistoryBlocker';
import { isSupabaseConfigured } from './lib/supabase';

// Lazy loading des composants lourds pour réduire le bundle initial
const Dashboard = lazy(() => import('./components/Dashboard').then(module => ({ default: module.Dashboard })));

// Import des utilitaires de debug (disponibles dans la console)
import './utils/checkAuthUsers';

function App() {
  // Vérifier si les variables d'environnement sont configurées
  if (!isSupabaseConfigured) {
    return (
      <ErrorBoundary>
        <SetupRequired />
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <ToastProvider>
        <AuthenticatedApp />
        <ToastContainer />
      </ToastProvider>
    </ErrorBoundary>
  );
}

// Composant séparé pour respecter les règles des Hooks
function AuthenticatedApp() {
  const { user, loading } = useAuth();

  // Nettoyer les paramètres OAuth de l'URL après authentification
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const hashParams = new URLSearchParams(window.location.hash.substring(1));
    
    // Si on a des paramètres OAuth dans l'URL, les nettoyer
    if (urlParams.has('code') || urlParams.has('error') || hashParams.has('access_token')) {
      replaceUrlWithoutHistory(window.location.pathname);
    }
  }, [user]);

  // Bloquer le retour en arrière après authentification OAuth
  useHistoryBlocker(!!user && window.location.search.includes('code'));

  if (loading) {
    return <Loading fullScreen text="Chargement de SnapFolio..." />;
  }

  if (!user) {
    return <Auth />;
  }

  return (
    <Suspense fallback={<Loading fullScreen text="Chargement du tableau de bord..." />}>
      <Dashboard />
    </Suspense>
  );
}

export default App;
