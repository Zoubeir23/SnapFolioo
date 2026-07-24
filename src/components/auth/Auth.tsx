import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { useDarkMode } from '../../hooks/useDarkMode';
import { useLanguage } from '../../contexts/LanguageContext';
import { AlertCircle, UserPlus, LogIn, ExternalLink } from 'lucide-react';
import { logger } from '../../lib/logger';
import { getLogoPath } from '../../utils/logo';
import { isWebView, getWebViewErrorMessage, openInExternalBrowser } from '../../utils/webviewDetector';
import { SEO } from '../common/SEO';

type AuthMessage = {
  type: 'error' | 'info';
  text: string;
};

export function Auth() {
  const [isSignUp, setIsSignUp] = useState(true); // Par défaut sur "Nouveaux" (inscription)
  const [message, setMessage] = useState<AuthMessage | null>(null);
  const [loading, setLoading] = useState(false);
  const [isInWebView, setIsInWebView] = useState(false);

  const { signInWithGoogle, error: authError, clearError } = useAuth();
  const { showToast } = useToast();
  const { isDark } = useDarkMode();
  const { t, language } = useLanguage();

  // Détecter si on est dans une webview au chargement
  useEffect(() => {
    setIsInWebView(isWebView());
  }, []);

  useEffect(() => {
    if (authError && !loading) {
      let errorMessage = authError.message || t('auth.errorGeneric');

      // Messages d'erreur plus explicites pour les erreurs OAuth courantes
      if (authError.status === 403 || authError.message?.includes('disallowed_useragent') || authError.message?.includes('navigateur sécurisé')) {
        const appName = getWebViewErrorMessage();
        errorMessage = t('auth.errorWebView', { app: appName });
      } else if (authError.status === 500 || authError.message?.includes('unexpected_failure')) {
        errorMessage = t('auth.errorOAuth');
      } else if (authError.message?.includes('redirect_uri_mismatch')) {
        errorMessage = t('auth.errorRedirect');
      } else if (authError.message?.includes('invalid_client')) {
        errorMessage = t('auth.errorInvalidClient');
      } else if (authError.message?.includes('access_denied')) {
        errorMessage = t('auth.errorAccessDenied');
      }

      logger.debug('Erreur authError détectée', {
        message: errorMessage,
        originalMessage: authError.message,
        status: authError.status,
        name: authError.name,
      });

      setMessage({
        type: 'error',
        text: errorMessage
      });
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

        // Gérer spécifiquement l'erreur disallowed_useragent (403)
        if (errorCode === 'disallowed_useragent' || errorMsg.toLowerCase().includes('disallowed_useragent') || errorMsg.toLowerCase().includes('navigateur sécurisé')) {
          const appName = getWebViewErrorMessage();
          errorMsg = t('auth.errorWebView', { app: appName });
          logger.error('Erreur OAuth: disallowed_useragent détectée', { errorCode, errorDescription, appName });
        } else {
          logger.error('Erreur OAuth détectée', { errorCode, errorDescription });
        }

        setMessage({
          type: 'error',
          text: errorMsg
        });
        showToast('error', errorMsg);
        setTimeout(() => {
          window.history.replaceState({}, document.title, window.location.pathname);
        }, 2000);
      }

      const accessToken = hashParams.get('access_token');
      if (accessToken) {
        logger.debug('Token OAuth détecté dans l\'URL - Attente du traitement par Supabase');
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
      const errorMessage = err instanceof Error
        ? err.message
        : 'Erreur lors de la connexion avec Google';

      logger.error('Erreur handleGoogleSignIn', err);

      setMessage({
        type: 'error',
        text: errorMessage
      });
      showToast('error', errorMessage);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen h-screen max-h-screen overflow-y-auto overscroll-none bg-neutral-50 dark:bg-neutral-950 flex items-center justify-center p-4 relative" style={{ overscrollBehavior: 'none' }}>
      <SEO
        title={isSignUp ? t('auth.seoTitleSignUp') : t('auth.seoTitleSignIn')}
        description={isSignUp
          ? t('auth.seoDescriptionSignUp')
          : t('auth.seoDescriptionSignIn')}
        url="https://snapfolioo.com/auth"
      />

      {/* Effet de fond subtil */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 dark:bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 dark:bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-xl p-8 sm:p-10">

          {/* Logo centré avec texte */}
          <div className="flex flex-col items-center justify-center mb-8">
            <div className="flex items-center gap-3 mb-2">
              <img
                src={getLogoPath(isDark)}
                alt="SnapFolioo"
                className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
                style={{ imageRendering: 'crisp-edges' }}
                width="56"
                height="56"
                loading="eager"
              />
              <span className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white tracking-tight">
                SnapFolioo
              </span>
            </div>
            <p className="text-neutral-500 dark:text-neutral-400 text-sm text-center">{t('auth.tagline')}</p>
          </div>

          {/* Indicateur visuel du mode */}
          <div className="mb-8">
            <div className="flex items-center justify-center gap-2 mb-6 p-1 bg-neutral-100 dark:bg-neutral-800 rounded-xl">
              <button
                type="button"
                onClick={() => {
                  setIsSignUp(true);
                  setMessage(null);
                  clearError();
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${isSignUp
                  ? 'bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white shadow-sm'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200'
                  }`}
                aria-label={t('auth.switchToSignUp')}
              >
                <UserPlus className="w-4 h-4" />
                <span className="font-medium text-sm">{t('auth.newUser')}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsSignUp(false);
                  setMessage(null);
                  clearError();
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${!isSignUp
                  ? 'bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white shadow-sm'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200'
                  }`}
                aria-label={t('auth.switchToSignIn')}
              >
                <LogIn className="w-4 h-4" />
                <span className="font-medium text-sm">{t('auth.existingUser')}</span>
              </button>
            </div>

            <div className="text-center">
              <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white mb-2">
                {isSignUp ? t('auth.createAccount') : t('auth.signIn')}
              </h1>
              <p className="text-neutral-500 dark:text-neutral-400 text-sm sm:text-base">
                {isSignUp
                  ? t('auth.joinThousands')
                  : t('auth.connectToAccess')}
              </p>
            </div>
          </div>

          {/* Avertissement si on est dans une webview */}
          {isInWebView && !message && (
            <div className="mb-6 p-5 rounded-xl flex flex-col gap-4 border-2 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border-amber-300 dark:border-amber-700 shadow-lg">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-800 flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-amber-600 dark:text-amber-300" />
                </div>
                <div className="flex-1 text-amber-900 dark:text-amber-100">
                  <p className="font-bold text-lg mb-1">{t('auth.webViewWarning', { app: getWebViewErrorMessage() })}</p>
                  <p className="text-sm leading-relaxed">
                    {t('auth.webViewMessage')}
                    <strong className="block mt-2">{t('auth.pleaseOpenInBrowser')}</strong>
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <button
                  onClick={() => openInExternalBrowser()}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-lg font-bold text-base shadow-md hover:shadow-lg transition-all transform hover:scale-105"
                >
                  <ExternalLink className="w-5 h-5" />
                  {t('auth.openInBrowser')}
                </button>
                <button
                  onClick={() => {
                    const url = window.location.href;
                    navigator.clipboard.writeText(url).then(() => {
                      showToast('success', t('auth.linkCopied'));
                    }).catch(() => {
                      showToast('info', t('auth.copyManually'));
                    });
                  }}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-white dark:bg-amber-900/40 hover:bg-amber-50 dark:hover:bg-amber-900/60 border-2 border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-100 rounded-lg font-semibold text-base transition-colors"
                >
                  {t('auth.copyLink')}
                </button>
              </div>
            </div>
          )}

          {message && (
            <div className={`mb-6 p-4 rounded-lg flex flex-col gap-3 border ${message.type === 'error'
              ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300'
              : 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300'
              }`}>
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div className="flex-1 text-sm">
                  <p className="font-semibold mb-1">{t('auth.connectionError')}</p>
                  <p>{message.text}</p>
                </div>
              </div>
              {(message.text.includes('navigateur') || message.text.includes('browser') || message.text.includes('navigateur externe') || message.text.includes('disallowed_useragent')) && (
                <div className="flex flex-col sm:flex-row gap-2">
                  <button
                    onClick={() => openInExternalBrowser()}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold text-sm shadow-sm hover:shadow-md transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    {t('auth.openInBrowser')}
                  </button>
                  <button
                    onClick={() => {
                      const url = window.location.href;
                      navigator.clipboard.writeText(url).then(() => {
                        showToast('success', t('auth.linkCopied'));
                      }).catch(() => {
                        showToast('info', t('auth.copyManually'));
                      });
                    }}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white dark:bg-red-900/40 hover:bg-red-50 dark:hover:bg-red-900/60 border border-red-300 dark:border-red-700 rounded-lg font-medium text-sm transition-colors"
                  >
                    {t('auth.copyLink')}
                  </button>
                </div>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-semibold text-base py-3.5 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label={isSignUp ? t('auth.signUpWithGoogle') : t('auth.signInWithGoogle')}
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>{t('auth.signingIn')}</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5 flex-shrink-0 bg-white rounded p-0.5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                <span>
                  {isSignUp ? t('auth.signUpWithGoogle') : t('auth.signInWithGoogle')}
                </span>
              </>
            )}
          </button>

        </div>
      </div>
    </div>
  );
}
