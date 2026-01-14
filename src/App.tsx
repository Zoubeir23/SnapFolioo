import React, { useEffect, lazy, Suspense } from 'react';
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
import { isSupabaseConfigured } from './lib/supabase';
import { PublicPortfolio } from './components/public/PublicPortfolio';
import { replaceUrlWithoutHistory, useHistoryBlocker } from './hooks/useHistoryBlocker';

// Public Pages
import { PublicLayout } from './components/layout/PublicLayout';
import { Home } from './pages/public/Home';
import { ResumesLanding } from './pages/public/ResumesLanding';
import { BannersLanding } from './pages/public/BannersLanding';
import { PortfoliosLanding } from './pages/public/PortfoliosLanding';

// Lazy loading
const Dashboard = lazy(() => import('./components/dashboard/Dashboard').then(module => ({ default: module.Dashboard })));

// Debug
import './utils/checkAuthUsers';

function App() {
  if (!isSupabaseConfigured) {
    return <ErrorBoundary><SetupRequired /></ErrorBoundary>;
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

  // Legacy OAuth Cleanup Logic
  useEffect(() => {
    if (!session || loading) return;
    const urlParams = new URLSearchParams(window.location.search);
    const hashParams = new URLSearchParams(window.location.hash.substring(1));
    const hasOAuthParams = urlParams.has('code') || urlParams.has('error') || hashParams.has('access_token') || hashParams.has('error');

    if (hasOAuthParams) {
      const timeoutId = setTimeout(() => {
        if (session && user) replaceUrlWithoutHistory(window.location.pathname);
      }, 1000);
      return () => clearTimeout(timeoutId);
    }
  }, [session, user, loading]);

  useHistoryBlocker(!!user && (window.location.search.includes('code') || window.location.hash.includes('access_token')));

  // Legacy Public Portfolio Check (Query Params)
  const [searchParams] = useSearchParams();
  const portfolioSlug = searchParams.get('portfolio');
  const portfolioId = searchParams.get('p');

  // Handle legacy query param route
  // We check if we are at root OR explicit /p route is not matched
  // Actually, standard router matching happens first.
  // If we return here, we override the router.
  // This logic was "global" in the old App.
  if (portfolioSlug || portfolioId) {
      return (
        <PublicPortfolio
            portfolioSlug={portfolioSlug || undefined}
            portfolioId={portfolioId || undefined}
        />
      );
  }

  if (loading) return <Loading fullScreen text="Chargement..." />;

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

      {/* Public Portfolio Route (Clean URL) */}
      <Route path="/p/:slug" element={<PortfolioRoute />} />

      {/* Auth */}
      <Route path="/auth" element={user ? <Navigate to="/dashboard" replace /> : <Auth />} />

      {/* Protected Dashboard */}
      <Route path="/dashboard/*" element={
        user ? (
          <Suspense fallback={<Loading fullScreen text="Chargement..." />}>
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
