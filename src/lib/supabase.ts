import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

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
