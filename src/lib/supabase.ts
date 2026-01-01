import { createClient } from '@supabase/supabase-js';
import { logger } from './logger';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Validation stricte des variables d'environnement
const isConfigValid = Boolean(
  supabaseUrl &&
  supabaseAnonKey &&
  supabaseUrl.startsWith('http') &&
  supabaseAnonKey.length > 20
);

// En production, on doit avoir les variables configurées
if (!isConfigValid) {
  logger.error('Variables d\'environnement Supabase manquantes', {
    hasUrl: !!supabaseUrl,
    hasKey: !!supabaseAnonKey,
    urlValid: supabaseUrl?.startsWith('http'),
    keyLength: supabaseAnonKey?.length || 0
  });

  if (import.meta.env.DEV) {
    logger.info('Créez un fichier .env à la racine avec :\n  VITE_SUPABASE_URL=https://votre-projet.supabase.co\n  VITE_SUPABASE_ANON_KEY=votre_cle_anonyme');
  } else {
    // En production, on ne peut pas continuer sans configuration
    throw new Error(
      'Configuration Supabase manquante. Vérifiez les variables d\'environnement VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY.'
    );
  }
}

// Créer un client Supabase avec configuration d'authentification optimisée
export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key',
  {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true,
      flowType: 'pkce',
      // Sécurité renforcée en production
      storage: typeof window !== 'undefined' ? window.localStorage : undefined,
      storageKey: 'snapfolioo-auth',
    },
    // Configuration globale pour la production
    global: {
      headers: {
        'x-client-info': 'snapfolioo-web@1.0.0',
      },
    },
  }
);

// Export pour vérifier la configuration
export const isSupabaseConfigured = isConfigValid;

export interface Portfolio {
  id: string;
  user_id: string;
  title: string;
  slug: string;
  hero_data: HeroData;
  profile_data: ProfileData;
  services: Service[];
  skills: string[];
  projects: Project[];
  experience: Experience[];
  testimonials: Testimonial[];
  blog_posts: BlogPost[];
  style_config: StyleConfig;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface HeroData {
  title: string;
  subtitle: string;
  ctaPrimary: string;
  ctaSecondary: string;
  bgImage: string;
}

export interface ProfileData {
  name: string;
  role: string;
  email: string;
  phone: string;
  bio: string;
  avatar: string;
  socials: {
    linkedin: string;
    twitter: string;
    instagram: string;
    facebook: string;
    gmail: string;
  };
}

export interface Service {
  title: string;
  desc: string;
  icon: string;
}

export interface Project {
  title: string;
  category: string;
  img: string;
}

export interface Experience {
  role: string;
  company: string;
  date: string;
  desc: string;
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  avatar: string;
}

export interface BlogPost {
  title: string;
  date: string;
  excerpt: string;
}

export interface StyleConfig {
  primary: string;
  fontBody: string;
  fontHead: string;
  radius: string;
  // Champs optionnels pour les nouveaux styles
  secondary?: string;
  accent?: string;
  background?: string;
  // Couleurs pour le mode sombre (si non défini, utilise les couleurs du mode clair)
  primaryDark?: string;
  secondaryDark?: string;
  accentDark?: string;
  backgroundDark?: string;
  shadow?: 'hard' | 'soft' | 'glow' | 'none';
  style?: string; // Identifiant du style (ex: 'soft-pop-neo-brutalism', 'playful-kinetic', '3d-interactive')
  splineScene?: string; // URL de la scène Spline pour les templates 3D
  glassmorphism?: boolean; // Activer glassmorphism
  blur?: 'light' | 'medium' | 'heavy'; // Intensité du blur
  grid?: boolean; // Afficher des grilles visibles
  monospace?: boolean; // Utiliser typographie monospace
  gradient?: boolean; // Activer gradients
  glitch?: boolean; // Activer effets de glitch
  organic?: boolean; // Formes organiques
  biophilic?: boolean; // Esthétique biophilique
}
