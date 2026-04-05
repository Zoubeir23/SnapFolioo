import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { useDarkMode } from '../../hooks/useDarkMode';
import { useLanguage } from '../../contexts/LanguageContext';
import { AlertCircle, ExternalLink } from 'lucide-react';
import { logger } from '../../lib/logger';
import { isWebView, getWebViewErrorMessage, openInExternalBrowser } from '../../utils/webviewDetector';
import { SEO } from '../common/SEO';

type AuthMessage = {
  type: 'error' | 'info';
  text: string;
};

const TESTIMONIALS = [
  { quote: '"L\'outil ultime pour mon portfolio."', name: 'Marc L.', role: 'Architecte' },
  { quote: '"Un design d\'une précision rare."',   name: 'Sophie D.', role: 'UI Designer' },
  { quote: '"Indispensable pour mes clients."',    name: 'Thomas V.', role: 'Freelance' },
];

export function Auth() {
  const [isSignUp, setIsSignUp] = useState(true);
  const [message, setMessage] = useState<AuthMessage | null>(null);
  const [loading, setLoading] = useState(false);
  const [isInWebView, setIsInWebView] = useState(false);

  const { signInWithGoogle, error: authError, clearError } = useAuth();
  const { showToast } = useToast();
  const { isDark } = useDarkMode();
  const { t, language } = useLanguage();

  useEffect(() => { setIsInWebView(isWebView()); }, []);

  useEffect(() => {
    if (authError && !loading) {
      let errorMessage = authError.message || t('auth.errorGeneric');
      if (authError.status === 403 || authError.message?.includes('disallowed_useragent') || authError.message?.includes('navigateur sécurisé')) {
        errorMessage = t('auth.errorWebView', { app: getWebViewErrorMessage() });
      } else if (authError.status === 500 || authError.message?.includes('unexpected_failure')) {
        errorMessage = t('auth.errorOAuth');
      } else if (authError.message?.includes('redirect_uri_mismatch')) {
        errorMessage = t('auth.errorRedirect');
      } else if (authError.message?.includes('invalid_client')) {
        errorMessage = t('auth.errorInvalidClient');
      } else if (authError.message?.includes('access_denied')) {
        errorMessage = t('auth.errorAccessDenied');
      }
      logger.debug('Erreur authError détectée', { message: errorMessage, originalMessage: authError.message, status: authError.status });
      setMessage({ type: 'error', text: errorMessage });
    }
  }, [authError, loading]);

  useEffect(() => {
    const checkOAuthErrors = () => {
      const hashParams = new URLSearchParams(window.location.hash.substring(1));
      const urlParams = new URLSearchParams(window.location.search);
      const errorCode = hashParams.get('error') || urlParams.get('error');
      const errorDescription = hashParams.get('error_description') || urlParams.get('error_description');
      if (errorCode) {
        let errorMsg = decodeURIComponent(errorDescription || t('auth.errorAuth', { error: errorCode }));
        if (errorCode === 'disallowed_useragent' || errorMsg.toLowerCase().includes('disallowed_useragent')) {
          const appName = getWebViewErrorMessage();
          errorMsg = t('auth.errorWebView', { app: appName });
          logger.error('Erreur OAuth: disallowed_useragent', { errorCode, errorDescription, appName });
        } else {
          logger.error('Erreur OAuth détectée', { errorCode, errorDescription });
        }
        setMessage({ type: 'error', text: errorMsg });
        showToast('error', errorMsg);
        setTimeout(() => { window.history.replaceState({}, document.title, window.location.pathname); }, 2000);
      }
    };
    checkOAuthErrors();
    const timeoutId = setTimeout(checkOAuthErrors, 1000);
    return () => clearTimeout(timeoutId);
  }, [showToast]);

  const handleGoogleSignIn = async () => {
    setMessage(null);
    clearError();
    setLoading(true);
    try {
      logger.debug('Démarrage de la connexion Google');
      await signInWithGoogle();
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors de la connexion avec Google';
      logger.error('Erreur handleGoogleSignIn', err);
      setMessage({ type: 'error', text: errorMessage });
      showToast('error', errorMessage);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row overflow-hidden bg-white dark:bg-[#0b1322]">
      <SEO
        title={isSignUp ? t('auth.seoTitleSignUp') : t('auth.seoTitleSignIn')}
        description={isSignUp ? t('auth.seoDescriptionSignUp') : t('auth.seoDescriptionSignIn')}
        url="https://snapfolioo.com/auth"
      />

      {/* ── LEFT PANEL ─────────────────────────────────────────────────────── */}
      <div
        className="hidden md:flex md:w-[40%] flex-col justify-between p-12 relative overflow-hidden"
        style={{
          backgroundColor: '#030a18',
          backgroundImage: [
            'radial-gradient(at 0% 0%, hsla(220,100%,15%,1) 0, transparent 50%)',
            'radial-gradient(at 50% 0%, hsla(217,91%,20%,1) 0, transparent 50%)',
            'radial-gradient(at 100% 0%, hsla(214,84%,25%,1) 0, transparent 50%)',
          ].join(','),
        }}
      >
        {/* Logo */}
        <div className="relative z-10">
          <span className="text-xl font-extrabold text-white tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
            SnapFolioo
          </span>
        </div>

        {/* Hero + Testimonials */}
        <div className="relative z-10 space-y-10">
          <h1 className="text-4xl font-extrabold text-white leading-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
            Rejoins des milliers<br />de professionnels.
          </h1>

          <div className="space-y-3">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                className="bg-white/5 backdrop-blur-xl border border-white/10 p-4 rounded-xl flex items-center gap-4"
                style={{ transform: i === 0 ? 'translateX(16px)' : i === 2 ? 'translateX(32px)' : undefined }}
              >
                <div className="w-10 h-10 rounded-full bg-blue-600/30 flex-shrink-0 flex items-center justify-center text-white font-bold text-sm">
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{t.quote}</p>
                  <p className="text-slate-400 text-xs mt-0.5">{t.name}, {t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10">
          <p className="text-slate-500 text-xs font-medium uppercase tracking-widest">© 2024 SnapFolioo</p>
        </div>

        {/* Glow blob */}
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full blur-[120px]" style={{ backgroundColor: 'rgba(37,99,235,0.2)' }} />
      </div>

      {/* ── RIGHT PANEL ────────────────────────────────────────────────────── */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white dark:bg-[#0b1322]">
        <div className="w-full max-w-[380px] space-y-8">

          {/* Header */}
          <div className="space-y-1">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
              Bienvenue
            </h2>
            <p className="text-slate-500 dark:text-slate-400 font-medium">
              {isSignUp ? t('auth.joinThousands') : t('auth.connectToAccess')}
            </p>
          </div>

          {/* Sign-up / Sign-in tabs */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800/60 rounded-xl">
            {[{ label: t('auth.newUser'), value: true }, { label: t('auth.existingUser'), value: false }].map(opt => (
              <button
                key={String(opt.value)}
                type="button"
                onClick={() => { setIsSignUp(opt.value); setMessage(null); clearError(); }}
                className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
                  isSignUp === opt.value
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* WebView warning */}
          {isInWebView && !message && (
            <div className="p-4 rounded-xl border-2 bg-amber-50 dark:bg-amber-900/20 border-amber-300 dark:border-amber-700">
              <div className="flex items-start gap-3 mb-3">
                <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-amber-900 dark:text-amber-100 text-sm">{t('auth.webViewWarning', { app: getWebViewErrorMessage() })}</p>
                  <p className="text-xs text-amber-700 dark:text-amber-300 mt-1 leading-relaxed">{t('auth.webViewMessage')}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={openInExternalBrowser}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg text-sm font-bold transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  {t('auth.openInBrowser')}
                </button>
                <button
                  onClick={() => navigator.clipboard.writeText(window.location.href).then(() => showToast('success', t('auth.linkCopied')))}
                  className="px-3 py-2 bg-white dark:bg-amber-900/40 border border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-100 rounded-lg text-sm font-medium transition-colors hover:bg-amber-50"
                >
                  {t('auth.copyLink')}
                </button>
              </div>
            </div>
          )}

          {/* Error / Info message */}
          {message && (
            <div className={`p-4 rounded-xl border flex flex-col gap-3 ${
              message.type === 'error'
                ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300'
                : 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300'
            }`}>
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <div className="flex-1 text-sm">
                  <p className="font-semibold mb-1">{t('auth.connectionError')}</p>
                  <p>{message.text}</p>
                </div>
              </div>
              {(message.text.includes('navigateur') || message.text.includes('browser') || message.text.includes('disallowed_useragent')) && (
                <div className="flex gap-2">
                  <button
                    onClick={openInExternalBrowser}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-semibold transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    {t('auth.openInBrowser')}
                  </button>
                  <button
                    onClick={() => navigator.clipboard.writeText(window.location.href).then(() => showToast('success', t('auth.linkCopied')))}
                    className="px-3 py-2 bg-white dark:bg-red-900/40 border border-red-300 dark:border-red-700 rounded-lg text-sm font-medium transition-colors"
                  >
                    {t('auth.copyLink')}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Google CTA */}
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 py-3.5 rounded-xl shadow-sm hover:shadow-md transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                <span className="text-slate-700 dark:text-white font-semibold text-sm">{t('auth.signingIn')}</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
                <span className="text-slate-700 dark:text-white font-semibold text-sm">
                  {isSignUp ? t('auth.signUpWithGoogle') : t('auth.signInWithGoogle')}
                </span>
              </>
            )}
          </button>

          {/* Footer */}
          <p className="text-center text-xs text-slate-400 dark:text-slate-500 leading-relaxed px-2">
            En continuant, vous acceptez nos{' '}
            <a href="/terms" className="underline hover:text-blue-600 transition-colors">CGU</a>
            {' '}et notre{' '}
            <a href="/privacy" className="underline hover:text-blue-600 transition-colors">Politique de Confidentialité</a>.
          </p>
        </div>
      </div>

      {/* Ambient glows */}
      <div className="fixed top-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none -z-10" style={{ background: 'rgba(37,99,235,0.04)', filter: 'blur(100px)' }} />
      <div className="fixed bottom-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none -z-10" style={{ background: 'rgba(37,99,235,0.04)', filter: 'blur(100px)' }} />
    </div>
  );
}
