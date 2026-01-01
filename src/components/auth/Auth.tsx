import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { AlertCircle, UserPlus, LogIn } from 'lucide-react';
import { logger } from '../../lib/logger';

type AuthMessage = {
  type: 'error' | 'info';
  text: string;
};

export function Auth() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [message, setMessage] = useState<AuthMessage | null>(null);
  const [loading, setLoading] = useState(false);

  const { signInWithGoogle, error: authError, clearError } = useAuth();
  const { showToast } = useToast();

  useEffect(() => {
    if (authError && !loading) {
      let errorMessage = authError.message || 'Une erreur est survenue';

      // Messages d'erreur plus explicites pour les erreurs OAuth courantes
      if (authError.status === 500 || authError.message?.includes('unexpected_failure')) {
        errorMessage = 'Erreur lors de l\'authentification Google. Veuillez vérifier la configuration OAuth dans Supabase (Client Secret).';
      } else if (authError.message?.includes('redirect_uri_mismatch')) {
        errorMessage = 'L\'URI de redirection ne correspond pas. Vérifiez la configuration dans Google Cloud Console.';
      } else if (authError.message?.includes('invalid_client')) {
        errorMessage = 'Identifiants OAuth incorrects. Vérifiez le Client ID et Client Secret dans Supabase.';
      } else if (authError.message?.includes('access_denied')) {
        errorMessage = 'Accès refusé. Vérifiez que votre email est dans la liste des utilisateurs test (Google Cloud Console).';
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
        const errorMsg = decodeURIComponent(errorDescription || `Erreur d'authentification: ${errorCode}`);
        logger.error('Erreur OAuth détectée', { errorCode, errorDescription });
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
                src="/favicon.svg"
                alt="SnapFolioo"
                className="w-12 h-12 sm:w-14 sm:h-14"
              />
              <span className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white tracking-tight">
                SnapFolioo
              </span>
            </div>
            <p className="text-neutral-500 dark:text-neutral-400 text-sm text-center">Créez votre portfolio professionnel en 5 minutes</p>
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
                aria-label="Passer en mode inscription"
              >
                <UserPlus className="w-4 h-4" />
                <span className="font-medium text-sm">Nouveau</span>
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
                aria-label="Passer en mode connexion"
              >
                <LogIn className="w-4 h-4" />
                <span className="font-medium text-sm">Déjà inscrit</span>
              </button>
            </div>

            <div className="text-center">
              <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white mb-2">
                {isSignUp ? 'Créer mon compte' : 'Me connecter'}
              </h1>
              <p className="text-neutral-500 dark:text-neutral-400 text-sm sm:text-base">
                {isSignUp
                  ? 'Rejoignez des milliers de professionnels qui utilisent SnapFolioo'
                  : 'Bienvenue ! Connectez-vous pour accéder à votre espace'}
              </p>
            </div>
          </div>

          {message && (
            <div className={`mb-6 p-4 rounded-lg flex items-start gap-3 border ${message.type === 'error'
              ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300'
              : 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300'
              }`}>
              <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <span className="flex-1 text-sm">{message.text}</span>
            </div>
          )}

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-semibold text-base py-3.5 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label={isSignUp ? "Créer mon compte avec Google" : "Me connecter avec Google"}
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Connexion en cours...</span>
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
                  {isSignUp ? 'Créer mon compte avec Google' : 'Me connecter avec Google'}
                </span>
              </>
            )}
          </button>

        </div>
      </div>
    </div>
  );
}
