import { Banner, BannerData, BannerStyleConfig } from '../lib/supabase';

export interface BannerTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  thumbnail: string;
  data: Omit<Banner, 'id' | 'user_id' | 'created_at' | 'updated_at'>;
}

/**
 * Templates de bannières LinkedIn professionnelles
 * Dimensions standard LinkedIn : 1584 x 396 px
 * Collection de templates avec styles visuels différents
 */
export const bannerTemplates: BannerTemplate[] = [
  // Template 1: Moderne Professionnel
  {
    id: 'linkedin-modern',
    name: 'Moderne Professionnel',
    description: 'Design moderne et épuré avec gradient subtil, parfait pour tous les profils',
    category: 'Professional',
    thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=600',
    data: {
      title: 'Ma Bannière LinkedIn',
      template_id: 'linkedin-modern',
      data: {
        name: 'ZOubeir ibrahima Amed',
        role: 'Votre Poste | Votre Entreprise',
        tagline: 'Votre tagline professionnelle ici',
        badge_style: 'none',
        contact: {
          email: 'email@exemple.com',
          website: 'www.votresite.com',
        },
        socials: {
          linkedin: 'linkedin.com/in/votrenom',
          twitter: 'twitter.com/votrenom',
        },
      },
      style_config: {
        background_color: '#0a66c2',
        primary_color: '#ffffff',
        secondary_color: '#e9ecef',
        font_head: 'Inter',
        font_body: 'Inter',
        gradient_direction: 'diagonal',
        overlay_opacity: 0.1,
      },
    },
  },

  // Template 2: Minimaliste Élégant
  {
    id: 'linkedin-minimalist',
    name: 'Minimaliste Élégant',
    description: 'Design minimaliste avec beaucoup d\'espace blanc, élégant et sophistiqué',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=600',
    data: {
      title: 'Ma Bannière LinkedIn',
      template_id: 'linkedin-minimalist',
      data: {
        name: 'ZOubeir ibrahima Amed',
        role: 'Designer | Créatif',
        tagline: 'Créant des expériences exceptionnelles',
        badge_style: 'none',
        contact: {
          email: 'email@exemple.com',
        },
        socials: {
          linkedin: 'linkedin.com/in/votrenom',
          instagram: 'instagram.com/votrenom',
        },
      },
      style_config: {
        background_color: '#ffffff',
        primary_color: '#000000',
        secondary_color: '#6c757d',
        font_head: 'Playfair Display',
        font_body: 'Inter',
        overlay_opacity: 0,
      },
    },
  },

  // Template 3: Moderne Coloré
  {
    id: 'linkedin-colorful',
    name: 'Moderne Coloré',
    description: 'Design vibrant avec des couleurs vives, parfait pour les profils créatifs',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=600',
    data: {
      title: 'Ma Bannière LinkedIn',
      template_id: 'linkedin-colorful',
      data: {
        name: 'ZOubeir ibrahima Amed',
        role: 'Développeur Full Stack',
        tagline: 'Transformant les idées en réalité',
        badge_style: 'none',
        contact: {
          email: 'email@exemple.com',
          website: 'www.votresite.com',
        },
        socials: {
          linkedin: 'linkedin.com/in/votrenom',
          github: 'github.com/votrenom',
          twitter: 'twitter.com/votrenom',
        },
      },
      style_config: {
        background_image: 'https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=1584',
        primary_color: '#ffffff',
        secondary_color: '#f8f9fa',
        font_head: 'Inter',
        font_body: 'Inter',
        gradient_direction: 'diagonal',
        overlay_opacity: 0.3,
      },
    },
  },

  // Template 4: Corporate Professionnel
  {
    id: 'linkedin-corporate',
    name: 'Corporate Professionnel',
    description: 'Style corporate classique et professionnel, idéal pour le secteur business',
    category: 'Business',
    thumbnail: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600',
    data: {
      title: 'Ma Bannière LinkedIn',
      template_id: 'linkedin-corporate',
      data: {
        name: 'ZOubeir ibrahima Amed',
        role: 'Directeur Commercial | Entreprise',
        tagline: 'Expert en stratégie et développement business',
        badge_style: 'none',
        contact: {
          email: 'email@exemple.com',
          phone: '+33 6 12 34 56 78',
        },
        socials: {
          linkedin: 'linkedin.com/in/votrenom',
        },
      },
      style_config: {
        background_color: '#1e3a8a',
        primary_color: '#ffffff',
        secondary_color: '#cbd5e1',
        font_head: 'Inter',
        font_body: 'Inter',
        gradient_direction: 'horizontal',
        overlay_opacity: 0.15,
      },
    },
  },

  // Template 5: Tech Startup
  {
    id: 'linkedin-tech',
    name: 'Tech Startup',
    description: 'Style moderne et dynamique pour les profils tech et startup',
    category: 'Tech',
    thumbnail: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=600',
    data: {
      title: 'Ma Bannière LinkedIn',
      template_id: 'linkedin-tech',
      data: {
        name: 'ZOubeir ibrahima Amed',
        role: 'CTO & Co-founder',
        tagline: 'Building the future, one line of code at a time',
        badge_style: 'none',
        contact: {
          email: 'email@exemple.com',
          website: 'www.startup.com',
        },
        socials: {
          linkedin: 'linkedin.com/in/votrenom',
          github: 'github.com/votrenom',
          twitter: 'twitter.com/votrenom',
        },
      },
      style_config: {
        background_color: '#6366f1',
        primary_color: '#ffffff',
        secondary_color: '#e0e7ff',
        font_head: 'Inter',
        font_body: 'Inter',
        gradient_direction: 'vertical',
        overlay_opacity: 0.2,
      },
    },
  },

  // Template 6: Artistique
  {
    id: 'linkedin-artistic',
    name: 'Artistique',
    description: 'Design créatif et artistique avec des formes géométriques',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600',
    data: {
      title: 'Ma Bannière LinkedIn',
      template_id: 'linkedin-artistic',
      data: {
        name: 'ZOubeir ibrahima Amed',
        role: 'Artiste | Designer',
        tagline: 'Créant de la beauté à travers l\'art et le design',
        badge_style: 'none',
        contact: {
          email: 'email@exemple.com',
          website: 'www.portfolio.com',
        },
        socials: {
          linkedin: 'linkedin.com/in/votrenom',
          instagram: 'instagram.com/votrenom',
        },
      },
      style_config: {
        background_image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1584',
        primary_color: '#ffffff',
        secondary_color: '#f1f5f9',
        font_head: 'Montserrat',
        font_body: 'Inter',
        gradient_direction: 'diagonal',
        overlay_opacity: 0.4,
      },
    },
  },

  // Template 7: Startup Dynamique
  {
    id: 'linkedin-startup',
    name: 'Startup Dynamique',
    description: 'Energie et innovation pour les entrepreneurs',
    category: 'Business',
    thumbnail: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=600',
    data: {
      title: 'Ma Bannière LinkedIn',
      template_id: 'linkedin-startup',
      data: {
        name: 'ZOubeir ibrahima Amed',
        role: 'Founder & CEO | Startup',
        tagline: 'Building the next big thing',
        badge_style: 'none',
        contact: {
          email: 'email@startup.com',
          website: 'www.startup.com',
        },
        socials: {
          linkedin: 'linkedin.com/in/votrenom',
          twitter: 'twitter.com/votrenom',
        },
      },
      style_config: {
        background_color: '#1a1a2e',
        primary_color: '#ffffff',
        secondary_color: '#a0a0a0',
        font_head: 'Inter',
        font_body: 'Inter',
        gradient_direction: 'diagonal',
        overlay_opacity: 0.1,
      },
    },
  },

  // Template 8: Marketing Digital
  {
    id: 'linkedin-marketing',
    name: 'Marketing Digital',
    description: 'Professionnel et moderne pour les marketeurs',
    category: 'Business',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600',
    data: {
      title: 'Ma Bannière LinkedIn',
      template_id: 'linkedin-marketing',
      data: {
        name: 'ZOubeir ibrahima Amed',
        role: 'Marketing Manager | Digital Expert',
        tagline: 'Transforming brands through digital innovation',
        badge_style: 'none',
        contact: {
          email: 'email@exemple.com',
          website: 'www.marketing.com',
        },
        socials: {
          linkedin: 'linkedin.com/in/votrenom',
          twitter: 'twitter.com/votrenom',
        },
      },
      style_config: {
        background_color: '#667eea',
        primary_color: '#ffffff',
        secondary_color: '#e0e7ff',
        font_head: 'Inter',
        font_body: 'Inter',
        gradient_direction: 'vertical',
        overlay_opacity: 0.2,
      },
    },
  },

  // Template 9: Data Science
  {
    id: 'linkedin-data',
    name: 'Data Science',
    description: 'Moderne et technique pour les data scientists',
    category: 'Tech',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600',
    data: {
      title: 'Ma Bannière LinkedIn',
      template_id: 'linkedin-data',
      data: {
        name: 'ZOubeir ibrahima Amed',
        role: 'Data Scientist | ML Engineer',
        tagline: 'Turning data into insights, insights into action',
        badge_style: 'none',
        contact: {
          email: 'email@exemple.com',
        },
        socials: {
          linkedin: 'linkedin.com/in/votrenom',
          github: 'github.com/votrenom',
        },
      },
      style_config: {
        background_color: '#0f172a',
        primary_color: '#ffffff',
        secondary_color: '#94a3b8',
        font_head: 'Inter',
        font_body: 'Inter',
        gradient_direction: 'horizontal',
        overlay_opacity: 0.15,
      },
    },
  },

  // Template 10: Design UI/UX
  {
    id: 'linkedin-design',
    name: 'Design UI/UX',
    description: 'Créatif et élégant pour les designers',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=600',
    data: {
      title: 'Ma Bannière LinkedIn',
      template_id: 'linkedin-design',
      data: {
        name: 'ZOubeir ibrahima Amed',
        role: 'UI/UX Designer | Product Designer',
        tagline: 'Creating beautiful and intuitive experiences',
        badge_style: 'none',
        contact: {
          email: 'email@exemple.com',
          website: 'www.design.com',
        },
        socials: {
          linkedin: 'linkedin.com/in/votrenom',
          instagram: 'instagram.com/votrenom',
        },
      },
      style_config: {
        background_color: '#f59e0b',
        primary_color: '#ffffff',
        secondary_color: '#fef3c7',
        font_head: 'Montserrat',
        font_body: 'Inter',
        gradient_direction: 'diagonal',
        overlay_opacity: 0.1,
      },
    },
  },
];

