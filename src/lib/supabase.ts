import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Validation des variables d'environnement
const isConfigValid = Boolean(supabaseUrl && supabaseAnonKey);

if (!isConfigValid) {
  console.error('❌ Variables d\'environnement Supabase manquantes !');
  console.error('📝 Créez un fichier .env à la racine avec :');
  console.error('   VITE_SUPABASE_URL=https://votre-projet.supabase.co');
  console.error('   VITE_SUPABASE_ANON_KEY=votre_cle_anonyme');
} else {
  console.log('✅ Supabase configuré:', supabaseUrl);
}

// Créer un client Supabase avec les options d'authentification optimisées
export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key',
  {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      // Supabase gère automatiquement la détection des tokens dans l'URL
      detectSessionInUrl: true,
      // Utiliser le flow PKCE pour plus de sécurité (recommandé)
      flowType: 'pkce',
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
}
