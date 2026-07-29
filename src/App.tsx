import { useEffect, lazy, Suspense } from 'react';
import { Routes, Route, Navigate, useLocation, useParams, useSearchParams } from 'react-router-dom';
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
import CVBrandingLandingPage from './components/landing/CVBrandingLandingPage';
import { PrivacyPolicy, TermsOfService } from './components/legal';

// Public Pages
import { PublicLayout } from './components/layout/PublicLayout';
import { Home } from './pages/public/Home';
import { ResumesLanding } from './pages/public/ResumesLanding';
import { BannersLanding } from './pages/public/BannersLanding';
import { PortfoliosLanding } from './pages/public/PortfoliosLanding';

// Lazy loading des composants lourds pour réduire le bundle initial
const Dashboard = lazy(() => import('./components/dashboard/Dashboard').then(module => ({ default: module.Dashboard })));
const BannerEditor = lazy(() => import('./components/banner_new/BannerEditor').then(module => ({ default: module.BannerEditor })));
const ResumeWizard = lazy(() => import('./components/resume/wizard/ResumeWizard').then(module => ({ default: module.ResumeWizard })));

function App() {
  // Utilitaires de debug (disponibles dans la console) — dynamic import
  // pour etre tree-shake du bundle de production.
  useEffect(() => {
    if (import.meta.env.DEV) {
      import('./utils/checkAuthUsers');
    }
  }, []);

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
            <MobileWarning />
            <AppRoutes />
            <ToastContainer />
          </ToastProvider>
        </LanguageProvider>
      </DarkModeProvider>
    </ErrorBoundary>
  );
}

function AppRoutes() {
  const { user, loading, session } = useAuth();
  const location = useLocation();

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

  // Legacy Public Portfolio Check (Query Params) — uniquement sur la racine,
  // sinon un paramètre ?p= ou ?portfolio= sur une autre route (ex:
  // /dashboard?p=..., /auth?portfolio=...) interceptait le rendu avant
  // l'évaluation des <Routes> et redirigeait vers PublicPortfolio au lieu
  // de la page attendue.
  const [searchParams] = useSearchParams();
  const portfolioSlug = searchParams.get('portfolio');
  const portfolioId = searchParams.get('p');

  if (location.pathname === '/' && (portfolioSlug || portfolioId)) {
      return (
        <PublicPortfolio
            portfolioSlug={portfolioSlug || undefined}
            portfolioId={portfolioId || undefined}
        />
      );
  }

  return (
    <Routes>
      {/* Public Marketing Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/resumes" element={<ResumesLanding />} />
        <Route path="/banners" element={<BannersLanding />} />
        <Route path="/banner/create" element={<Navigate to="/banners" replace />} />
        <Route path="/portfolio/create" element={<PortfoliosLanding />} />
        {/* Redirects for other legacy paths in sitemap */}
        <Route path="/resume/create" element={<Navigate to="/resumes" replace />} />
        <Route path="/resume/templates" element={<Navigate to="/resumes" replace />} />
        <Route path="/templates" element={<Navigate to="/resumes" replace />} />
      </Route>

      {/* Legal / Standalone Pages */}
      <Route path="/privacy" element={<PrivacyPolicy />} />
      <Route path="/terms" element={<TermsOfService />} />
      <Route path="/cv-branding" element={<CVBrandingLandingPage />} />

      {/* Public Portfolio Route (Clean URL) */}
      <Route path="/p/:slug" element={<PortfolioRoute />} />

      {/* Auth — ne bloque que cette route en attendant la resolution de la
          session, les routes publiques ci-dessus restent immediatement
          indexables/rendues sans attendre Supabase. */}
      <Route path="/auth" element={
        loading ? (
          <Loading fullScreen text="Chargement de SnapFolioo..." />
        ) : user ? (
          <Navigate to="/dashboard" replace />
        ) : (
          <Auth />
        )
      } />

      {/* Protected Dashboard */}
      <Route path="/dashboard/*" element={
        loading ? (
          <Loading fullScreen text="Chargement de SnapFolioo..." />
        ) : user ? (
          <Suspense fallback={<Loading fullScreen text="Chargement du tableau de bord..." />}>
            <Dashboard />
          </Suspense>
        ) : (
          <Navigate to="/auth" replace />
        )
      } />

      {/* 404 - Redirect to Home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function PortfolioRoute() {
    const { slug } = useParams();
    return <PublicPortfolio portfolioSlug={slug} />;
}

export default App;
