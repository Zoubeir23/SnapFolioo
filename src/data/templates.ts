import { Portfolio } from '../lib/supabase';

export interface PortfolioTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  thumbnail: string;
  data: Omit<Portfolio, 'id' | 'user_id' | 'created_at' | 'updated_at' | 'slug'>;
}

export const templates: PortfolioTemplate[] = [
  {
    id: 'developer',
    name: 'Développeur Full-Stack',
    description: 'Template moderne pour développeurs avec focus sur les projets techniques',
    category: 'Tech',
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=400',
    data: {
      title: 'Portfolio Développeur',
      hero_data: {
        title: 'Créer des solutions numériques innovantes.',
        subtitle: 'Développeur Full-Stack passionné par les technologies web modernes et l\'architecture logicielle.',
        ctaPrimary: 'Voir mes projets',
        ctaSecondary: 'Me contacter',
        bgImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Développeur Full-Stack',
        email: 'contact@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Développeur passionné avec 5 ans d\'expérience dans la création d\'applications web scalables.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Développement Web', desc: 'Applications web modernes avec React, Vue et Angular', icon: 'ph-code' },
        { title: 'Backend & API', desc: 'API RESTful et GraphQL avec Node.js et Python', icon: 'ph-database' },
        { title: 'DevOps & Cloud', desc: 'Déploiement et infrastructure sur AWS, Azure et GCP', icon: 'ph-cloud' },
      ],
      skills: ['React', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'Docker', 'AWS', 'Git'],
      projects: [
        {
          title: 'Plateforme E-commerce',
          category: 'Web Application',
          img: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=600',
        },
        {
          title: 'Dashboard Analytics',
          category: 'Data Visualization',
          img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600',
        },
        {
          title: 'Mobile App',
          category: 'React Native',
          img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Senior Full-Stack Developer',
          company: 'Tech Startup',
          date: '2022 - Présent',
          desc: 'Lead technique sur plusieurs projets d\'envergure',
        },
        {
          role: 'Full-Stack Developer',
          company: 'Digital Agency',
          date: '2019 - 2022',
          desc: 'Développement de solutions web pour clients internationaux',
        },
      ],
      testimonials: [],
      blog_posts: [],
      style_config: {
        primary: '#2563eb',
        fontBody: 'Manrope',
        fontHead: 'Playfair Display',
        radius: '0.5rem',
      },
      is_published: false,
    },
  },
  {
    id: 'designer',
    name: 'Designer UI/UX',
    description: 'Template créatif pour designers avec mise en avant du portfolio visuel',
    category: 'Design',
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=400',
    data: {
      title: 'Portfolio Designer',
      hero_data: {
        title: 'Designer d\'expériences mémorables.',
        subtitle: 'UI/UX Designer créant des interfaces élégantes et centrées sur l\'utilisateur.',
        ctaPrimary: 'Voir mon travail',
        ctaSecondary: 'Discutons',
        bgImage: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'UI/UX Designer',
        email: 'hello@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Designer passionné par la création d\'interfaces intuitives et esthétiques qui résolvent de vrais problèmes.',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'UI Design', desc: 'Interfaces modernes et visuellement attrayantes', icon: 'ph-paint-brush' },
        { title: 'UX Research', desc: 'Études utilisateurs et tests d\'utilisabilité', icon: 'ph-magnifying-glass' },
        { title: 'Prototyping', desc: 'Prototypes interactifs avec Figma et Adobe XD', icon: 'ph-devices' },
      ],
      skills: ['Figma', 'Adobe XD', 'Sketch', 'Illustrator', 'Photoshop', 'Prototyping', 'User Research'],
      projects: [
        {
          title: 'App Mobile Fitness',
          category: 'Mobile Design',
          img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600',
        },
        {
          title: 'Dashboard SaaS',
          category: 'Web Design',
          img: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=600',
        },
        {
          title: 'Branding Startup',
          category: 'Brand Identity',
          img: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Senior UI/UX Designer',
          company: 'Design Studio',
          date: '2021 - Présent',
          desc: 'Direction créative sur des projets innovants',
        },
      ],
      testimonials: [
        {
          name: 'Marie Dupont',
          role: 'CEO, TechCorp',
          text: 'Un designer exceptionnel qui a transformé notre vision en réalité. Son attention aux détails est remarquable.',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400',
        },
      ],
      blog_posts: [],
      style_config: {
        primary: '#d946ef',
        fontBody: 'Manrope',
        fontHead: 'Playfair Display',
        radius: '1rem',
      },
      is_published: false,
    },
  },
  {
    id: 'photographer',
    name: 'Photographe Professionnel',
    description: 'Template visuel pour photographes avec galerie immersive',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?q=80&w=400',
    data: {
      title: 'Portfolio Photo',
      hero_data: {
        title: 'Capturer l\'instant, raconter l\'histoire.',
        subtitle: 'Photographe professionnel spécialisé dans les portraits et les paysages urbains.',
        ctaPrimary: 'Galerie',
        ctaSecondary: 'Réserver',
        bgImage: 'https://images.unsplash.com/photo-1471341971476-ae15ff5dd4ea?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Photographe Professionnel',
        email: 'contact@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Photographe passionné depuis plus de 10 ans, spécialisé dans la capture d\'émotions authentiques.',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Portraits', desc: 'Séances photo professionnelles en studio ou extérieur', icon: 'ph-user-circle' },
        { title: 'Événements', desc: 'Couverture complète de vos événements spéciaux', icon: 'ph-camera' },
        { title: 'Commercial', desc: 'Photos produits et campagnes publicitaires', icon: 'ph-shopping-bag' },
      ],
      skills: ['Portrait', 'Paysage', 'Événementiel', 'Studio', 'Retouche', 'Lightroom', 'Photoshop'],
      projects: [
        {
          title: 'Série Urbaine',
          category: 'Street Photography',
          img: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=600',
        },
        {
          title: 'Portraits Studio',
          category: 'Portrait',
          img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=600',
        },
        {
          title: 'Mariage',
          category: 'Wedding',
          img: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600',
        },
        {
          title: 'Nature',
          category: 'Landscape',
          img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=600',
        },
        {
          title: 'Architecture',
          category: 'Urban',
          img: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?q=80&w=600',
        },
        {
          title: 'Mode',
          category: 'Fashion',
          img: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=600',
        },
      ],
      experience: [],
      testimonials: [
        {
          name: 'Sophie Martin',
          role: 'Mariée',
          text: 'Des photos absolument magnifiques de notre mariage. Chaque moment a été capturé avec sensibilité.',
          avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400',
        },
      ],
      blog_posts: [],
      style_config: {
        primary: '#0f172a',
        fontBody: 'Manrope',
        fontHead: 'Playfair Display',
        radius: '0.25rem',
      },
      is_published: false,
    },
  },
  {
    id: 'marketing',
    name: 'Marketing Digital',
    description: 'Template professionnel pour consultants marketing et growth hackers',
    category: 'Business',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=400',
    data: {
      title: 'Portfolio Marketing',
      hero_data: {
        title: 'Développer votre croissance digitale.',
        subtitle: 'Expert en marketing digital et stratégie de croissance pour startups et PME.',
        ctaPrimary: 'Mes services',
        ctaSecondary: 'Consultation gratuite',
        bgImage: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Consultant Marketing Digital',
        email: 'hello@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Expert en stratégie digitale avec 8 ans d\'expérience, spécialisé dans la génération de leads et le growth hacking.',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Stratégie Digitale', desc: 'Plans marketing complets et roadmaps de croissance', icon: 'ph-chart-line' },
        { title: 'SEO & Content', desc: 'Optimisation SEO et stratégie de contenu performante', icon: 'ph-article' },
        { title: 'Publicité en ligne', desc: 'Gestion de campagnes Google Ads et Facebook Ads', icon: 'ph-megaphone' },
      ],
      skills: ['SEO', 'Google Ads', 'Facebook Ads', 'Content Marketing', 'Analytics', 'Growth Hacking', 'Email Marketing'],
      projects: [
        {
          title: 'Campagne SaaS B2B',
          category: 'Lead Generation',
          img: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=600',
        },
        {
          title: 'Stratégie E-commerce',
          category: 'SEO & Content',
          img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600',
        },
        {
          title: 'Refonte Brand Identity',
          category: 'Branding',
          img: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Head of Growth',
          company: 'Tech Startup',
          date: '2020 - Présent',
          desc: '+300% de croissance en 2 ans, équipe de 5 personnes',
        },
        {
          role: 'Marketing Manager',
          company: 'Digital Agency',
          date: '2017 - 2020',
          desc: 'Gestion de portefeuille clients à 6 chiffres',
        },
      ],
      testimonials: [
        {
          name: 'Thomas Bernard',
          role: 'CEO, StartupCo',
          text: 'Grâce à sa stratégie, nous avons triplé notre CA en moins d\'un an. Un vrai expert !',
          avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400',
        },
      ],
      blog_posts: [
        {
          title: '10 stratégies pour booster votre taux de conversion',
          date: '15 Nov 2024',
          excerpt: 'Découvrez les techniques éprouvées pour transformer vos visiteurs en clients...',
        },
        {
          title: 'Le guide ultime du SEO en 2024',
          date: '1 Nov 2024',
          excerpt: 'Tout ce que vous devez savoir pour dominer les résultats de recherche...',
        },
      ],
      style_config: {
        primary: '#16a34a',
        fontBody: 'Manrope',
        fontHead: 'Playfair Display',
        radius: '0.5rem',
      },
      is_published: false,
    },
  },
  {
    id: 'minimal',
    name: 'Minimaliste Élégant',
    description: 'Template épuré et moderne pour un portfolio minimaliste',
    category: 'Minimal',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400',
    data: {
      title: 'Portfolio Minimal',
      hero_data: {
        title: 'Simplicité. Élégance. Impact.',
        subtitle: 'Créateur digital focalisé sur l\'essentiel.',
        ctaPrimary: 'Découvrir',
        ctaSecondary: 'Contact',
        bgImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Creative Director',
        email: 'contact@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Approche minimaliste, résultats maximaux.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Design', desc: 'Interface épurée et fonctionnelle', icon: 'ph-circles-three' },
        { title: 'Stratégie', desc: 'Vision claire et objectifs mesurables', icon: 'ph-target' },
        { title: 'Direction', desc: 'Leadership créatif et exécution', icon: 'ph-lightning' },
      ],
      skills: ['Design', 'Stratégie', 'Leadership', 'Innovation'],
      projects: [
        {
          title: 'Projet Alpha',
          category: 'Branding',
          img: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?q=80&w=600',
        },
        {
          title: 'Projet Beta',
          category: 'Digital',
          img: 'https://images.unsplash.com/photo-1618005198920-f0cb671b0db8?q=80&w=600',
        },
        {
          title: 'Projet Gamma',
          category: 'Creative',
          img: 'https://images.unsplash.com/photo-1618556450994-a6a128ef0d9d?q=80&w=600',
        },
      ],
      experience: [],
      testimonials: [],
      blog_posts: [],
      style_config: {
        primary: '#0f172a',
        fontBody: 'Manrope',
        fontHead: 'Playfair Display',
        radius: '0rem',
      },
      is_published: false,
    },
  },
];

export function getTemplateById(id: string): PortfolioTemplate | undefined {
  return templates.find(t => t.id === id);
}

export function getTemplatesByCategory(category: string): PortfolioTemplate[] {
  return templates.filter(t => t.category === category);
}
