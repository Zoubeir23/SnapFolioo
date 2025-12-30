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

        // Si on a un callback OAuth, laisser Supabase le traiter
        if (hasOAuthCode || hasOAuthHash) {
          logger.debug('OAuth callback détecté', { 
            hasCode: hasOAuthCode, 
            hasHash: hasOAuthHash,
            search: window.location.search,
            hash: window.location.hash.substring(0, 50) + '...'
          });
        }

        // Supabase gère automatiquement les tokens OAuth dans l'URL
        // Pour les callbacks avec ?code=, Supabase doit échanger le code contre un token
        const { data: { session }, error } = await supabase.auth.getSession();

        if (error) {
          logger.error('Erreur getSession', error);
          if (mounted) setError(error);
        }

        if (mounted) {
          setSession(session);
          setUser(session?.user ?? null);
          setLoading(false);
        }
      } catch (err) {
        logger.error('Erreur inattendue lors de l\'initialisation', err);
        if (mounted) setLoading(false);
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
      // Priorité 1: Variable d'environnement VITE_APP_URL
      // Priorité 2: window.location.origin (mais éviter localhost en production)
      const productionUrl = import.meta.env.VITE_APP_URL;
      const currentOrigin = window.location.origin;
      
      // Si on est sur localhost mais qu'on a une URL de production configurée, l'utiliser
      // Sinon, utiliser l'origine actuelle (qui devrait être correcte en production)
      let redirectUrl: string;
      
      if (productionUrl) {
        // Utiliser l'URL de production configurée
        redirectUrl = `${productionUrl}${window.location.pathname}`;
      } else if (currentOrigin.includes('localhost') || currentOrigin.includes('127.0.0.1')) {
        // En développement local, utiliser localhost
        redirectUrl = `${currentOrigin}${window.location.pathname}`;
      } else {
        // En production, utiliser l'origine actuelle (devrait être snapfolioo.com)
        redirectUrl = `${currentOrigin}${window.location.pathname}`;
      }

      logger.debug('OAuth redirect URL', { 
        redirectUrl, 
        productionUrl, 
        currentOrigin,
        isProduction: !currentOrigin.includes('localhost') && !currentOrigin.includes('127.0.0.1')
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
