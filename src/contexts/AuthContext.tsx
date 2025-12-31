import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { User, Session, AuthError } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import { logger } from '../lib/logger';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  error: AuthError | null;
  signUp: (email: string, password: string) => Promise<{ needsConfirmation: boolean }>;
  signIn: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<AuthError | null>(null);

  // Initialisation: récupérer la session existante
  useEffect(() => {
    let mounted = true;

    const initializeAuth = async () => {
      try {
        // Vérifier si on a un callback OAuth dans l'URL (paramètres de requête ou hash)
        const urlParams = new URLSearchParams(window.location.search);
        const hasOAuthCode = urlParams.has('code');
        const hasOAuthHash = window.location.hash.includes('access_token');
        const hasOAuthError = urlParams.has('error') || window.location.hash.includes('error');

        // Si on a un callback OAuth, laisser Supabase le traiter
        if (hasOAuthCode || hasOAuthHash) {
          logger.debug('OAuth callback détecté', { 
            hasCode: hasOAuthCode, 
            hasHash: hasOAuthHash,
            hasError: hasOAuthError,
            search: window.location.search.substring(0, 100) + '...',
            hash: window.location.hash.substring(0, 50) + '...'
          });
        }

        // Si on a une erreur OAuth dans l'URL, la logger
        if (hasOAuthError) {
          const errorParam = urlParams.get('error') || new URLSearchParams(window.location.hash.substring(1)).get('error');
          const errorDescription = urlParams.get('error_description') || new URLSearchParams(window.location.hash.substring(1)).get('error_description');
          logger.error('Erreur OAuth dans l\'URL', { 
            error: errorParam, 
            description: errorDescription 
          });
          if (mounted) {
            setError({
              name: 'OAuthError',
              message: errorDescription || errorParam || 'Erreur lors de l\'authentification OAuth',
              status: 400
            } as AuthError);
          }
        }

        // Supabase gère automatiquement les tokens OAuth dans l'URL
        // Pour les callbacks avec ?code=, Supabase doit échanger le code contre un token
        // Avec detectSessionInUrl: true, Supabase fait cela automatiquement
        const { data: { session }, error } = await supabase.auth.getSession();

        if (error) {
          logger.error('Erreur getSession', { 
            error: error.message, 
            status: error.status,
            hasOAuthCode,
            hasOAuthHash
          });
          if (mounted) setError(error);
        }

        // Si on a un code OAuth mais pas de session, il y a probablement un problème
        if (hasOAuthCode && !session && !error) {
          logger.warn('Code OAuth présent mais aucune session créée', {
            code: urlParams.get('code')?.substring(0, 20) + '...'
          });
          // Attendre un peu plus pour laisser Supabase traiter le code
          setTimeout(async () => {
            const { data: { session: retrySession }, error: retryError } = await supabase.auth.getSession();
            if (mounted) {
              if (retryError) {
                logger.error('Erreur getSession après retry', retryError);
                setError(retryError);
              } else if (retrySession) {
                setSession(retrySession);
                setUser(retrySession.user);
              }
            }
          }, 2000);
        }

        if (mounted) {
          setSession(session);
          setUser(session?.user ?? null);
          setLoading(false);

          // Si on a un callback OAuth et qu'on est en local, rediriger vers localhost
          // Cela corrige le cas où Supabase redirige vers la production
          if ((hasOAuthCode || hasOAuthHash) && session) {
            const currentOrigin = window.location.origin;
            const isLocal = currentOrigin.includes('localhost') || currentOrigin.includes('127.0.0.1');
            const isProduction = window.location.href.includes('snapfolioo.com');
            
            // Si on est sur la production mais qu'on devrait être en local, rediriger
            if (isProduction && isLocal) {
              logger.debug('Redirection vers localhost après OAuth', { 
                currentUrl: window.location.href,
                targetUrl: `${currentOrigin}${window.location.pathname}`
              });
              // Nettoyer l'URL et rediriger vers localhost
              const cleanUrl = `${currentOrigin}${window.location.pathname}`;
              window.history.replaceState({}, '', cleanUrl);
            } else if (isLocal && window.location.href !== `${currentOrigin}${window.location.pathname}`) {
              // Nettoyer les paramètres OAuth de l'URL en local
              const cleanUrl = `${currentOrigin}${window.location.pathname}`;
              window.history.replaceState({}, '', cleanUrl);
            }
          }
        }
      } catch (err) {
        logger.error('Erreur inattendue lors de l\'initialisation', err);
        if (mounted) {
          setLoading(false);
          if (err instanceof Error) {
            setError({
              name: 'UnexpectedError',
              message: err.message,
              status: 500
            } as AuthError);
          }
        }
      }
    };

    initializeAuth();

    // Écouter les changements d'état d'authentification
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        logger.debug('Auth event', { event, hasSession: !!session });

        if (mounted) {
          setSession(session);
          setUser(session?.user ?? null);
          setLoading(false);

          // Nettoyer l'erreur lors d'une connexion réussie
          if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
            setError(null);

            // Pour OAuth, forcer une récupération de session après un court délai
            // Cela fonctionne pour les callbacks avec hash (#access_token) ou query params (?code=)
            const urlParams = new URLSearchParams(window.location.search);
            const hasOAuthCode = urlParams.has('code');
            const hasOAuthHash = window.location.hash.includes('access_token');

            if (event === 'SIGNED_IN' && (hasOAuthCode || hasOAuthHash)) {
              // Vérifier si on est redirigé vers la production alors qu'on devrait être en local
              const currentUrl = window.location.href;
              const isOnProduction = currentUrl.includes('snapfolioo.com');
              const shouldBeLocal = localStorage.getItem('oauth_redirect_local') === 'true';
              
              if (isOnProduction && shouldBeLocal) {
                // Rediriger vers localhost
                const localhostUrl = 'http://localhost:5173';
                logger.debug('Redirection OAuth: Production -> Localhost', { 
                  from: currentUrl,
                  to: localhostUrl
                });
                localStorage.removeItem('oauth_redirect_local');
                window.location.href = localhostUrl;
                return;
              }
              
              localStorage.removeItem('oauth_redirect_local');
              
              setTimeout(async () => {
                const { data: { session: newSession } } = await supabase.auth.getSession();
                if (mounted && newSession) {
                  setSession(newSession);
                  setUser(newSession.user);
                }
              }, 500);
            }
          }
        }
      }
    );

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const signUp = useCallback(async (email: string, password: string) => {
    setError(null);
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: window.location.origin,
      }
    });

    if (error) {
      setError(error);
      throw error;
    }

    // Vérifier si une confirmation email est nécessaire
    // Si pas de session ET qu'il y a un utilisateur, alors confirmation nécessaire
    const needsConfirmation = !data.session && !!data.user;

    logger.debug('SignUp', {
      hasSession: !!data.session,
      hasUser: !!data.user,
      needsConfirmation
    });

    return { needsConfirmation };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    setError(null);
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password
    });

    if (error) {
      setError(error);
      throw error;
    }
  }, []);

  const signInWithGoogle = useCallback(async () => {
    setError(null);
    setLoading(true);

    try {
      // Déterminer l'URL de redirection
      // Priorité 1: Si on est en local (localhost), utiliser localhost
      // Priorité 2: Si on est en production, utiliser VITE_APP_URL ou window.location.origin
      const productionUrl = import.meta.env.VITE_APP_URL;
      const currentOrigin = window.location.origin;
      
      let redirectUrl: string;
      const isLocal = currentOrigin.includes('localhost') || currentOrigin.includes('127.0.0.1');
      
      // D'abord vérifier si on est en développement local
      if (isLocal) {
        // En développement local, TOUJOURS utiliser localhost
        // IMPORTANT: Utiliser exactement la même URL que dans Supabase Redirect URLs (sans slash)
        redirectUrl = `http://localhost:5173`;
        // Marquer qu'on est en local pour la redirection après OAuth
        localStorage.setItem('oauth_redirect_local', 'true');
        localStorage.setItem('oauth_redirect_url', redirectUrl);
      } else if (productionUrl) {
        // En production, utiliser l'URL de production configurée
        redirectUrl = `${productionUrl}/`;
        localStorage.removeItem('oauth_redirect_local');
        localStorage.setItem('oauth_redirect_url', redirectUrl);
      } else {
        // Fallback : utiliser l'origine actuelle
        redirectUrl = `${currentOrigin}/`;
        localStorage.removeItem('oauth_redirect_local');
        localStorage.setItem('oauth_redirect_url', redirectUrl);
      }

      logger.debug('OAuth redirect URL', { 
        redirectUrl, 
        productionUrl, 
        currentOrigin,
        isLocal,
        isProduction: !isLocal
      });

      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectUrl,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          },
        },
      });

      if (error) {
        setError(error);
        setLoading(false);
        throw error;
      }

      // Note: signInWithOAuth redirige automatiquement vers Google
      // Le code suivant ne sera exécuté qu'en cas d'erreur avant la redirection
      logger.debug('Redirection vers Google OAuth');
    } catch (err) {
      setLoading(false);
      throw err;
    }
  }, []);

  const signOut = useCallback(async () => {
    setError(null);
    const { error } = await supabase.auth.signOut();

    if (error) {
      setError(error);
      throw error;
    }
  }, []);

  const value: AuthContextType = {
    user,
    session,
    loading,
    error,
    signUp,
    signIn,
    signInWithGoogle,
    signOut,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
