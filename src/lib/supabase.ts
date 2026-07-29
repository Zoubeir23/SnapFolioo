import { createClient } from '@supabase/supabase-js';
import { logger } from './logger';
import { APP_VERSION } from '../config/version';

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
        'x-client-info': `snapfolioo-web@${APP_VERSION}`,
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
  photo?: string; // Photo de profil optionnelle
  socials: {
    linkedin?: string;
    twitter?: string;
    instagram?: string;
    facebook?: string;
    gmail?: string;
    github?: string;
    behance?: string;
    dribbble?: string;
    pinterest?: string;
    tiktok?: string;
    vimeo?: string;
    medium?: string;
    codepen?: string;
    gitlab?: string;
    etsy?: string;
    stackoverflow?: string;
    unsplash?: string;
    crunchbase?: string;
    malt?: string;
    discord?: string;
    steam?: string;
    substack?: string;
    hashnode?: string;
    telegram?: string;
    itch?: string;
    youtube?: string;
    '500px'?: string;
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
  shadow?: 'hard' | 'soft' | 'glow' | 'none' | 'medium' | 'subtle';
  style?: string; // Identifiant du style (ex: 'soft-pop-neo-brutalism', 'playful-kinetic', '3d-interactive')
  template_style?: string; // Identifiant de variante de style pour les templates étendus
  splineScene?: string; // URL de la scène Spline pour les templates 3D
  glassmorphism?: boolean; // Activer glassmorphism
  blur?: 'light' | 'medium' | 'heavy'; // Intensité du blur
  grid?: boolean; // Afficher des grilles visibles
  monospace?: boolean; // Utiliser typographie monospace
  gradient?: boolean; // Activer gradients
  glitch?: boolean; // Activer effets de glitch
  organic?: boolean; // Formes organiques
  biophilic?: boolean; // Esthétique biophilique
  shadow_style?: string;
  animation_intensity?: string;
  animations?: boolean;
  border_width?: string;
  color_palette?: string[];
  availability_badge?: boolean;
  blockchain?: boolean;
  gaming?: boolean;
  serif?: boolean;
  metrics?: boolean;
  case_studies?: boolean;
  tech?: boolean;
  terminal?: boolean;
  masonry?: boolean;
  bold?: boolean;
  particles?: boolean;
  asymmetric?: boolean;
  crypto?: boolean;
  readable?: boolean;
  parallax?: boolean;
  fullscreen_gallery?: boolean;
  bold_typography?: boolean;
}

// Resume interfaces
export interface Resume {
  id: string;
  user_id: string;
  title: string;
  template_id: string;
  personal_info: ResumePersonalInfo;
  professional_summary?: string;
  experience: ResumeExperience[];
  education: ResumeEducation[];
  skills: ResumeSkill[];
  languages: ResumeLanguage[];
  certifications?: ResumeCertification[];
  projects?: ResumeProject[];
  interests?: string[];
  resume_references?: ResumeReference[];
  style_config: ResumeStyleConfig;
  status?: 'draft' | 'published' | 'archived';
  version?: number;
  views_count?: number;
  downloads_count?: number;
  published_at?: string | null;
  archived_at?: string | null;
  last_viewed_at?: string | null;
  created_at: string;
  updated_at: string;
}

export interface ResumePersonalInfo {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  address?: string;
  city?: string;
  postal_code?: string;
  country?: string;
  website?: string;
  linkedin?: string;
  github?: string;
  photo?: string;
}

export interface ResumeExperience {
  id: string;
  company: string;
  position: string;
  location?: string;
  start_date: string;
  end_date?: string;
  current: boolean;
  description: string;
  achievements?: string[];
}

export interface ResumeEducation {
  id: string;
  institution: string;
  degree: string;
  field?: string;
  location?: string;
  start_date: string;
  end_date?: string;
  grade?: string;
  description?: string;
}

export interface ResumeSkill {
  id: string;
  name: string;
  category?: string;
  level?: number | string; // 1-5 or string representation
}

export interface ResumeLanguage {
  id: string;
  language?: string;
  name?: string; // Alias for language
  level: string; // Débutant, Intermédiaire, Avancé, Natif
}

export interface ResumeCertification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  expiry_date?: string;
  credential_id?: string;
}

export interface ResumeProject {
  id: string;
  name: string;
  description: string;
  technologies?: string[];
  url?: string;
  date?: string;
}

export interface ResumeReference {
  id: string;
  name: string;
  position: string;
  company: string;
  email?: string;
  phone?: string;
}

export interface ResumeStyleConfig {
  template: string;
  primary_color?: string;
  secondary_color?: string;
  font_head?: string;
  font_body?: string;
  spacing?: 'compact' | 'normal' | 'spacious';
  photo_style?: 'round' | 'square' | 'none';
  one_page_mode?: boolean;
}

// Banner interfaces
export interface Banner {
  id: string;
  user_id: string;
  title: string;
  template_id: string;
  data: BannerData;
  style_config: BannerStyleConfig;
  created_at: string;
  updated_at: string;
}

export interface BannerData {
  name?: string;
  role?: string;
  tagline?: string;
  subtitle?: string;
  profile_photo?: string; // URL de la photo de profil LinkedIn
  image_url?: string; // Image de fond de la banniere
  library_images?: Array<{ id: string; url: string; name: string; createdAt: Date }>;
  template_icons?: string[];
  badge_style?: 'flat' | 'glass' | 'none'; // Style des badges pour les liens sociaux
  contact?: {
    email?: string;
    phone?: string;
    website?: string;
  };
  socials?: {
    linkedin?: string;
    twitter?: string;
    instagram?: string;
    github?: string;
    email?: string;
    website?: string;
  };
  contacts?: {
    github?: string;
    linkedin?: string;
    email?: string;
    website?: string;
    twitter?: string;
    instagram?: string;
    youtube?: string;
    facebook?: string;
  };
  addedContacts?: {
    github?: boolean;
    linkedin?: boolean;
    email?: boolean;
    website?: boolean;
    twitter?: boolean;
    instagram?: boolean;
    youtube?: boolean;
    facebook?: boolean;
  };
  showContacts?: boolean;
  custom_elements?: BannerCustomElement[];
  elements?: any[]; // New unified canvas elements (v2 editor)
  canvasConfig?: any; // Canvas configuration (v2 editor)
}

export interface BannerCustomElement {
  id: string;
  type: 'text' | 'image' | 'icon';
  textType?: 'heading' | 'subheading' | 'body';
  content: string;
  position: { x: number; y: number };
  style: {
    fontSize?: number;
    color?: string;
    fontFamily?: string;
    fontWeight?: string;
    textAlign?: 'left' | 'center' | 'right';
  };
}

export interface BannerStyleConfig {
  background_color?: string;
  background_image?: string;
  primary_color?: string;
  secondary_color?: string;
  accent_color?: string;
  text_color?: string;
  font_head?: string;
  font_body?: string;
  overlay_opacity?: number;
  gradient_direction?: 'horizontal' | 'vertical' | 'diagonal';
}
