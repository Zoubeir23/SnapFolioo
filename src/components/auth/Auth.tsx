import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { Eye, EyeOff, CheckCircle, AlertCircle, ArrowRight } from 'lucide-react';
import { Logo } from '../common/Logo';
import { logger } from '../../lib/logger';

type AuthMessage = {
  type: 'success' | 'error' | 'info';
  text: string;
};

export function Auth() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState<AuthMessage | null>(null);
  const [loading, setLoading] = useState(false);
  
  const { signUp, signIn, signInWithGoogle, error: authError, clearError } = useAuth();
  const { showToast } = useToast();

  // Synchroniser les erreurs du contexte avec l'état local
  // Mais seulement si on n'est pas en train de traiter une soumission
  useEffect(() => {
    if (authError && !loading) {
      const errorMessage = authError.message || 'Une erreur est survenue';
      
      // Log détaillé en dev pour déboguer
      logger.debug('Erreur authError détectée', {
        message: errorMessage,
        status: authError.status,
        name: authError.name,
        isSignUp
      });
      
      const translatedError = translateError(errorMessage);
      
      // Vérifier si c'est vraiment une erreur "compte existe déjà"
      const isAlreadyRegistered = isUserAlreadyRegistered(errorMessage);
      
      if (isSignUp && isAlreadyRegistered) {
        setMessage({
          type: 'info',
          text: 'Un compte existe déjà avec cet email. Ce compte a peut-être été créé via Google. Voulez-vous vous connecter ?',
        });
      } else {
        setMessage({ type: 'error', text: translatedError });
      }
    }
  }, [authError, loading, isSignUp]);

  // Détecter les erreurs OAuth dans l'URL au chargement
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
        // Nettoyer l'URL seulement après avoir affiché l'erreur
        setTimeout(() => {
          window.history.replaceState({}, document.title, window.location.pathname);
        }, 2000);
      }

      // Vérifier si on a un access_token dans le hash (OAuth success)
      // Ne pas nettoyer immédiatement, laisser Supabase traiter le token
      const accessToken = hashParams.get('access_token');
      if (accessToken) {
        logger.debug('Token OAuth détecté dans l\'URL - Attente du traitement par Supabase');
      }
    };

    // Exécuter immédiatement et après un court délai pour attraper les redirections
    checkOAuthErrors();
    const timeoutId = setTimeout(checkOAuthErrors, 1000);

    return () => clearTimeout(timeoutId);
  }, [showToast]);

  // Vérifier si l'erreur indique qu'un compte existe déjà
  const isUserAlreadyRegistered = (error: string | null): boolean => {
    if (!error) return false;
    const lowerError = error.toLowerCase();
    // Vérifications strictes pour éviter les faux positifs
    return lowerError.includes('user already registered') || 
           lowerError.includes('email address is already registered') ||
           lowerError === 'user already registered' ||
           lowerError === 'email address is already registered';
  };

  // Traduire les erreurs Supabase en français
  const translateError = (error: string): string => {
    const lowerError = error.toLowerCase();
    
    const translations: Record<string, string> = {
      'invalid login credentials': 'Email ou mot de passe incorrect',
      'email not confirmed': 'Veuillez confirmer votre email avant de vous connecter',
      'user already registered': 'Un compte existe déjà avec cet email',
      'password should be at least 6 characters': 'Le mot de passe doit contenir au moins 6 caractères',
      'unable to validate email address: invalid format': 'Format d\'email invalide',
      'email rate limit exceeded': 'Trop de tentatives. Veuillez réessayer plus tard',
      'signup_disabled': 'L\'inscription est désactivée',
      'for security purposes, you can only request this once every 60 seconds': 'Trop de tentatives. Veuillez patienter 60 secondes',
      'signup is disabled': 'L\'inscription est désactivée',
      'email address is already registered': 'Un compte existe déjà avec cet email',
    };
    
    // Chercher une correspondance (insensible à la casse)
    for (const [key, value] of Object.entries(translations)) {
      if (lowerError.includes(key)) {
        return value;
      }
    }
    
    // Si aucune traduction trouvée, retourner l'erreur originale
    return error;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    clearError();
    setLoading(true);

    try {
      if (!email.trim()) {
        throw new Error('L\'email est requis');
      }
      if (!password.trim()) {
        throw new Error('Le mot de passe est requis');
      }

      if (isSignUp) {
        if (password !== confirmPassword) {
          throw new Error('Les mots de passe ne correspondent pas');
        }
        if (password.length < 6) {
          throw new Error('Le mot de passe doit contenir au moins 6 caractères');
        }
        if (password.length > 128) {
          throw new Error('Le mot de passe ne peut pas dépasser 128 caractères');
        }

        const { needsConfirmation } = await signUp(email.trim(), password);

        if (needsConfirmation) {
          setMessage({
            type: 'success',
            text: '✉️ Un email de confirmation vous a été envoyé. Vérifiez votre boîte de réception.',
          });
          setEmail('');
          setPassword('');
          setConfirmPassword('');
        }
      } else {
        await signIn(email.trim(), password);
      }
    } catch (err: unknown) {
      // Gérer les erreurs AuthError de Supabase correctement
      let errorMessage = 'Une erreur est survenue';
      let errorCode: string | null = null;
      
      if (err && typeof err === 'object' && 'message' in err) {
        errorMessage = (err as { message: string }).message || errorMessage;
      } else if (err instanceof Error) {
        errorMessage = err.message;
      }
      
      // Extraire le code d'erreur si c'est un AuthError de Supabase
      if (err && typeof err === 'object' && 'status' in err) {
        errorCode = String((err as { status: number }).status);
      }
      
      // Log détaillé en dev pour déboguer
      logger.error('Erreur authentification complète', {
        error: err,
        message: errorMessage,
        code: errorCode,
        isSignUp,
        email: email.trim()
      });
      
      const translatedError = translateError(errorMessage);
      
      // Vérifier si c'est vraiment une erreur "compte existe déjà"
      // Seulement si le message contient explicitement cette information
      const isReallyAlreadyRegistered = isUserAlreadyRegistered(errorMessage);
      
      if (isSignUp && isReallyAlreadyRegistered) {
        setMessage({
          type: 'info',
          text: 'Un compte existe déjà avec cet email. Ce compte a peut-être été créé via Google. Voulez-vous vous connecter ?',
        });
      } else {
        // Afficher l'erreur réelle
        setMessage({
          type: 'error',
          text: translatedError
        });
      }
      
      showToast('error', translatedError);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setMessage(null);
    clearError();
    setLoading(true);

    try {
      logger.debug('Démarrage de la connexion Google');
      await signInWithGoogle();
      // Note: si signInWithGoogle réussit, il redirige vers Google
      // donc ce code ne sera pas atteint sauf en cas d'erreur
    } catch (err: unknown) {
      const errorMessage = err instanceof Error
        ? err.message
        : 'Erreur lors de la connexion avec Google';
      const translatedError = translateError(errorMessage);
      
      // Log en dev uniquement
      logger.error('Erreur handleGoogleSignIn', err);
      
      setMessage({
        type: 'error',
        text: translatedError
      });
      showToast('error', translatedError);
      setLoading(false);
    }
  };

  // Changer de mode (connexion/inscription)
  const switchMode = (mode: boolean) => {
    setIsSignUp(mode);
    setMessage(null);
    clearError();
    setPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-indigo-50/40 to-cyan-50/30 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-950 flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      {/* Effets de fond décoratifs organiques */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-400/15 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-400/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="w-full max-w-md animate-fade-in relative z-10">
        <div className="text-center mb-8 sm:mb-10">
          <div className="flex justify-center mb-6">
            <Logo size="lg" showText={true} />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-neutral-800 via-indigo-700 to-neutral-800 dark:from-neutral-100 dark:via-indigo-200 dark:to-neutral-100 bg-clip-text text-transparent mb-3">
            Bienvenue sur SnapFolio
          </h1>
          <p className="text-stone-600 dark:text-stone-400 text-base sm:text-lg mt-2 px-4">
            Créez votre portfolio professionnel en quelques minutes
          </p>
        </div>

        <div className="card card-body bg-white/90 dark:bg-stone-800/90 backdrop-blur-xl border-2 border-stone-200/60 dark:border-stone-700/60 shadow-2xl">
          <div className="flex gap-2 mb-8 bg-gradient-to-r from-neutral-100 to-indigo-50 dark:from-neutral-700 dark:to-neutral-800 p-1.5 rounded-xl shadow-inner">
            <button
              onClick={() => switchMode(false)}
              className={`flex-1 py-3 px-4 rounded-lg font-semibold text-base transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${
                !isSignUp
                  ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-lg transform scale-105'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
              }`}
              aria-label="Mode connexion"
            >
              Connexion
            </button>
            <button
              onClick={() => switchMode(true)}
              className={`flex-1 py-3 px-4 rounded-lg font-semibold text-base transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${
                isSignUp
                  ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-lg transform scale-105'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
              }`}
              aria-label="Mode inscription"
            >
              Inscription
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="label text-stone-700 dark:text-stone-300 font-semibold">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="input bg-white dark:bg-neutral-800/50 border-2 border-neutral-200 dark:border-neutral-700 focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-indigo-400/20 shadow-sm hover:shadow-md transition-all duration-200"
                placeholder="vous@example.com"
                aria-required="true"
              />
            </div>

            <div>
              <label htmlFor="password" className="label text-stone-700 dark:text-stone-300 font-semibold">
                Mot de passe
              </label>
              <div className="relative group">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className="input pr-12 bg-white dark:bg-neutral-800/50 border-2 border-neutral-200 dark:border-neutral-700 focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-indigo-400/20 shadow-sm hover:shadow-md transition-all duration-200"
                  placeholder="••••••••"
                  aria-required="true"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-700"
                  aria-label={showPassword ? 'Cacher le mot de passe' : 'Afficher le mot de passe'}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {isSignUp && (
              <div>
                <label htmlFor="confirmPassword" className="label text-stone-700 dark:text-stone-300 font-semibold">
                  Confirmer le mot de passe
                </label>
                <div className="relative group">
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    minLength={6}
                    className="input pr-12 bg-white dark:bg-neutral-800/50 border-2 border-neutral-200 dark:border-neutral-700 focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-indigo-400/20 shadow-sm hover:shadow-md transition-all duration-200"
                    placeholder="••••••••"
                    aria-required="true"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-700"
                    aria-label={showConfirmPassword ? 'Cacher le mot de passe' : 'Afficher le mot de passe'}
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            )}

            {message && (
              <div className={message.type === 'error' 
                ? 'alert alert-error'
                : message.type === 'success'
                ? 'alert alert-success'
                : 'alert alert-info'
              }>
                {message.type === 'error' ? (
                  <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                ) : message.type === 'info' ? (
                  <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                )}
                <span className="flex-1">{message.text}</span>
                {message.type === 'info' && message.text.includes('Voulez-vous vous connecter') && (
                  <div className="flex flex-col sm:flex-row gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() => {
                        switchMode(false);
                        setMessage({
                          type: 'info',
                          text: 'Mode connexion activé. Entrez votre mot de passe pour vous connecter, ou utilisez Google si le compte a été créé via OAuth.',
                        });
                      }}
                      className="text-sm font-semibold underline hover:no-underline text-blue-600 dark:text-blue-400"
                    >
                      Se connecter avec mot de passe
                    </button>
                    <span className="hidden sm:inline text-neutral-400">|</span>
                    <button
                      type="button"
                      onClick={handleGoogleSignIn}
                      className="text-sm font-semibold underline hover:no-underline text-blue-600 dark:text-blue-400"
                    >
                      Se connecter avec Google
                    </button>
                  </div>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full group relative overflow-hidden py-3.5 text-base font-semibold shadow-lg hover:shadow-xl"
              aria-label={isSignUp ? 'Créer mon compte' : 'Se connecter'}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Chargement...
                  </>
                ) : (
                  <>
                    {isSignUp ? 'Créer mon compte' : 'Se connecter'}
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                  </>
                )}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-stone-200 dark:border-stone-700"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white dark:bg-stone-800/80 text-stone-500 dark:text-stone-400 font-medium">Ou continuer avec</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="btn-secondary w-full group hover:border-indigo-400 dark:hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all duration-300 py-3.5"
            aria-label="Se connecter avec Google"
          >
            <svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <span className="font-semibold">Google</span>
          </button>

          {isSignUp && (
            <p className="text-xs text-stone-500 text-center mt-4 leading-relaxed">
              En créant un compte, vous acceptez nos{' '}
              <a href="#" className="text-indigo-600 hover:text-indigo-700 underline">conditions d'utilisation</a>.
            </p>
          )}
        </div>

        <div className="text-center mt-6 text-neutral-400 text-sm">
          <p>Portfolio builder professionnel pour créateurs</p>
        </div>
      </div>
    </div>
  );
}
