import { useEffect, lazy, Suspense } from 'react';
import { useAuth } from './contexts/AuthContext';
import { Auth } from './components/auth/Auth';
import { SetupRequired } from './components/features/SetupRequired';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { Loading } from './components/common/Loading';
import { ToastProvider, ToastContainer } from './contexts/ToastContext';
import { DarkModeProvider } from './hooks/useDarkMode';
import { LanguageProvider } from './contexts/LanguageContext';
import { useHistoryBlocker, replaceUrlWithoutHistory } from './hooks/useHistoryBlocker';
import { isSupabaseConfigured } from './lib/supabase';

// Lazy loading des composants lourds pour réduire le bundle initial
const Dashboard = lazy(() => import('./components/dashboard/Dashboard').then(module => ({ default: module.Dashboard })));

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
      <DarkModeProvider>
        <LanguageProvider>
          <ToastProvider>
            <AuthenticatedApp />
            <ToastContainer />
          </ToastProvider>
        </LanguageProvider>
      </DarkModeProvider>
    </ErrorBoundary>
  );
}

// Composant séparé pour respecter les règles des Hooks
function AuthenticatedApp() {
  const { user, loading, session } = useAuth();

  // Vérifier si on est redirigé vers la production alors qu'on devrait être en local
  // Cette vérification doit se faire IMMÉDIATEMENT au chargement de la page
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const hashParams = new URLSearchParams(window.location.hash.substring(1));
    const hasOAuthCode = urlParams.has('code') || hashParams.has('code');
    const hasOAuthToken = hashParams.has('access_token');
    const isOnProduction = window.location.hostname === 'snapfolioo.com' ||
                          window.location.hostname === 'www.snapfolioo.com';
    const shouldBeLocal = localStorage.getItem('oauth_redirect_local') === 'true';
    const savedRedirectUrl = localStorage.getItem('oauth_redirect_url');

    // Si on est sur la production avec un code/token OAuth et qu'on devrait être en local, rediriger IMMÉDIATEMENT
    if (isOnProduction && (hasOAuthCode || hasOAuthToken) && shouldBeLocal && savedRedirectUrl) {
      const redirectUrl = `${savedRedirectUrl}${window.location.search}${window.location.hash}`;
      console.log('🔴 Redirection OAuth: Production -> Localhost', {
        from: window.location.href,
        to: redirectUrl,
        hasCode: hasOAuthCode,
        hasToken: hasOAuthToken
      });
      localStorage.removeItem('oauth_redirect_local');
      localStorage.removeItem('oauth_redirect_url');
      // Rediriger immédiatement
      window.location.replace(redirectUrl);
      return;
    }

    // Nettoyer le localStorage si on est bien sur la bonne URL
    if (!isOnProduction && !shouldBeLocal) {
      localStorage.removeItem('oauth_redirect_local');
      localStorage.removeItem('oauth_redirect_url');
    }
  }, []);

  // Nettoyer les paramètres OAuth de l'URL APRÈS que Supabase ait traité le token
  useEffect(() => {
    // Attendre que la session soit établie avant de nettoyer l'URL
    if (!session || loading) return;

    const urlParams = new URLSearchParams(window.location.search);
    const hashParams = new URLSearchParams(window.location.hash.substring(1));

    // Vérifier si on a des paramètres OAuth dans l'URL
    const hasOAuthParams = urlParams.has('code') ||
                          urlParams.has('error') ||
                          hashParams.has('access_token') ||
                          hashParams.has('error');

    if (hasOAuthParams) {
      // Attendre un court délai pour s'assurer que Supabase a traité le token
      const timeoutId = setTimeout(() => {
        // Nettoyer l'URL seulement si on a une session valide
        if (session && user) {
          replaceUrlWithoutHistory(window.location.pathname);
        }
      }, 1000); // 1 seconde pour laisser Supabase traiter le token

      return () => clearTimeout(timeoutId);
    }
  }, [session, user, loading]);

  // Bloquer le retour en arrière après authentification OAuth
  useHistoryBlocker(!!user && (window.location.search.includes('code') || window.location.hash.includes('access_token')));

  if (loading) {
    return <Loading fullScreen text="Chargement de SnapFolioo..." />;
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
