import React, { useEffect, lazy, Suspense, useState, useMemo } from 'react';
import { useAuth } from './contexts/AuthContext';
import { Auth } from './components/auth/Auth';
import { SetupRequired } from './components/features/SetupRequired';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { Loading } from './components/common/Loading';
import { MobileWarning } from './components/common/MobileWarning';
import { ToastProvider, ToastContainer } from './contexts/ToastContext';
import { DarkModeProvider } from './hooks/useDarkMode';
import { LanguageProvider } from './contexts/LanguageContext';
import { useHistoryBlocker, replaceUrlWithoutHistory } from './hooks/useHistoryBlocker';
import { isSupabaseConfigured } from './lib/supabase';
import { PublicPortfolio } from './components/public/PublicPortfolio';

// Lazy loading des composants lourds pour réduire le bundle initial
const Dashboard = lazy(() => import('./components/dashboard/Dashboard').then(module => ({ default: module.Dashboard })));
const BannerEditor = lazy(() => import('./components/banner_new/BannerEditor').then(module => ({ default: module.BannerEditor })));
const ResumeWizard = lazy(() => import('./components/resume/wizard/ResumeWizard').then(module => ({ default: module.ResumeWizard })));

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

  // Vérifier si on accède à un portfolio public via URL params
  const urlParams = useMemo(() => new URLSearchParams(window.location.search), []);
  const portfolioSlug = urlParams.get('portfolio');
  const portfolioId = urlParams.get('p');

  // Si on a un paramètre portfolio ou p, afficher le portfolio public
  if (portfolioSlug || portfolioId) {
    return (
      <ErrorBoundary>
        <DarkModeProvider>
          <LanguageProvider>
            <ToastProvider>
              <PublicPortfolio
                portfolioSlug={portfolioSlug || undefined}
                portfolioId={portfolioId || undefined}
              />
              <ToastContainer />
            </ToastProvider>
          </LanguageProvider>
        </DarkModeProvider>
      </ErrorBoundary>
    );
  }

  // Routes de test (dev only)
  if (window.location.pathname.includes('/test-editor')) {
    return (
      <ErrorBoundary>
        <DarkModeProvider>
          <LanguageProvider>
            <ToastProvider>
              <Suspense fallback={<Loading fullScreen />}>
                <BannerEditor banner={null} onBack={() => window.location.href = '/'} />
              </Suspense>
              <ToastContainer />
            </ToastProvider>
          </LanguageProvider>
        </DarkModeProvider>
      </ErrorBoundary>
    );
  }

  if (window.location.pathname.includes('/test-wizard')) {
    return (
      <ErrorBoundary>
        <DarkModeProvider>
          <LanguageProvider>
            <ToastProvider>
              <Suspense fallback={<Loading fullScreen />}>
                <ResumeWizard initialData={{
                  id: 'test',
                  user_id: 'test',
                  title: 'Test Resume',
                  template_id: 'classic',
                  personal_info: { first_name: 'Test', last_name: 'User', email: 'test@example.com', phone: '0600000000' },
                  style_config: { template: 'classic' }
                } as any} onComplete={() => {}} onCancel={() => window.location.href = '/'} />
              </Suspense>
              <ToastContainer />
            </ToastProvider>
          </LanguageProvider>
        </DarkModeProvider>
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <DarkModeProvider>
        <LanguageProvider>
          <ToastProvider>
            <MobileWarning />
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

  // NOTE: La logique de redirection Production -> Localhost a été supprimée d'ici pour éviter les boucles infinies.
  // Elle est désormais gérée de manière centralisée et sécurisée.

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
