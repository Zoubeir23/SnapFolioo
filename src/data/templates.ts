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
    description: 'Template moderne et professionnel pour développeurs, mettant en avant vos projets techniques et compétences en programmation',
    category: 'Tech',
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=600',
    data: {
      title: 'Portfolio Développeur',
      hero_data: {
        title: 'Créer des solutions numériques innovantes.',
        subtitle: 'Développeur Full-Stack passionné par les technologies web modernes et l\'architecture logicielle. Je transforme vos idées en applications performantes.',
        ctaPrimary: 'Découvrir mes projets',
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
          title: 'Mobile App React Native',
          category: 'Mobile Application',
          img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=600',
        },
        {
          title: 'API RESTful Microservices',
          category: 'Backend',
          img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=600',
        },
        {
          title: 'SaaS Plateforme Cloud',
          category: 'Cloud Application',
          img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600',
        },
        {
          title: 'Application de Gestion de Projet',
          category: 'Productivity',
          img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600',
        },
        {
          title: 'Système de Réservation en Ligne',
          category: 'Web Application',
          img: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=600',
        },
        {
          title: 'Plateforme de Streaming Vidéo',
          category: 'Media Platform',
          img: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?q=80&w=600',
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
      testimonials: [
        {
          name: 'Alexandre Martin',
          role: 'CTO, StartupTech',
          text: 'Un développeur exceptionnel qui a livré notre plateforme dans les temps avec un code de qualité professionnelle.',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        },
        {
          name: 'Sarah Dubois',
          role: 'Product Manager, DigitalCorp',
          text: 'Collaboration parfaite, expertise technique remarquable et toujours disponible pour répondre à nos besoins.',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400',
        },
      ],
      blog_posts: [
        {
          title: 'Les meilleures pratiques pour le développement Full-Stack en 2024',
          date: '20 Déc 2024',
          excerpt: 'Découvrez les technologies et méthodologies essentielles pour créer des applications modernes et performantes...',
        },
        {
          title: 'TypeScript : Pourquoi c\'est un must-have en 2025',
          date: '15 Déc 2024',
          excerpt: 'Les avantages de TypeScript pour créer des applications robustes et maintenables à grande échelle...',
        },
        {
          title: 'Architecture Microservices : Guide complet pour débutants',
          date: '8 Déc 2024',
          excerpt: 'Comment concevoir et déployer une architecture microservices scalable avec Node.js et Docker...',
        },
        {
          title: 'Optimisation des performances React : 10 astuces essentielles',
          date: '1 Déc 2024',
          excerpt: 'Techniques avancées pour améliorer les performances de vos applications React et offrir une meilleure UX...',
        },
      ],
      style_config: {
        primary: '#3b82f6',
        fontBody: 'Manrope',
        fontHead: 'Inter',
        radius: '0.75rem',
      },
      is_published: false,
    },
  },
  {
    id: 'designer',
    name: 'Designer UI/UX',
    description: 'Template créatif et élégant pour designers, parfait pour présenter vos créations visuelles et votre processus de design',
    category: 'Design',
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=600',
    data: {
      title: 'Portfolio Designer',
      hero_data: {
        title: 'Designer d\'expériences mémorables.',
        subtitle: 'UI/UX Designer créant des interfaces élégantes et centrées sur l\'utilisateur. Chaque pixel compte, chaque interaction est pensée.',
        ctaPrimary: 'Explorer mon portfolio',
        ctaSecondary: 'Discutons de votre projet',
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
          title: 'Dashboard SaaS Analytics',
          category: 'Web Design',
          img: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=600',
        },
        {
          title: 'Branding Startup Tech',
          category: 'Brand Identity',
          img: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?q=80&w=600',
        },
        {
          title: 'E-commerce UI/UX',
          category: 'E-commerce Design',
          img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600',
        },
        {
          title: 'Landing Page Conversion',
          category: 'Web Design',
          img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=600',
        },
        {
          title: 'Application Bancaire Mobile',
          category: 'Fintech Design',
          img: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=600',
        },
        {
          title: 'Design System pour Entreprise',
          category: 'UI System',
          img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=600',
        },
        {
          title: 'Interface de Streaming Musical',
          category: 'Entertainment UI',
          img: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Senior UI/UX Designer',
          company: 'Design Studio',
          date: '2021 - Présent',
          desc: 'Direction créative sur des projets innovants pour clients internationaux',
        },
        {
          role: 'UI/UX Designer',
          company: 'Digital Agency',
          date: '2018 - 2021',
          desc: 'Conception d\'interfaces pour applications web et mobiles',
        },
      ],
      testimonials: [
        {
          name: 'Marie Dupont',
          role: 'CEO, TechCorp',
          text: 'Un designer exceptionnel qui a transformé notre vision en réalité. Son attention aux détails est remarquable.',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400',
        },
        {
          name: 'Lucas Bernard',
          role: 'Product Manager, StartupX',
          text: 'Collaboration parfaite ! Le design final dépasse nos attentes et l\'expérience utilisateur est exceptionnelle.',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400',
        },
      ],
      blog_posts: [
        {
          title: 'L\'importance de l\'UX Research dans le design moderne',
          date: '10 Déc 2024',
          excerpt: 'Comment la recherche utilisateur transforme la façon dont nous concevons les interfaces digitales...',
        },
        {
          title: 'Figma vs Adobe XD : Quel outil choisir en 2025?',
          date: '5 Déc 2024',
          excerpt: 'Comparaison détaillée des deux outils de design les plus populaires pour créer des interfaces modernes...',
        },
        {
          title: 'Les principes du Design System : Guide complet',
          date: '28 Nov 2024',
          excerpt: 'Créez un design system cohérent et scalable pour votre entreprise avec ces meilleures pratiques...',
        },
        {
          title: 'Accessibilité web : Concevoir pour tous les utilisateurs',
          date: '20 Nov 2024',
          excerpt: 'L\'importance de l\'accessibilité dans le design et comment l\'intégrer dès le début du processus...',
        },
      ],
      style_config: {
        primary: '#a855f7',
        fontBody: 'Manrope',
        fontHead: 'Inter',
        radius: '1rem',
      },
      is_published: false,
    },
  },
  {
    id: 'photographer',
    name: 'Photographe Professionnel',
    description: 'Template visuel et immersif pour photographes, idéal pour exposer vos meilleures créations dans une galerie élégante',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?q=80&w=600',
    data: {
      title: 'Portfolio Photo',
      hero_data: {
        title: 'Capturer l\'instant, raconter l\'histoire.',
        subtitle: 'Photographe professionnel spécialisé dans les portraits et les paysages urbains. Chaque cliché raconte une histoire unique.',
        ctaPrimary: 'Voir ma galerie',
        ctaSecondary: 'Réserver une séance',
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
        {
          title: 'Photographie Culinaire',
          category: 'Food Photography',
          img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600',
        },
        {
          title: 'Photos de Produits',
          category: 'Commercial',
          img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600',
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
      blog_posts: [
        {
          title: 'Conseils pour une séance photo portrait réussie',
          date: '5 Déc 2024',
          excerpt: 'Les techniques essentielles pour capturer des portraits authentiques et émotionnels...',
        },
        {
          title: 'Maîtriser la photographie en lumière naturelle',
          date: '28 Nov 2024',
          excerpt: 'Comment utiliser la lumière naturelle pour créer des images époustouflantes sans équipement coûteux...',
        },
        {
          title: 'Retouche photo : Trouver l\'équilibre parfait',
          date: '18 Nov 2024',
          excerpt: 'Les meilleures techniques de retouche dans Lightroom pour sublimer vos photos sans en faire trop...',
        },
        {
          title: 'Composition photographique : Les règles d\'or',
          date: '10 Nov 2024',
          excerpt: 'Découvrez les principes de composition qui transformeront vos photos d\'ordinaires en extraordinaires...',
        },
      ],
      style_config: {
        primary: '#0f172a',
        fontBody: 'Manrope',
        fontHead: 'Playfair Display',
        radius: '0.5rem',
      },
      is_published: false,
    },
  },
  {
    id: 'marketing',
    name: 'Marketing Digital',
    description: 'Template professionnel et data-driven pour consultants marketing, growth hackers et experts en stratégie digitale',
    category: 'Business',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600',
    data: {
      title: 'Portfolio Marketing',
      hero_data: {
        title: 'Développer votre croissance digitale.',
        subtitle: 'Expert en marketing digital et stratégie de croissance pour startups et PME. Transformons vos visiteurs en clients fidèles.',
        ctaPrimary: 'Découvrir mes services',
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
    description: 'Template épuré et moderne, parfait pour ceux qui privilégient la simplicité et l\'élégance dans leur présentation',
    category: 'Minimal',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600',
    data: {
      title: 'Portfolio Minimal',
      hero_data: {
        title: 'Simplicité. Élégance. Impact.',
        subtitle: 'Créateur digital focalisé sur l\'essentiel. Moins c\'est plus, mais mieux fait.',
        ctaPrimary: 'Découvrir mon travail',
        ctaSecondary: 'Me contacter',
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
        radius: '0.5rem',
      },
      is_published: false,
    },
  },
  {
    id: 'architect',
    name: 'Architecte & Designer',
    description: 'Template élégant et spacieux pour architectes et designers d\'intérieur, mettant en valeur vos projets et réalisations architecturales',
    category: 'Design',
    thumbnail: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600',
    data: {
      title: 'Portfolio Architecture',
      hero_data: {
        title: 'Créer des espaces qui inspirent.',
        subtitle: 'Architecte passionné par le design durable et les espaces qui améliorent la vie quotidienne.',
        ctaPrimary: 'Mes projets',
        ctaSecondary: 'Me contacter',
        bgImage: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Architecte & Designer d\'Intérieur',
        email: 'contact@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Architecte avec 10 ans d\'expérience, spécialisé dans le design résidentiel et commercial durable.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Architecture Résidentielle', desc: 'Conception de maisons modernes et durables', icon: 'ph-house' },
        { title: 'Design d\'Intérieur', desc: 'Aménagement d\'espaces fonctionnels et esthétiques', icon: 'ph-paint-brush' },
        { title: 'Rénovation', desc: 'Transformation de bâtiments existants avec respect du patrimoine', icon: 'ph-hammer' },
      ],
      skills: ['AutoCAD', 'SketchUp', 'Revit', '3D Rendering', 'Design Durable', 'Gestion de Projet', 'Permis de Construire'],
      projects: [
        {
          title: 'Villa Moderne',
          category: 'Résidentiel',
          img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600',
        },
        {
          title: 'Bureau Éco-responsable',
          category: 'Commercial',
          img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600',
        },
        {
          title: 'Appartement Loft',
          category: 'Rénovation',
          img: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=600',
        },
        {
          title: 'Restaurant Design',
          category: 'Commercial',
          img: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Architecte Principal',
          company: 'Studio Architecture',
          date: '2018 - Présent',
          desc: 'Direction de projets résidentiels et commerciaux, équipe de 8 personnes',
        },
        {
          role: 'Architecte Junior',
          company: 'Design Associates',
          date: '2014 - 2018',
          desc: 'Conception et suivi de projets résidentiels',
        },
      ],
      testimonials: [
        {
          name: 'Pierre Moreau',
          role: 'Client Résidentiel',
          text: 'Un travail remarquable ! Notre maison est exactement ce que nous avions imaginé. Professionnalisme et créativité au rendez-vous.',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400',
        },
        {
          name: 'Sophie Laurent',
          role: 'Directrice, Restaurant Le Jardin',
          text: 'La transformation de notre espace a dépassé nos attentes. Un design à la fois moderne et chaleureux.',
          avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400',
        },
      ],
      blog_posts: [
        {
          title: 'L\'architecture durable : tendances 2024',
          date: '12 Déc 2024',
          excerpt: 'Comment intégrer les principes du développement durable dans vos projets architecturaux...',
        },
      ],
      style_config: {
        primary: '#0891b2',
        fontBody: 'Manrope',
        fontHead: 'Playfair Display',
        radius: '0.5rem',
      },
      is_published: false,
    },
  },
  {
    id: 'writer',
    name: 'Écrivain & Rédacteur',
    description: 'Template littéraire et élégant pour écrivains, rédacteurs et créateurs de contenu, mettant en avant vos écrits et publications',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=600',
    data: {
      title: 'Portfolio Écrivain',
      hero_data: {
        title: 'Des mots qui résonnent, des histoires qui marquent.',
        subtitle: 'Écrivain et rédacteur passionné par la création de contenus engageants et mémorables.',
        ctaPrimary: 'Lire mes écrits',
        ctaSecondary: 'Collaborer',
        bgImage: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Écrivain & Rédacteur',
        email: 'contact@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Écrivain professionnel avec 7 ans d\'expérience dans la création de contenus littéraires, éditoriaux et marketing.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Rédaction Web', desc: 'Contenus optimisés SEO pour sites web et blogs', icon: 'ph-article' },
        { title: 'Écriture Créative', desc: 'Romans, nouvelles et scénarios sur mesure', icon: 'ph-pen-nib' },
        { title: 'Copywriting', desc: 'Textes publicitaires et marketing persuasifs', icon: 'ph-megaphone' },
      ],
      skills: ['Rédaction Web', 'SEO', 'Storytelling', 'Copywriting', 'Édition', 'Scénarisation', 'Traduction'],
      projects: [
        {
          title: 'Roman "Les Chemins Secrets"',
          category: 'Fiction',
          img: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=600',
        },
        {
          title: 'Blog Entreprise Tech',
          category: 'Rédaction Web',
          img: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=600',
        },
        {
          title: 'Campagne Publicitaire',
          category: 'Copywriting',
          img: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=600',
        },
        {
          title: 'Nouvelle "L\'Aube Nouvelle"',
          category: 'Fiction',
          img: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Rédacteur en Chef',
          company: 'Magazine Digital',
          date: '2020 - Présent',
          desc: 'Direction éditoriale et création de contenus pour une audience de 100K+ lecteurs',
        },
        {
          role: 'Rédacteur Freelance',
          company: 'Indépendant',
          date: '2017 - 2020',
          desc: 'Rédaction pour clients variés : startups, agences, médias',
        },
      ],
      testimonials: [
        {
          name: 'Marie Leclerc',
          role: 'Éditrice, Éditions Modernes',
          text: 'Un talent remarquable pour capturer l\'essence d\'une histoire. Ses textes touchent toujours juste.',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400',
        },
      ],
      blog_posts: [
        {
          title: 'L\'art de la rédaction web en 2024',
          date: '8 Déc 2024',
          excerpt: 'Les techniques essentielles pour créer du contenu web qui convertit et engage vos lecteurs...',
        },
        {
          title: 'Comment trouver votre voix d\'écrivain',
          date: '1 Déc 2024',
          excerpt: 'Développer un style unique et authentique dans votre écriture créative...',
        },
      ],
      style_config: {
        primary: '#7c3aed',
        fontBody: 'Manrope',
        fontHead: 'Playfair Display',
        radius: '0.75rem',
      },
      is_published: false,
    },
  },
  {
    id: 'consultant',
    name: 'Consultant & Coach',
    description: 'Template professionnel et inspirant pour consultants, coaches et formateurs, idéal pour présenter vos services et résultats',
    category: 'Business',
    thumbnail: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=600',
    data: {
      title: 'Portfolio Consultant',
      hero_data: {
        title: 'Accompagner votre transformation.',
        subtitle: 'Consultant et coach spécialisé dans le développement professionnel et la croissance personnelle.',
        ctaPrimary: 'Mes services',
        ctaSecondary: 'Réserver un appel',
        bgImage: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Consultant & Coach Professionnel',
        email: 'contact@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Consultant avec 12 ans d\'expérience, accompagnant dirigeants et équipes vers l\'excellence opérationnelle.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Coaching Exécutif', desc: 'Accompagnement personnalisé pour dirigeants et managers', icon: 'ph-user-circle' },
        { title: 'Transformation Organisationnelle', desc: 'Stratégies de changement et développement d\'équipes', icon: 'ph-users' },
        { title: 'Formation & Développement', desc: 'Programmes de formation sur-mesure pour entreprises', icon: 'ph-graduation-cap' },
      ],
      skills: ['Leadership', 'Stratégie', 'Gestion du Changement', 'Communication', 'Développement Personnel', 'Formation', 'Mentoring'],
      projects: [
        {
          title: 'Transformation Startup Tech',
          category: 'Consulting',
          img: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=600',
        },
        {
          title: 'Programme Leadership',
          category: 'Formation',
          img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=600',
        },
        {
          title: 'Coaching Équipe Commerciale',
          category: 'Coaching',
          img: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Consultant Senior',
          company: 'Consulting Partners',
          date: '2019 - Présent',
          desc: 'Accompagnement de PME et grandes entreprises dans leur transformation',
        },
        {
          role: 'Coach Professionnel',
          company: 'Leadership Academy',
          date: '2012 - 2019',
          desc: 'Formation et coaching de managers et dirigeants',
        },
      ],
      testimonials: [
        {
          name: 'Jean Dupont',
          role: 'CEO, InnovateCorp',
          text: 'Un accompagnement exceptionnel qui a transformé notre organisation. Résultats mesurables et équipe plus performante.',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400',
        },
        {
          name: 'Claire Martin',
          role: 'DRH, TechGroup',
          text: 'Ses formations sont toujours un succès. Approche pratique et résultats concrets pour nos équipes.',
          avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400',
        },
      ],
      blog_posts: [
        {
          title: '5 clés pour développer votre leadership',
          date: '15 Déc 2024',
          excerpt: 'Les compétences essentielles pour devenir un leader efficace et inspirant...',
        },
      ],
      style_config: {
        primary: '#ea580c',
        fontBody: 'Manrope',
        fontHead: 'Playfair Display',
        radius: '0.75rem',
      },
      is_published: false,
    },
  },
  {
    id: 'artist',
    name: 'Artiste & Illustrateur',
    description: 'Template créatif et coloré pour artistes et illustrateurs, parfait pour exposer votre galerie d\'œuvres et votre univers artistique',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?q=80&w=600',
    data: {
      title: 'Portfolio Artiste',
      hero_data: {
        title: 'Créer. Inspirer. Émouvoir.',
        subtitle: 'Artiste et illustrateur passionné par la création visuelle et l\'expression artistique contemporaine.',
        ctaPrimary: 'Voir mes œuvres',
        ctaSecondary: 'Me contacter',
        bgImage: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Artiste & Illustrateur',
        email: 'contact@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Artiste multidisciplinaire avec 8 ans d\'expérience, spécialisé en illustration digitale et peinture contemporaine.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Illustration Digitale', desc: 'Créations sur-mesure pour éditeurs et marques', icon: 'ph-paint-brush' },
        { title: 'Peinture Contemporaine', desc: 'Œuvres originales et commandes personnalisées', icon: 'ph-palette' },
        { title: 'Design Graphique', desc: 'Identité visuelle et direction artistique', icon: 'ph-image' },
      ],
      skills: ['Illustration', 'Peinture', 'Digital Art', 'Procreate', 'Photoshop', 'Design Graphique', 'Direction Artistique'],
      projects: [
        {
          title: 'Série "Rêves Urbains"',
          category: 'Illustration',
          img: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?q=80&w=600',
        },
        {
          title: 'Collection "Nature Sauvage"',
          category: 'Peinture',
          img: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?q=80&w=600',
        },
        {
          title: 'Illustrations Éditoriales',
          category: 'Illustration',
          img: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=600',
        },
        {
          title: 'Identité Visuelle Marque',
          category: 'Design',
          img: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?q=80&w=600',
        },
        {
          title: 'Portraits Numériques',
          category: 'Illustration',
          img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Artiste Indépendant',
          company: 'Freelance',
          date: '2016 - Présent',
          desc: 'Création d\'œuvres originales et collaborations avec éditeurs et marques',
        },
      ],
      testimonials: [
        {
          name: 'Émilie Rousseau',
          role: 'Éditrice, Éditions Art',
          text: 'Un talent exceptionnel ! Ses illustrations apportent une dimension unique à nos publications.',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400',
        },
        {
          name: 'Marc Lefebvre',
          role: 'Directeur Artistique, BrandStudio',
          text: 'Créativité et professionnalisme au rendez-vous. Un partenaire de confiance pour nos projets.',
          avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400',
        },
      ],
      blog_posts: [
        {
          title: 'Mon processus créatif en illustration',
          date: '3 Déc 2024',
          excerpt: 'Comment je transforme une idée en œuvre d\'art, de la conception à la réalisation finale...',
        },
      ],
      style_config: {
        primary: '#ec4899',
        fontBody: 'Manrope',
        fontHead: 'Playfair Display',
        radius: '1rem',
      },
      is_published: false,
    },
  },
  {
    id: 'entrepreneur',
    name: 'Entrepreneur & Startup',
    description: 'Template dynamique et moderne pour entrepreneurs et fondateurs de startups, mettant en avant votre vision et vos réalisations',
    category: 'Business',
    thumbnail: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=600',
    data: {
      title: 'Portfolio Entrepreneur',
      hero_data: {
        title: 'Transformer les idées en réalité.',
        subtitle: 'Entrepreneur passionné par l\'innovation et la création de solutions qui changent le monde.',
        ctaPrimary: 'Découvrir mes projets',
        ctaSecondary: 'Me contacter',
        bgImage: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Entrepreneur & Fondateur',
        email: 'contact@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Entrepreneur en série avec 10 ans d\'expérience, fondateur de plusieurs startups technologiques à succès.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Stratégie Startup', desc: 'Accompagnement dans le lancement et le développement', icon: 'ph-rocket' },
        { title: 'Levée de Fonds', desc: 'Préparation et présentation aux investisseurs', icon: 'ph-chart-line-up' },
        { title: 'Mentoring', desc: 'Conseil et accompagnement pour entrepreneurs', icon: 'ph-lightbulb' },
      ],
      skills: ['Stratégie', 'Financement', 'Product Management', 'Marketing', 'Leadership', 'Innovation', 'Scaling'],
      projects: [
        {
          title: 'StartupTech - Plateforme SaaS',
          category: 'Startup',
          img: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=600',
        },
        {
          title: 'EcoApp - Application Mobile',
          category: 'Mobile',
          img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=600',
        },
        {
          title: 'InnovateLab - Incubateur',
          category: 'Écosystème',
          img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Fondateur & CEO',
          company: 'StartupTech',
          date: '2020 - Présent',
          desc: 'Fondation et croissance d\'une startup SaaS, levée de 2M€, équipe de 15 personnes',
        },
        {
          role: 'Co-fondateur',
          company: 'EcoApp',
          date: '2017 - 2020',
          desc: 'Création d\'une app mobile écologique, 100K+ utilisateurs, acquisition réussie',
        },
      ],
      testimonials: [
        {
          name: 'Sophie Bernard',
          role: 'Investisseur, Venture Capital',
          text: 'Un entrepreneur visionnaire avec une capacité remarquable à exécuter et transformer les idées en succès.',
          avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400',
        },
        {
          name: 'Thomas Moreau',
          role: 'Co-fondateur, PartnerStartup',
          text: 'Un partenaire exceptionnel. Sa vision stratégique et son leadership ont été essentiels à notre succès.',
          avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400',
        },
      ],
      blog_posts: [
        {
          title: 'Les 10 erreurs à éviter lors du lancement d\'une startup',
          date: '18 Déc 2024',
          excerpt: 'Les pièges courants que j\'ai rencontrés et comment les éviter pour maximiser vos chances de succès...',
        },
        {
          title: 'Comment lever des fonds en 2024',
          date: '10 Déc 2024',
          excerpt: 'Guide pratique pour préparer votre levée de fonds et convaincre les investisseurs...',
        },
      ],
      style_config: {
        primary: '#f59e0b',
        fontBody: 'Manrope',
        fontHead: 'Playfair Display',
        radius: '0.75rem',
      },
      is_published: false,
    },
  },
  {
    id: 'videographer',
    name: 'Vidéaste & Motion Designer',
    description: 'Template cinématique et dynamique pour vidéastes et motion designers, mettant en valeur vos créations vidéo',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=600',
    data: {
      title: 'Portfolio Vidéo',
      hero_data: {
        title: 'Raconter des histoires en mouvement.',
        subtitle: 'Vidéaste et motion designer créant des contenus visuels captivants et mémorables.',
        ctaPrimary: 'Voir mes vidéos',
        ctaSecondary: 'Collaborer',
        bgImage: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Vidéaste & Motion Designer',
        email: 'contact@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Créateur vidéo avec 6 ans d\'expérience, spécialisé dans la production vidéo corporate et le motion design.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Production Vidéo', desc: 'Tournage et montage professionnel pour tous types de projets', icon: 'ph-video-camera' },
        { title: 'Motion Design', desc: 'Animations graphiques et effets visuels sur-mesure', icon: 'ph-film-strip' },
        { title: 'Post-Production', desc: 'Étalonnage, montage et effets spéciaux avancés', icon: 'ph-scissors' },
      ],
      skills: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Cinema 4D', 'Color Grading', 'Motion Graphics', 'Drone'],
      projects: [
        {
          title: 'Campagne Publicitaire',
          category: 'Commercial',
          img: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=600',
        },
        {
          title: 'Documentaire Entreprise',
          category: 'Corporate',
          img: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=600',
        },
        {
          title: 'Motion Design Brand',
          category: 'Animation',
          img: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=600',
        },
        {
          title: 'Clip Musical',
          category: 'Musique',
          img: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Vidéaste Senior',
          company: 'Production Studio',
          date: '2020 - Présent',
          desc: 'Direction créative sur des projets vidéo pour grandes marques',
        },
      ],
      testimonials: [
        {
          name: 'Julie Martin',
          role: 'Directrice Marketing, BrandCo',
          text: 'Des vidéos exceptionnelles qui ont considérablement augmenté notre engagement. Un talent rare !',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400',
        },
      ],
      blog_posts: [],
      style_config: {
        primary: '#ef4444',
        fontBody: 'Manrope',
        fontHead: 'Inter',
        radius: '1rem',
      },
      is_published: false,
    },
  },
  {
    id: 'content-creator',
    name: 'Créateur de Contenu',
    description: 'Template vibrant et engageant pour créateurs de contenu, influenceurs et créateurs digitaux',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=600',
    data: {
      title: 'Portfolio Créateur',
      hero_data: {
        title: 'Créer. Partager. Inspirer.',
        subtitle: 'Créateur de contenu passionné par le storytelling et l\'engagement communautaire.',
        ctaPrimary: 'Voir mon contenu',
        ctaSecondary: 'Me suivre',
        bgImage: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Créateur de Contenu',
        email: 'contact@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Créateur de contenu avec une communauté de 50K+ followers, spécialisé dans le lifestyle et le développement personnel.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Contenu Social Media', desc: 'Création de contenu pour Instagram, TikTok, YouTube', icon: 'ph-instagram-logo' },
        { title: 'Partenariats', desc: 'Collaborations avec marques et campagnes sponsorisées', icon: 'ph-handshake' },
        { title: 'Consulting', desc: 'Stratégie de contenu et développement de communauté', icon: 'ph-lightbulb' },
      ],
      skills: ['Storytelling', 'Vidéo', 'Photographie', 'Édition', 'Community Management', 'Branding', 'Influence'],
      projects: [
        {
          title: 'Série Lifestyle',
          category: 'Contenu',
          img: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=600',
        },
        {
          title: 'Campagne Partenariat',
          category: 'Branding',
          img: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?q=80&w=600',
        },
        {
          title: 'Podcast "Inspire"',
          category: 'Audio',
          img: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Créateur Indépendant',
          company: 'Freelance',
          date: '2019 - Présent',
          desc: 'Création de contenu pour une communauté de 50K+ followers',
        },
      ],
      testimonials: [
        {
          name: 'Marc Dubois',
          role: 'Brand Manager, FashionBrand',
          text: 'Une collaboration exceptionnelle ! Son contenu authentique a généré un engagement remarquable.',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400',
        },
      ],
      blog_posts: [
        {
          title: 'Comment développer sa communauté sur les réseaux sociaux',
          date: '20 Déc 2024',
          excerpt: 'Les stratégies qui fonctionnent pour créer et engager une communauté authentique...',
        },
      ],
      style_config: {
        primary: '#f97316',
        fontBody: 'Manrope',
        fontHead: 'Inter',
        radius: '1rem',
      },
      is_published: false,
    },
  },
  {
    id: 'product-designer',
    name: 'Product Designer',
    description: 'Template moderne et fonctionnel pour product designers, mettant en avant votre processus de design et vos produits',
    category: 'Design',
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=600',
    data: {
      title: 'Portfolio Product Design',
      hero_data: {
        title: 'Designer de produits qui ont un impact.',
        subtitle: 'Product Designer passionné par la création d\'expériences utilisateur exceptionnelles.',
        ctaPrimary: 'Mes produits',
        ctaSecondary: 'Mon processus',
        bgImage: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Product Designer',
        email: 'contact@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Product Designer avec 7 ans d\'expérience dans la conception de produits digitaux innovants.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Design de Produit', desc: 'Conception de produits digitaux de A à Z', icon: 'ph-devices' },
        { title: 'User Research', desc: 'Recherche utilisateur et tests d\'utilisabilité', icon: 'ph-magnifying-glass' },
        { title: 'Prototypage', desc: 'Prototypes interactifs haute fidélité', icon: 'ph-selection' },
      ],
      skills: ['Figma', 'Sketch', 'Principle', 'User Research', 'Prototyping', 'Design Systems', 'UX Writing'],
      projects: [
        {
          title: 'App Mobile Fintech',
          category: 'Mobile',
          img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600',
        },
        {
          title: 'Dashboard SaaS',
          category: 'Web',
          img: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=600',
        },
        {
          title: 'Design System',
          category: 'System',
          img: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Senior Product Designer',
          company: 'Tech Company',
          date: '2021 - Présent',
          desc: 'Design de produits utilisés par des millions d\'utilisateurs',
        },
      ],
      testimonials: [
        {
          name: 'Sarah Chen',
          role: 'CPO, StartupX',
          text: 'Un designer exceptionnel qui comprend parfaitement les besoins utilisateurs. Ses produits sont toujours intuitifs.',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400',
        },
      ],
      blog_posts: [],
      style_config: {
        primary: '#06b6d4',
        fontBody: 'Manrope',
        fontHead: 'Inter',
        radius: '0.75rem',
      },
      is_published: false,
    },
  },
  {
    id: 'cyber-tech',
    name: 'Cyber Tech - Digital Pulse',
    description: 'Template futuriste ultra-moderne avec animations avancées, effets cyber et esthétique high-tech. Parfait pour développeurs et tech leaders',
    category: 'Tech',
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=600',
    data: {
      title: 'Cyber Tech Portfolio',
      hero_data: {
        title: 'Building The Future. One Line At A Time.',
        subtitle: 'Full-Stack Engineer specialized in AI, Blockchain & Cloud Architecture. Transform complex problems into elegant solutions.',
        ctaPrimary: 'Explore Projects',
        ctaSecondary: 'Connect',
        bgImage: 'https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?q=80&w=2000',
      },
      profile_data: {
        name: 'Your Name',
        role: 'Lead Software Architect',
        email: 'contact@example.com',
        phone: '+1 (555) 000-0000',
        bio: 'Pioneering the next generation of distributed systems with 8+ years of experience in cutting-edge technologies. Passionate about AI, blockchain, and building products that scale to millions of users.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'AI & Machine Learning', desc: 'Neural networks, deep learning models, and intelligent automation systems', icon: 'ph-cpu' },
        { title: 'Blockchain Development', desc: 'Smart contracts, DeFi protocols, and decentralized applications', icon: 'ph-network' },
        { title: 'Cloud Architecture', desc: 'Scalable microservices, serverless architecture on AWS/Azure/GCP', icon: 'ph-cloud-arrow-up' },
        { title: 'DevOps & CI/CD', desc: 'Kubernetes, Docker, infrastructure as code, automated pipelines', icon: 'ph-infinity' },
        { title: 'Web3 Integration', desc: 'Cryptocurrency wallets, NFT platforms, decentralized storage', icon: 'ph-wallet' },
        { title: 'Performance Optimization', desc: 'System profiling, caching strategies, database tuning', icon: 'ph-lightning' },
      ],
      skills: [
        'Python', 'TypeScript', 'Rust', 'Go', 'Solidity',
        'React', 'Next.js', 'TensorFlow', 'PyTorch',
        'Kubernetes', 'Docker', 'AWS', 'Terraform',
        'PostgreSQL', 'Redis', 'MongoDB', 'GraphQL'
      ],
      projects: [
        {
          title: 'DeFi Trading Platform',
          category: 'Blockchain',
          img: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=600',
        },
        {
          title: 'AI-Powered Analytics Dashboard',
          category: 'Machine Learning',
          img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600',
        },
        {
          title: 'Cloud-Native Microservices',
          category: 'Cloud Architecture',
          img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=600',
        },
        {
          title: 'NFT Marketplace',
          category: 'Web3',
          img: 'https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?q=80&w=600',
        },
        {
          title: 'Real-Time Data Processing Engine',
          category: 'Backend',
          img: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=600',
        },
        {
          title: 'Neural Network Image Recognition',
          category: 'AI/ML',
          img: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Lead Software Architect',
          company: 'TechCorp AI',
          date: '2021 - Present',
          desc: 'Leading architecture and development of AI-powered SaaS platform serving 1M+ users. Built scalable microservices infrastructure on Kubernetes.',
        },
        {
          role: 'Senior Blockchain Engineer',
          company: 'CryptoFinance',
          date: '2019 - 2021',
          desc: 'Developed DeFi protocols and smart contracts handling $50M+ in transactions. Implemented security audits and gas optimization.',
        },
        {
          role: 'Full-Stack Engineer',
          company: 'CloudTech Startup',
          date: '2016 - 2019',
          desc: 'Built cloud-native applications using React, Node.js, and AWS. Designed CI/CD pipelines reducing deployment time by 70%.',
        },
      ],
      testimonials: [
        {
          name: 'Dr. Sarah Chen',
          role: 'CTO, TechCorp AI',
          text: 'Exceptional technical leadership and vision. Transformed our infrastructure to handle exponential growth while maintaining 99.99% uptime.',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400',
        },
        {
          name: 'Marcus Johnson',
          role: 'CEO, CryptoFinance',
          text: 'Brilliant blockchain architect who delivered secure, innovative solutions. His code has processed billions in transactions flawlessly.',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400',
        },
      ],
      blog_posts: [
        {
          title: 'The Future of Decentralized Finance: Trends for 2025',
          date: '15 Dec 2024',
          excerpt: 'Exploring the cutting-edge innovations shaping the next generation of blockchain-based financial systems...',
        },
        {
          title: 'Building Scalable AI Systems: Lessons from Production',
          date: '8 Dec 2024',
          excerpt: 'Deep dive into architecture patterns for deploying machine learning models at scale...',
        },
      ],
      style_config: {
        primary: '#3b82f6',
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '0.5rem',
      },
      is_published: false,
    },
  },
  {
    id: 'neon-creative',
    name: 'Neon Creative - Digital Designer',
    description: 'Template créatif néon avec effets holographiques, animations fluides et design futuriste. Idéal pour designers et créatifs digitaux',
    category: 'Design',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600',
    data: {
      title: 'Neon Creative Studio',
      hero_data: {
        title: 'Design Beyond Imagination',
        subtitle: 'Award-winning digital designer crafting immersive experiences that blend art and technology. Where pixels meet perfection.',
        ctaPrimary: 'View Portfolio',
        ctaSecondary: 'Start Project',
        bgImage: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?q=80&w=2000',
      },
      profile_data: {
        name: 'Your Name',
        role: 'Digital Experience Designer',
        email: 'hello@example.com',
        phone: '+1 (555) 000-0000',
        bio: 'Multidisciplinary designer with 10+ years creating cutting-edge digital experiences for Fortune 500 brands. Specializing in UI/UX, motion design, and 3D visualization.',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'UI/UX Design', desc: 'Interfaces that captivate users and drive conversions', icon: 'ph-figma-logo' },
        { title: 'Motion Design', desc: 'Fluid animations and micro-interactions that bring brands to life', icon: 'ph-film-strip' },
        { title: '3D Visualization', desc: 'Photorealistic renders and immersive 3D experiences', icon: 'ph-cube' },
        { title: 'Brand Identity', desc: 'Complete visual systems that tell your story', icon: 'ph-palette' },
        { title: 'AR/VR Experiences', desc: 'Next-gen immersive experiences for web and mobile', icon: 'ph-device-mobile' },
        { title: 'Design Systems', desc: 'Scalable component libraries and style guides', icon: 'ph-git-branch' },
      ],
      skills: [
        'Figma', 'Adobe Creative Suite', 'Sketch', 'Blender',
        'After Effects', 'Cinema 4D', 'Spline', 'Framer',
        'Protopie', 'Principle', 'WebGL', 'Three.js'
      ],
      projects: [
        {
          title: 'Metaverse Shopping Experience',
          category: '3D/VR',
          img: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=600',
        },
        {
          title: 'Fintech App Redesign',
          category: 'UI/UX',
          img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600',
        },
        {
          title: 'Luxury Brand Motion Graphics',
          category: 'Motion Design',
          img: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=600',
        },
        {
          title: 'AI Assistant Interface',
          category: 'UI/UX',
          img: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=600',
        },
        {
          title: 'E-commerce Platform Design System',
          category: 'Design System',
          img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600',
        },
        {
          title: 'Interactive Product Configurator',
          category: '3D/WebGL',
          img: 'https://images.unsplash.com/photo-1634170380000-b6065751d7f2?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Lead Product Designer',
          company: 'Digital Futures Inc',
          date: '2020 - Present',
          desc: 'Leading design for next-gen AR/VR products. Established design system used by 100+ designers across 5 product teams.',
        },
        {
          role: 'Senior UI/UX Designer',
          company: 'Creative Agency',
          date: '2017 - 2020',
          desc: 'Created award-winning digital experiences for luxury brands including Tesla, Nike, and Apple.',
        },
      ],
      testimonials: [
        {
          name: 'Emma Williams',
          role: 'VP of Product, Digital Futures',
          text: 'Visionary designer who consistently pushes boundaries. The interfaces she creates are not just beautiful—they\'re revolutionary.',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400',
        },
        {
          name: 'James Rodriguez',
          role: 'Creative Director, Luxury Brand',
          text: 'Transformed our digital presence completely. Her attention to detail and innovative approach exceeded all expectations.',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400',
        },
      ],
      blog_posts: [
        {
          title: 'The Rise of Neumorphism in Modern UI Design',
          date: '12 Dec 2024',
          excerpt: 'Exploring the latest trend in interface design and how to implement it effectively...',
        },
        {
          title: 'Creating Immersive AR Experiences for the Web',
          date: '5 Dec 2024',
          excerpt: 'A practical guide to building WebXR experiences using Three.js and modern web technologies...',
        },
      ],
      style_config: {
        primary: '#ec4899',
        fontBody: 'Inter',
        fontHead: 'Space Grotesk',
        radius: '1rem',
      },
      is_published: false,
    },
  },
  {
    id: 'quantum-business',
    name: 'Quantum Business - Executive',
    description: 'Template business premium avec design sophistiqué et animations élégantes. Pour executives, entrepreneurs et business leaders',
    category: 'Business',
    thumbnail: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=600',
    data: {
      title: 'Executive Portfolio',
      hero_data: {
        title: 'Driving Innovation. Delivering Results.',
        subtitle: 'Strategic business leader with proven track record of scaling companies from startup to exit. Expert in digital transformation and growth strategies.',
        ctaPrimary: 'View Case Studies',
        ctaSecondary: 'Book Consultation',
        bgImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000',
      },
      profile_data: {
        name: 'Your Name',
        role: 'CEO & Strategic Advisor',
        email: 'contact@example.com',
        phone: '+1 (555) 000-0000',
        bio: 'Visionary executive with 15+ years building and scaling tech companies. 3 successful exits, $500M+ in revenue generated. Currently advising Fortune 500 companies on digital transformation.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Strategic Consulting', desc: 'Digital transformation roadmaps and growth strategies', icon: 'ph-target' },
        { title: 'Executive Coaching', desc: 'Leadership development for C-suite executives', icon: 'ph-graduation-cap' },
        { title: 'M&A Advisory', desc: 'Due diligence and integration planning', icon: 'ph-handshake' },
        { title: 'Board Advisory', desc: 'Strategic guidance for boards and investors', icon: 'ph-users-three' },
        { title: 'Fundraising Support', desc: 'Pitch development and investor introductions', icon: 'ph-currency-dollar' },
        { title: 'Scaling Operations', desc: 'Building systems for sustainable growth', icon: 'ph-chart-line-up' },
      ],
      skills: [
        'Strategic Planning', 'Digital Transformation', 'P&L Management',
        'Fundraising', 'M&A', 'Team Building',
        'Product Strategy', 'Growth Hacking', 'Change Management'
      ],
      projects: [
        {
          title: 'SaaS Unicorn - Series C to Exit',
          category: 'Exit Success',
          img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600',
        },
        {
          title: 'Fortune 500 Digital Transformation',
          category: 'Consulting',
          img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600',
        },
        {
          title: 'E-commerce Platform - 0 to $100M ARR',
          category: 'Growth',
          img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600',
        },
        {
          title: 'Fintech Startup Acquisition',
          category: 'M&A',
          img: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'CEO & Co-Founder',
          company: 'TechVentures Inc',
          date: '2018 - 2023',
          desc: 'Built and scaled B2B SaaS platform from idea to $150M acquisition. Led team of 200+, raised $50M in funding.',
        },
        {
          role: 'VP of Growth',
          company: 'ScaleUp Corp',
          date: '2015 - 2018',
          desc: 'Drove 10x revenue growth ($10M to $100M ARR) through data-driven strategies and team expansion.',
        },
        {
          role: 'Strategy Consultant',
          company: 'McKinsey & Company',
          date: '2010 - 2015',
          desc: 'Advised Fortune 500 clients on digital transformation, M&A, and operational excellence.',
        },
      ],
      testimonials: [
        {
          name: 'Michael Chen',
          role: 'Board Member, Venture Capital Firm',
          text: 'One of the most strategic minds I\'ve worked with. His ability to see around corners and execute flawlessly is unmatched.',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400',
        },
        {
          name: 'Jennifer Lee',
          role: 'CEO, Portfolio Company',
          text: 'His guidance was instrumental in our successful exit. A true partner who goes above and beyond.',
          avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400',
        },
      ],
      blog_posts: [
        {
          title: 'The Roadmap to a Successful Tech Exit',
          date: '18 Dec 2024',
          excerpt: 'Lessons learned from building and selling three technology companies...',
        },
        {
          title: 'Digital Transformation: Beyond the Buzzword',
          date: '10 Dec 2024',
          excerpt: 'A practical framework for driving real change in established organizations...',
        },
      ],
      style_config: {
        primary: '#0891b2',
        fontBody: 'Inter',
        fontHead: 'Playfair Display',
        radius: '0.5rem',
      },
      is_published: false,
    },
  },
  {
    id: 'biomedical-pulse',
    name: 'Biomedical Pulse - Healthcare Tech',
    description: 'Template médical futuriste avec thème heartbeat/pulse, parfait pour professionnels de santé tech, chercheurs médicaux et biotech',
    category: 'Tech',
    thumbnail: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=600',
    data: {
      title: 'Healthcare Innovation',
      hero_data: {
        title: 'Revolutionizing Healthcare Through Technology',
        subtitle: 'Biomedical engineer and healthtech innovator developing AI-powered solutions for better patient outcomes. The pulse of medical innovation.',
        ctaPrimary: 'Explore Solutions',
        ctaSecondary: 'Collaborate',
        bgImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2000',
      },
      profile_data: {
        name: 'Your Name',
        role: 'Biomedical Engineer & HealthTech Innovator',
        email: 'contact@example.com',
        phone: '+1 (555) 000-0000',
        bio: 'PhD in Biomedical Engineering with 12+ years developing cutting-edge medical devices and AI diagnostic systems. Published researcher with 50+ peer-reviewed papers and 8 patents.',
        avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'AI Diagnostics', desc: 'Machine learning models for early disease detection', icon: 'ph-heartbeat' },
        { title: 'Medical Device Development', desc: 'FDA-compliant wearables and monitoring systems', icon: 'ph-device-mobile' },
        { title: 'Clinical Data Analysis', desc: 'Big data analytics for clinical trials and research', icon: 'ph-chart-line' },
        { title: 'Telemedicine Solutions', desc: 'Secure platforms for remote patient care', icon: 'ph-video-camera' },
        { title: 'Genomics & Personalized Medicine', desc: 'DNA sequencing and precision treatment plans', icon: 'ph-dna' },
        { title: 'Healthcare Blockchain', desc: 'Secure health record management on blockchain', icon: 'ph-lock-key' },
      ],
      skills: [
        'Biomedical Engineering', 'Machine Learning', 'Python', 'TensorFlow',
        'Medical Imaging', 'Signal Processing', 'FDA Regulations',
        'Clinical Trials', 'HIPAA Compliance', 'Medical Devices',
        'IoT', 'Genomics', 'Bioinformatics'
      ],
      projects: [
        {
          title: 'AI-Powered ECG Analysis System',
          category: 'Medical AI',
          img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=600',
        },
        {
          title: 'Wearable Glucose Monitor',
          category: 'Medical Device',
          img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=600',
        },
        {
          title: 'Cancer Detection ML Model',
          category: 'Diagnostics',
          img: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=600',
        },
        {
          title: 'Telemedicine Platform',
          category: 'Healthcare Software',
          img: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?q=80&w=600',
        },
        {
          title: 'Genomic Analysis Pipeline',
          category: 'Bioinformatics',
          img: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=600',
        },
        {
          title: 'Remote Patient Monitoring',
          category: 'IoT',
          img: 'https://images.unsplash.com/photo-1576091160501-bbe57469278e?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Chief Technology Officer',
          company: 'MedTech Innovations',
          date: '2020 - Present',
          desc: 'Leading development of FDA-approved AI diagnostic platform serving 500+ hospitals. $30M Series B raised.',
        },
        {
          role: 'Senior Biomedical Engineer',
          company: 'Healthcare Robotics Corp',
          date: '2016 - 2020',
          desc: 'Developed surgical robotics systems with 99.9% precision. Published 15 papers in Nature and IEEE journals.',
        },
        {
          role: 'Research Scientist',
          company: 'Johns Hopkins Medical Center',
          date: '2012 - 2016',
          desc: 'PhD research on neural interfaces and brain-computer interaction. 3 patents filed.',
        },
      ],
      testimonials: [
        {
          name: 'Dr. Robert Martinez',
          role: 'Chief of Cardiology, Memorial Hospital',
          text: 'The AI diagnostic system has transformed our ability to detect heart conditions early. Lives are being saved.',
          avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=400',
        },
        {
          name: 'Dr. Lisa Chen',
          role: 'Director of Research, Cancer Institute',
          text: 'Groundbreaking work in machine learning for oncology. The detection accuracy is unprecedented.',
          avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=400',
        },
      ],
      blog_posts: [
        {
          title: 'The Future of AI in Medical Diagnostics',
          date: '20 Dec 2024',
          excerpt: 'How machine learning is revolutionizing early disease detection and improving patient outcomes...',
        },
        {
          title: 'Building FDA-Compliant Medical Devices: A Technical Guide',
          date: '14 Dec 2024',
          excerpt: 'Navigating the regulatory landscape for medical device development...',
        },
      ],
      style_config: {
        primary: '#ef4444',
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '0.75rem',
      },
      is_published: false,
    },
  },

  // Web Developer - Digital Pulse
  {
    id: 'web-dev-pulse',
    name: 'Web Developer - Digital Pulse',
    description: 'Template futuriste pour développeurs web avec animations high-tech et design moderne',
    category: 'Tech',
    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600',
    data: {
      title: 'Web Developer Portfolio',
      hero_data: {
        title: 'Construire le web de demain',
        subtitle: 'Développeur Web spécialisé en applications modernes, interfaces interactives et expériences utilisateur exceptionnelles.',
        ctaPrimary: 'Voir mes créations',
        ctaSecondary: 'Contactez-moi',
        bgImage: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Web Developer',
        email: 'dev@exemple.com',
        phone: '+33 6 XX XX XX XX',
        bio: 'Développeur web passionné par les technologies modernes, l\'innovation et la création d\'expériences digitales mémorables.',
        avatar: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Frontend Development', desc: 'React, Vue.js, Next.js - Interfaces modernes et performantes', icon: 'ph-browser' },
        { title: 'UI/UX Design', desc: 'Design d\'interfaces intuitives et expériences utilisateur fluides', icon: 'ph-figma-logo' },
        { title: 'Web Performance', desc: 'Optimisation et amélioration des performances web', icon: 'ph-gauge' },
        { title: 'Responsive Design', desc: 'Sites adaptatifs pour tous les appareils', icon: 'ph-devices' },
        { title: 'API Integration', desc: 'Connexion avec services tiers et APIs REST/GraphQL', icon: 'ph-plug' },
        { title: 'SEO Optimization', desc: 'Référencement naturel et optimisation pour les moteurs de recherche', icon: 'ph-chart-line-up' },
      ],
      skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'JavaScript', 'HTML5', 'CSS3', 'Webpack', 'Git', 'Figma'],
      projects: [
        {
          title: 'E-Commerce Platform',
          category: 'Full-Stack Web',
          img: 'https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=600',
        },
        {
          title: 'Social Media Dashboard',
          category: 'Frontend',
          img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600',
        },
        {
          title: 'Portfolio Builder',
          category: 'SaaS Application',
          img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=600',
        },
        {
          title: 'Booking System',
          category: 'Web Application',
          img: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=600',
        },
        {
          title: 'Real-time Chat',
          category: 'WebSockets',
          img: 'https://images.unsplash.com/photo-1611606063065-ee7946f0787a?q=80&w=600',
        },
        {
          title: 'Analytics Dashboard',
          category: 'Data Visualization',
          img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Senior Web Developer',
          company: 'Tech Company',
          date: '2022 - Présent',
          desc: 'Développement d\'applications web complexes et gestion d\'équipe',
        },
        {
          role: 'Frontend Developer',
          company: 'Digital Agency',
          date: '2020 - 2022',
          desc: 'Création d\'interfaces modernes pour des clients variés',
        },
        {
          role: 'Junior Developer',
          company: 'Startup',
          date: '2018 - 2020',
          desc: 'Apprentissage et développement de fonctionnalités web',
        },
      ],
      testimonials: [
        {
          name: 'Marie Dubois',
          role: 'CEO, TechStart',
          text: 'Un développeur exceptionnel qui a transformé notre vision en une application performante et élégante.',
          avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400',
        },
        {
          name: 'Thomas Martin',
          role: 'CTO, InnovLab',
          text: 'Expertise technique remarquable et grande capacité à résoudre des problèmes complexes.',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400',
        },
      ],
      blog_posts: [
        {
          title: 'Les meilleures pratiques React en 2024',
          date: '15 Déc 2024',
          excerpt: 'Découvrez les patterns et techniques essentiels pour développer avec React...',
        },
        {
          title: 'Performance web : Guide complet',
          date: '10 Déc 2024',
          excerpt: 'Optimisez votre site pour des temps de chargement ultra-rapides...',
        },
      ],
      style_config: {
        primary: '#0ea5e9',
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '1rem',
      },
      is_published: false,
    },
  },

  // Mobile Developer - Digital Pulse
  {
    id: 'mobile-dev-pulse',
    name: 'Mobile Developer - Digital Pulse',
    description: 'Template high-tech pour développeurs d\'applications mobiles iOS et Android',
    category: 'Tech',
    thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=600',
    data: {
      title: 'Mobile Developer Portfolio',
      hero_data: {
        title: 'Créer des apps mobiles innovantes',
        subtitle: 'Développeur Mobile expert en React Native, Flutter et développement natif. Je crée des applications performantes et intuitives.',
        ctaPrimary: 'Mes applications',
        ctaSecondary: 'Discutons',
        bgImage: 'https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Mobile Developer',
        email: 'mobile@exemple.com',
        phone: '+33 6 XX XX XX XX',
        bio: 'Développeur mobile passionné avec une expertise en React Native et Flutter. Je transforme vos idées en applications mobiles exceptionnelles.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'React Native', desc: 'Applications iOS et Android avec React Native', icon: 'ph-device-mobile' },
        { title: 'Flutter', desc: 'Développement cross-platform avec Flutter', icon: 'ph-butterfly' },
        { title: 'iOS Development', desc: 'Applications natives iOS avec Swift', icon: 'ph-apple-logo' },
        { title: 'Android Development', desc: 'Applications natives Android avec Kotlin', icon: 'ph-android-logo' },
        { title: 'App Store Optimization', desc: 'Optimisation pour les stores iOS et Android', icon: 'ph-storefront' },
        { title: 'Mobile UX', desc: 'Design d\'expériences mobiles fluides', icon: 'ph-hand-pointing' },
      ],
      skills: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'Redux', 'TypeScript', 'Xcode', 'Android Studio', 'REST API'],
      projects: [
        {
          title: 'Fitness Tracker App',
          category: 'Health & Fitness',
          img: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=600',
        },
        {
          title: 'Food Delivery App',
          category: 'E-Commerce',
          img: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?q=80&w=600',
        },
        {
          title: 'Social Network',
          category: 'Social Media',
          img: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=600',
        },
        {
          title: 'Banking App',
          category: 'FinTech',
          img: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=600',
        },
        {
          title: 'Travel Planner',
          category: 'Travel & Tourism',
          img: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=600',
        },
        {
          title: 'Music Streaming',
          category: 'Entertainment',
          img: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Senior Mobile Developer',
          company: 'App Studio',
          date: '2021 - Présent',
          desc: 'Lead développeur sur plusieurs apps à succès',
        },
        {
          role: 'React Native Developer',
          company: 'Tech Startup',
          date: '2019 - 2021',
          desc: 'Développement d\'applications cross-platform',
        },
        {
          role: 'iOS Developer',
          company: 'Digital Agency',
          date: '2017 - 2019',
          desc: 'Création d\'applications natives iOS',
        },
      ],
      testimonials: [
        {
          name: 'Sophie Laurent',
          role: 'Product Manager, AppCo',
          text: 'Un développeur mobile extraordinaire qui comprend parfaitement les besoins utilisateurs.',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400',
        },
        {
          name: 'Pierre Durand',
          role: 'CEO, MobileFirst',
          text: 'Expertise technique impressionnante et livraison rapide de fonctionnalités complexes.',
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400',
        },
      ],
      blog_posts: [
        {
          title: 'React Native vs Flutter en 2024',
          date: '18 Déc 2024',
          excerpt: 'Comparaison détaillée des deux frameworks mobiles leaders...',
        },
        {
          title: 'Optimiser les performances mobiles',
          date: '12 Déc 2024',
          excerpt: 'Techniques avancées pour des apps ultra-rapides...',
        },
      ],
      style_config: {
        primary: '#8b5cf6',
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '1rem',
      },
      is_published: false,
    },
  },

  // Photographer - Digital Pulse
  {
    id: 'photographer-pulse',
    name: 'Photographe - Digital Pulse',
    description: 'Template artistique pour photographes professionnels avec galerie immersive',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1606122872051-a45c5e2e8b3e?q=80&w=600',
    data: {
      title: 'Photographe Portfolio',
      hero_data: {
        title: 'Capturer l\'instant, créer l\'émotion',
        subtitle: 'Photographe professionnel spécialisé en portrait, événementiel et photographie d\'art. Chaque image raconte une histoire unique.',
        ctaPrimary: 'Voir mon portfolio',
        ctaSecondary: 'Réserver une séance',
        bgImage: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Photographe Professionnel',
        email: 'photo@exemple.com',
        phone: '+33 6 XX XX XX XX',
        bio: 'Photographe passionné depuis plus de 10 ans, je capture les moments précieux et crée des images qui traversent le temps.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Portrait', desc: 'Photos de portrait professionnelles et artistiques', icon: 'ph-user-circle' },
        { title: 'Mariage', desc: 'Reportage photo complet de votre jour spécial', icon: 'ph-heart' },
        { title: 'Événementiel', desc: 'Couverture photo d\'événements corporate et privés', icon: 'ph-calendar' },
        { title: 'Produit', desc: 'Photographie de produits pour e-commerce et publicité', icon: 'ph-package' },
        { title: 'Architecture', desc: 'Photos d\'architecture et immobilier', icon: 'ph-buildings' },
        { title: 'Retouche', desc: 'Post-production et retouche photo professionnelle', icon: 'ph-magic-wand' },
      ],
      skills: ['Portrait', 'Mariage', 'Événementiel', 'Mode', 'Produit', 'Architecture', 'Lightroom', 'Photoshop', 'Capture One', 'Studio'],
      projects: [
        {
          title: 'Collection Portrait 2024',
          category: 'Portrait',
          img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=600',
        },
        {
          title: 'Mariage Sophie & Pierre',
          category: 'Mariage',
          img: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600',
        },
        {
          title: 'Campagne Mode Été',
          category: 'Mode',
          img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=600',
        },
        {
          title: 'Collection Produits Luxe',
          category: 'Produit',
          img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600',
        },
        {
          title: 'Architecture Contemporaine',
          category: 'Architecture',
          img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600',
        },
        {
          title: 'Gala Entreprise 2024',
          category: 'Événementiel',
          img: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Photographe Indépendant',
          company: 'Studio Photo',
          date: '2018 - Présent',
          desc: 'Séances photo variées pour particuliers et entreprises',
        },
        {
          role: 'Photographe de Mariage',
          company: 'Wedding Photo Co',
          date: '2015 - 2018',
          desc: 'Spécialisation en reportage de mariage',
        },
        {
          role: 'Assistant Photographe',
          company: 'Studio Pro',
          date: '2013 - 2015',
          desc: 'Formation auprès de photographes renommés',
        },
      ],
      testimonials: [
        {
          name: 'Emma Martin',
          role: 'Mariée 2024',
          text: 'Des photos magnifiques qui capturent parfaitement l\'émotion de notre jour spécial. Un vrai artiste !',
          avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400',
        },
        {
          name: 'Lucas Dubois',
          role: 'Directeur Marketing',
          text: 'Photographe exceptionnel pour nos campagnes produit. Toujours créatif et professionnel.',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400',
        },
      ],
      blog_posts: [
        {
          title: '10 conseils pour réussir vos portraits',
          date: '20 Déc 2024',
          excerpt: 'Les techniques essentielles pour des portraits saisissants...',
        },
        {
          title: 'Mon matériel photo 2024',
          date: '15 Déc 2024',
          excerpt: 'Découvrez le matériel que j\'utilise au quotidien...',
        },
      ],
      style_config: {
        primary: '#ec4899',
        fontBody: 'Inter',
        fontHead: 'Playfair Display',
        radius: '0.5rem',
      },
      is_published: false,
    },
  },

  // IT Specialist - Digital Pulse
  {
    id: 'it-specialist-pulse',
    name: 'Informaticien - Digital Pulse',
    description: 'Template professionnel pour spécialistes IT, administrateurs système et ingénieurs réseau',
    category: 'Tech',
    thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=600',
    data: {
      title: 'IT Specialist Portfolio',
      hero_data: {
        title: 'Solutions IT et infrastructure réseau',
        subtitle: 'Ingénieur IT spécialisé en infrastructure, cybersécurité et administration système. J\'optimise vos systèmes d\'information.',
        ctaPrimary: 'Mes services',
        ctaSecondary: 'Consultation gratuite',
        bgImage: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Ingénieur IT & Sécurité',
        email: 'it@exemple.com',
        phone: '+33 6 XX XX XX XX',
        bio: 'Expert IT avec 8 ans d\'expérience en infrastructure, sécurité et administration système. Je garantis la performance et la sécurité de vos systèmes.',
        avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Infrastructure IT', desc: 'Conception et gestion d\'infrastructure informatique', icon: 'ph-hard-drives' },
        { title: 'Cybersécurité', desc: 'Protection et sécurisation des systèmes d\'information', icon: 'ph-shield-check' },
        { title: 'Administration Système', desc: 'Gestion de serveurs Linux et Windows', icon: 'ph-terminal-window' },
        { title: 'Réseau & Cloud', desc: 'Architecture réseau et solutions cloud', icon: 'ph-cloud-arrow-up' },
        { title: 'Support Technique', desc: 'Assistance et maintenance informatique', icon: 'ph-headset' },
        { title: 'Backup & Recovery', desc: 'Sauvegarde et plan de reprise d\'activité', icon: 'ph-database' },
      ],
      skills: ['Linux', 'Windows Server', 'VMware', 'AWS', 'Azure', 'Kubernetes', 'Docker', 'Cisco', 'Firewall', 'Security+'],
      projects: [
        {
          title: 'Migration Cloud AWS',
          category: 'Infrastructure',
          img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600',
        },
        {
          title: 'Sécurisation Réseau Enterprise',
          category: 'Cybersécurité',
          img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=600',
        },
        {
          title: 'Infrastructure Kubernetes',
          category: 'DevOps',
          img: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?q=80&w=600',
        },
        {
          title: 'Solution de Backup',
          category: 'Data Protection',
          img: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=600',
        },
        {
          title: 'Réseau VPN Entreprise',
          category: 'Réseau',
          img: 'https://images.unsplash.com/photo-1563206767-5b18f218e8de?q=80&w=600',
        },
        {
          title: 'Monitoring & Alerting',
          category: 'Operations',
          img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Ingénieur IT Senior',
          company: 'Tech Corp',
          date: '2020 - Présent',
          desc: 'Gestion complète de l\'infrastructure IT',
        },
        {
          role: 'Administrateur Système',
          company: 'Consulting IT',
          date: '2017 - 2020',
          desc: 'Administration serveurs et réseau pour clients',
        },
        {
          role: 'Support Technique',
          company: 'Services IT',
          date: '2015 - 2017',
          desc: 'Support utilisateurs et maintenance systèmes',
        },
      ],
      testimonials: [
        {
          name: 'Jean Moreau',
          role: 'DSI, Finance Corp',
          text: 'Expertise technique remarquable et grande réactivité. A sécurisé toute notre infrastructure.',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400',
        },
        {
          name: 'Claire Bernard',
          role: 'CEO, StartupTech',
          text: 'Un professionnel qui comprend nos besoins business et propose des solutions adaptées.',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400',
        },
      ],
      blog_posts: [
        {
          title: 'Meilleures pratiques cybersécurité 2024',
          date: '22 Déc 2024',
          excerpt: 'Guide complet pour sécuriser votre infrastructure IT...',
        },
        {
          title: 'Migration vers le cloud : Guide pratique',
          date: '16 Déc 2024',
          excerpt: 'Comment réussir votre migration cloud en 5 étapes...',
        },
      ],
      style_config: {
        primary: '#10b981',
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '0.75rem',
      },
      is_published: false,
    },
  },

  // Desktop Developer - Digital Pulse
  {
    id: 'desktop-dev-pulse',
    name: 'Desktop Developer - Digital Pulse',
    description: 'Template moderne pour développeurs d\'applications desktop Windows, macOS et Linux',
    category: 'Tech',
    thumbnail: 'https://images.unsplash.com/photo-1587831990711-23ca6441447b?q=80&w=600',
    data: {
      title: 'Desktop Developer Portfolio',
      hero_data: {
        title: 'Applications desktop puissantes',
        subtitle: 'Développeur Desktop expert en Electron, .NET et Qt. Je crée des applications de bureau performantes et multiplateformes.',
        ctaPrimary: 'Mes projets',
        ctaSecondary: 'Contact',
        bgImage: 'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Desktop Application Developer',
        email: 'desktop@exemple.com',
        phone: '+33 6 XX XX XX XX',
        bio: 'Développeur passionné par les applications desktop, spécialisé en Electron et .NET. Je transforme vos idées en logiciels puissants.',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Electron Apps', desc: 'Applications desktop cross-platform avec Electron', icon: 'ph-desktop' },
        { title: '.NET Development', desc: 'Applications Windows avec C# et .NET', icon: 'ph-microsoft-windows-logo' },
        { title: 'Qt Applications', desc: 'Logiciels multiplateformes avec Qt/C++', icon: 'ph-app-window' },
        { title: 'macOS Apps', desc: 'Applications natives macOS avec Swift', icon: 'ph-apple-logo' },
        { title: 'System Integration', desc: 'Intégration profonde avec le système d\'exploitation', icon: 'ph-gear' },
        { title: 'Performance Optimization', desc: 'Optimisation et amélioration des performances', icon: 'ph-speedometer' },
      ],
      skills: ['Electron', 'C#', '.NET', 'Qt', 'C++', 'Swift', 'TypeScript', 'WPF', 'Node.js', 'SQL'],
      projects: [
        {
          title: 'Code Editor Pro',
          category: 'Developer Tools',
          img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600',
        },
        {
          title: 'Media Player Ultimate',
          category: 'Multimedia',
          img: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=600',
        },
        {
          title: 'Project Management Tool',
          category: 'Productivity',
          img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600',
        },
        {
          title: 'Financial Desktop App',
          category: 'Finance',
          img: 'https://images.unsplash.com/photo-1559526324-593bc073d938?q=80&w=600',
        },
        {
          title: 'Design Software',
          category: 'Creative Tools',
          img: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=600',
        },
        {
          title: 'Database Manager',
          category: 'Data Tools',
          img: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Senior Desktop Developer',
          company: 'Software Company',
          date: '2021 - Présent',
          desc: 'Lead développeur sur applications desktop complexes',
        },
        {
          role: 'Electron Developer',
          company: 'Tech Startup',
          date: '2019 - 2021',
          desc: 'Développement d\'applications cross-platform',
        },
        {
          role: '.NET Developer',
          company: 'Enterprise Solutions',
          date: '2016 - 2019',
          desc: 'Applications d\'entreprise Windows',
        },
      ],
      testimonials: [
        {
          name: 'Alexandre Petit',
          role: 'CTO, SoftwareCo',
          text: 'Expertise impressionnante en développement desktop. A livré une application performante et stable.',
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400',
        },
        {
          name: 'Isabelle Rousseau',
          role: 'Product Manager',
          text: 'Développeur talentueux qui comprend les besoins utilisateurs et propose des solutions élégantes.',
          avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400',
        },
      ],
      blog_posts: [
        {
          title: 'Electron vs Native : Quel choix faire ?',
          date: '19 Déc 2024',
          excerpt: 'Comparaison approfondie des approches de développement desktop...',
        },
        {
          title: 'Optimiser les performances Electron',
          date: '14 Déc 2024',
          excerpt: 'Techniques avancées pour des applications Electron rapides...',
        },
      ],
      style_config: {
        primary: '#f59e0b',
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '0.75rem',
      },
      is_published: false,
    },
  },
  {
    id: 'artist-3d',
    name: 'Artiste 3D & Motion Designer',
    description: 'Template créatif et immersif pour artistes 3D, motion designers et créateurs de contenu visuel innovant',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?q=80&w=600',
    data: {
      title: 'Portfolio Artiste 3D',
      hero_data: {
        title: 'Créer des univers visuels captivants en 3D.',
        subtitle: 'Artiste 3D et Motion Designer passionné par la création d\'expériences visuelles immersives. De la modélisation à l\'animation, je donne vie à vos idées les plus folles.',
        ctaPrimary: 'Voir mes créations',
        ctaSecondary: 'Discuter de votre projet',
        bgImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Artiste 3D & Motion Designer',
        email: 'contact@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Créateur d\'univers 3D depuis 7 ans, spécialisé dans la modélisation de personnages, l\'animation et le motion design pour films, jeux vidéo et publicités.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Modélisation 3D', desc: 'Création de modèles 3D photor\u00e9alistes pour films et jeux', icon: 'ph-cube' },
        { title: 'Animation 3D', desc: 'Animation de personnages et motion design fluide', icon: 'ph-play' },
        { title: 'Rendu & Post-production', desc: 'Rendu haute qualité et compositing professionnel', icon: 'ph-camera' },
      ],
      skills: ['Blender', 'Cinema 4D', 'Maya', 'After Effects', 'Unreal Engine', 'Substance Painter', 'ZBrush', 'Houdini'],
      projects: [
        {
          title: 'Personnage de Jeu Vidéo',
          category: 'Character Design',
          img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=600',
        },
        {
          title: 'Animation Motion Graphics',
          category: 'Motion Design',
          img: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=600',
        },
        {
          title: 'Environnement Sci-Fi',
          category: '3D Environment',
          img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600',
        },
        {
          title: 'Publicité Produit 3D',
          category: 'Commercial',
          img: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=600',
        },
        {
          title: 'Court-métrage Animé',
          category: 'Animation',
          img: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=600',
        },
        {
          title: 'Architectural Viz',
          category: 'Architecture',
          img: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=600',
        },
        {
          title: 'VFX pour Film',
          category: 'Visual Effects',
          img: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=600',
        },
        {
          title: 'Logo Animation',
          category: 'Branding',
          img: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Senior 3D Artist',
          company: 'Studio de Jeux Vidéo',
          date: '2021 - Présent',
          desc: 'Direction artistique et modélisation de personnages pour jeux AAA',
        },
        {
          role: 'Motion Designer',
          company: 'Agence Créative',
          date: '2018 - 2021',
          desc: 'Création de contenus animés pour campagnes publicitaires',
        },
      ],
      testimonials: [
        {
          name: 'Thomas Dubois',
          role: 'Directeur Créatif, Studio VFX',
          text: 'Un talent exceptionnel pour donner vie aux concepts les plus complexes. Son sens du détail et sa maîtrise technique sont impressionnants.',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400',
        },
        {
          name: 'Emma Laurent',
          role: 'Product Manager, Gaming Company',
          text: 'Créativité débordante et professionnalisme exemplaire. Nos personnages n\'ont jamais été aussi vivants.',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400',
        },
      ],
      blog_posts: [
        {
          title: 'Blender vs Cinema 4D : Quel logiciel pour débuter en 3D?',
          date: '12 Déc 2024',
          excerpt: 'Comparatif détaillé des deux logiciels 3D les plus populaires pour vous aider à choisir le bon outil...',
        },
        {
          title: 'Les secrets d\'une animation 3D fluide et réaliste',
          date: '3 Déc 2024',
          excerpt: 'Techniques avancées pour créer des animations qui captivent et semblent naturelles...',
        },
        {
          title: 'Rendu photor\u00e9aliste : Guide complet avec V-Ray et Arnold',
          date: '25 Nov 2024',
          excerpt: 'Maîtrisez l\'art du rendu 3D photor\u00e9aliste avec ces techniques de lighting et shading...',
        },
        {
          title: 'Motion Design : Tendances 2025 à ne pas manquer',
          date: '18 Nov 2024',
          excerpt: 'Découvrez les styles et techniques de motion design qui domineront l\'industrie créative cette année...',
        },
      ],
      style_config: {
        primary: '#8b5cf6',
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '1rem',
      },
      is_published: false,
    },
  },
  {
    id: 'data-scientist',
    name: 'Data Scientist & AI Specialist',
    description: 'Template technique et moderne pour data scientists, ingénieurs ML et experts en intelligence artificielle',
    category: 'Tech',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600',
    data: {
      title: 'Portfolio Data Science',
      hero_data: {
        title: 'Transformer les données en insights actionnables.',
        subtitle: 'Data Scientist spécialisé en Machine Learning et Intelligence Artificielle. Je transforme vos données en avantage compétitif grâce à des modèles prédictifs performants.',
        ctaPrimary: 'Découvrir mes projets',
        ctaSecondary: 'Consultation gratuite',
        bgImage: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Data Scientist & AI Specialist',
        email: 'contact@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Expert en science des données avec 6 ans d\'expérience dans le développement de modèles d\'IA et l\'analyse prédictive pour startups et grandes entreprises.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Machine Learning', desc: 'Développement de modèles prédictifs et classification avancée', icon: 'ph-brain' },
        { title: 'Data Analysis', desc: 'Analyse exploratoire et visualisation de données complexes', icon: 'ph-chart-bar' },
        { title: 'Deep Learning', desc: 'Réseaux de neurones et IA pour vision et NLP', icon: 'ph-network' },
      ],
      skills: ['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'Pandas', 'SQL', 'R', 'AWS SageMaker'],
      projects: [
        {
          title: 'Système de Recommandation E-commerce',
          category: 'Machine Learning',
          img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600',
        },
        {
          title: 'Détection de Fraude Bancaire',
          category: 'Anomaly Detection',
          img: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=600',
        },
        {
          title: 'Analyse de Sentiment NLP',
          category: 'Natural Language Processing',
          img: 'https://images.unsplash.com/photo-1516110833967-0b5716ca1387?q=80&w=600',
        },
        {
          title: 'Prédiction de Churn Clients',
          category: 'Predictive Analytics',
          img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600',
        },
        {
          title: 'Computer Vision pour Diagnostic Médical',
          category: 'Deep Learning',
          img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=600',
        },
        {
          title: 'Optimisation de Prix Dynamique',
          category: 'Revenue Optimization',
          img: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=600',
        },
        {
          title: 'Dashboard Analytics Temps Réel',
          category: 'Data Visualization',
          img: 'https://images.unsplash.com/photo-1543286386-2e659306cd6c?q=80&w=600',
        },
        {
          title: 'Chatbot IA avec GPT',
          category: 'Conversational AI',
          img: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Senior Data Scientist',
          company: 'Tech Unicorn',
          date: '2022 - Présent',
          desc: 'Lead sur projets ML/AI à grande échelle, gestion d\'équipe de 5 data scientists',
        },
        {
          role: 'Data Scientist',
          company: 'Fintech Startup',
          date: '2019 - 2022',
          desc: 'Développement de modèles de détection de fraude et scoring de crédit',
        },
      ],
      testimonials: [
        {
          name: 'Marc Leroy',
          role: 'CTO, E-commerce Platform',
          text: 'Ses modèles de ML ont augmenté notre taux de conversion de 35%. Une expertise technique remarquable doublée d\'un excellent sens business.',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400',
        },
        {
          name: 'Sophie Chen',
          role: 'Head of Data, Banking Corp',
          text: 'Résultats exceptionnels sur notre projet de détection de fraude. Une collaboration fluide et des insights précieux.',
          avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400',
        },
      ],
      blog_posts: [
        {
          title: 'Introduction pratique au Machine Learning avec Python',
          date: '15 Déc 2024',
          excerpt: 'Guide complet pour débutants : de la préparation des données jusqu\'au déploiement de votre premier modèle...',
        },
        {
          title: 'Deep Learning : Quand et comment l\'utiliser?',
          date: '8 Déc 2024',
          excerpt: 'Comprendre les cas d\'usage du deep learning et savoir quand préférer des approches plus simples...',
        },
        {
          title: 'MLOps : Déployer des modèles ML en production',
          date: '1 Déc 2024',
          excerpt: 'Best practices pour industrialiser vos modèles de machine learning avec CI/CD et monitoring...',
        },
        {
          title: 'L\'éthique en IA : Biais et fairness dans les modèles',
          date: '22 Nov 2024',
          excerpt: 'Comment identifier et réduire les biais dans vos modèles d\'IA pour des prédictions justes et éthiques...',
        },
      ],
      style_config: {
        primary: '#06b6d4',
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '0.5rem',
      },
      is_published: false,
    },
  },
  {
    id: 'growth-hacker',
    name: 'Growth Hacker & Marketing Automation',
    description: 'Template data-driven pour growth hackers, experts en acquisition et spécialistes du marketing automation',
    category: 'Business',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600',
    data: {
      title: 'Portfolio Growth Hacker',
      hero_data: {
        title: 'Accélérer votre croissance de manière exponentielle.',
        subtitle: 'Growth Hacker spécialisé dans l\'acquisition utilisateurs et l\'optimisation de conversion. Je combine data, créativité et automation pour scaler votre business rapidement.',
        ctaPrimary: 'Voir mes résultats',
        ctaSecondary: 'Audit gratuit',
        bgImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Growth Hacker & Marketing Automation Expert',
        email: 'contact@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Expert en growth hacking avec 5 ans d\'expérience dans l\'acquisition, la rétention et la monétisation pour startups SaaS et e-commerce. ROI mesurable garanti.',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Acquisition Growth', desc: 'Stratégies d\'acquisition multi-canal (SEO, Ads, Viral)', icon: 'ph-users-three' },
        { title: 'Conversion Optimization', desc: 'A/B testing et optimisation de funnel pour maximiser conversions', icon: 'ph-funnel' },
        { title: 'Marketing Automation', desc: 'Automatisation de campagnes et lead nurturing avancé', icon: 'ph-robot' },
      ],
      skills: ['Growth Hacking', 'SEO/SEM', 'Facebook Ads', 'Google Analytics', 'Zapier', 'HubSpot', 'A/B Testing', 'SQL'],
      projects: [
        {
          title: 'Croissance SaaS : 0 à 10K users en 6 mois',
          category: 'User Acquisition',
          img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600',
        },
        {
          title: 'Optimisation Funnel E-commerce (+45% conversion)',
          category: 'Conversion Rate Optimization',
          img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600',
        },
        {
          title: 'Campagne Virale Social Media (2M impressions)',
          category: 'Viral Marketing',
          img: 'https://images.unsplash.com/photo-1611926653670-ad19c3b0ea92?q=80&w=600',
        },
        {
          title: 'Automation Email Marketing (ROI 800%)',
          category: 'Marketing Automation',
          img: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=600',
        },
        {
          title: 'SEO Strategy : 300% organic traffic en 1 an',
          category: 'SEO',
          img: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=80&w=600',
        },
        {
          title: 'Product-Led Growth pour App Mobile',
          category: 'PLG Strategy',
          img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=600',
        },
        {
          title: 'Réactivation Clients Dormants (+120K MRR)',
          category: 'Retention',
          img: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=600',
        },
        {
          title: 'Stratégie Referral Program',
          category: 'Viral Loop',
          img: 'https://images.unsplash.com/photo-1556742111-a301076d9d18?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Head of Growth',
          company: 'SaaS Startup (Series B)',
          date: '2022 - Présent',
          desc: 'Gestion complète de la croissance : acquisition, activation, rétention et monétisation',
        },
        {
          role: 'Growth Marketing Manager',
          company: 'E-commerce Scale-up',
          date: '2020 - 2022',
          desc: 'Stratégie d\'acquisition multi-canal et optimisation des conversions',
        },
      ],
      testimonials: [
        {
          name: 'Julie Martin',
          role: 'CEO, SaaS Platform',
          text: 'Résultats incroyables ! Il a multiplié notre croissance par 5 en moins d\'un an. Son approche data-driven fait toute la différence.',
          avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400',
        },
        {
          name: 'Antoine Dubois',
          role: 'CMO, E-commerce',
          text: 'Un vrai magicien de la croissance. Chaque campagne est optimisée au maximum, ROI toujours au rendez-vous.',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400',
        },
      ],
      blog_posts: [
        {
          title: 'Growth Hacking : 10 tactiques qui fonctionnent encore en 2025',
          date: '18 Déc 2024',
          excerpt: 'Les stratégies de growth hacking éprouvées pour acquérir vos premiers 1000 utilisateurs rapidement...',
        },
        {
          title: 'A/B Testing : Guide complet pour optimiser vos conversions',
          date: '10 Déc 2024',
          excerpt: 'Méthodologie complète pour mener des tests A/B efficaces et prendre des décisions data-driven...',
        },
        {
          title: 'Marketing Automation : Les workflows essentiels pour SaaS',
          date: '2 Déc 2024',
          excerpt: 'Les automatisations marketing indispensables pour convertir et retenir vos utilisateurs SaaS...',
        },
        {
          title: 'Product-Led Growth : Transformer votre produit en canal d\'acquisition',
          date: '25 Nov 2024',
          excerpt: 'Comment implémenter une stratégie PLG efficace pour croître de manière organique et scalable...',
        },
      ],
      style_config: {
        primary: '#10b981',
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '0.75rem',
      },
      is_published: false,
    },
  },
  {
    id: 'architect-interior',
    name: 'Architecte d\'Intérieur',
    description: 'Template élégant et visuel pour architectes d\'intérieur, designers d\'espace et décorateurs',
    category: 'Design',
    thumbnail: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=600',
    data: {
      title: 'Portfolio Architecture d\'Intérieur',
      hero_data: {
        title: 'Créer des espaces de vie exceptionnels.',
        subtitle: 'Architecte d\'intérieur passionnée par la création d\'espaces fonctionnels et esthétiques. Chaque projet est une histoire unique qui reflète votre personnalité.',
        ctaPrimary: 'Découvrir mes réalisations',
        ctaSecondary: 'Consultation gratuite',
        bgImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Architecte d\'Intérieur',
        email: 'contact@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Designer d\'espaces avec 8 ans d\'expérience, spécialisée dans les intérieurs résidentiels haut de gamme et les espaces commerciaux modernes. Mon approche combine esthétique intemporelle et fonctionnalité optimale.',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Design Résidentiel', desc: 'Conception complète d\'intérieurs pour maisons et appartements', icon: 'ph-house' },
        { title: 'Espaces Commerciaux', desc: 'Design de boutiques, restaurants et bureaux modernes', icon: 'ph-storefront' },
        { title: 'Consultation & 3D', desc: 'Conseils déco et visualisations 3D photoréalistes', icon: 'ph-cube' },
      ],
      skills: ['AutoCAD', 'SketchUp', '3ds Max', 'V-Ray', 'Photoshop', 'Revit', 'Lumion', 'Design d\'éclairage'],
      projects: [
        {
          title: 'Loft Contemporain Paris',
          category: 'Résidentiel',
          img: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=600',
        },
        {
          title: 'Restaurant Gastronomique',
          category: 'Commercial',
          img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=600',
        },
        {
          title: 'Penthouse de Luxe',
          category: 'Résidentiel Haut de Gamme',
          img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=600',
        },
        {
          title: 'Bureaux Startup Tech',
          category: 'Corporate',
          img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600',
        },
        {
          title: 'Villa Méditerranéenne',
          category: 'Résidentiel',
          img: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=600',
        },
        {
          title: 'Boutique de Mode Luxe',
          category: 'Retail',
          img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=600',
        },
        {
          title: 'Spa & Wellness Center',
          category: 'Hospitality',
          img: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=600',
        },
        {
          title: 'Rénovation Appartement Haussmannien',
          category: 'Rénovation',
          img: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Architecte d\'Intérieur Senior',
          company: 'Cabinet de Design de Luxe',
          date: '2020 - Présent',
          desc: 'Gestion de projets haut de gamme résidentiels et commerciaux',
        },
        {
          role: 'Designer d\'Espace',
          company: 'Agence d\'Architecture',
          date: '2017 - 2020',
          desc: 'Conception d\'espaces résidentiels et aménagements d\'intérieur',
        },
      ],
      testimonials: [
        {
          name: 'Isabelle Moreau',
          role: 'Propriétaire, Penthouse Paris',
          text: 'Elle a transformé notre appartement en un espace absolument magnifique. Son sens du détail et sa créativité sont exceptionnels.',
          avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400',
        },
        {
          name: 'Philippe Rousseau',
          role: 'Directeur, Restaurant Gastronomique',
          text: 'Un design qui a complètement sublimé notre restaurant. Nos clients adorent l\'ambiance, et notre chiffre d\'affaires a augmenté de 40%.',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400',
        },
      ],
      blog_posts: [
        {
          title: 'Tendances déco 2025 : Ce qui va dominer nos intérieurs',
          date: '16 Déc 2024',
          excerpt: 'Découvrez les couleurs, matériaux et styles qui seront incontournables cette année...',
        },
        {
          title: 'Petit espace : 10 astuces pour l\'optimiser sans sacrifier le style',
          date: '9 Déc 2024',
          excerpt: 'Comment aménager un studio ou un petit appartement pour maximiser chaque mètre carré...',
        },
        {
          title: 'L\'art de mixer ancien et moderne dans un intérieur',
          date: '2 Déc 2024',
          excerpt: 'Les clés pour réussir le mélange de styles et créer un intérieur unique et harmonieux...',
        },
        {
          title: 'Éclairage d\'intérieur : Le guide complet pour créer l\'ambiance parfaite',
          date: '24 Nov 2024',
          excerpt: 'Comment utiliser la lumière pour transformer vos espaces et créer différentes atmosphères...',
        },
      ],
      style_config: {
        primary: '#d97706',
        fontBody: 'Manrope',
        fontHead: 'Playfair Display',
        radius: '0.5rem',
      },
      is_published: false,
    },
  },
  {
    id: 'coach-personal',
    name: 'Coach Personnel & Formateur',
    description: 'Template inspirant et professionnel pour coachs de vie, formateurs et consultants en développement personnel',
    category: 'Business',
    thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=600',
    data: {
      title: 'Portfolio Coach Personnel',
      hero_data: {
        title: 'Libérez votre plein potentiel.',
        subtitle: 'Coach certifié spécialisé dans le développement personnel et professionnel. Je vous accompagne vers vos objectifs avec des méthodes éprouvées et un soutien personnalisé.',
        ctaPrimary: 'Découvrir mes programmes',
        ctaSecondary: 'Session découverte gratuite',
        bgImage: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Coach Personnel Certifié',
        email: 'contact@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Coach professionnel certifié ICF avec 10 ans d\'expérience dans l\'accompagnement de cadres et entrepreneurs. Spécialisé dans le leadership, la performance et l\'équilibre vie pro/perso.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Coaching Individuel', desc: 'Accompagnement personnalisé pour atteindre vos objectifs personnels et professionnels', icon: 'ph-user-focus' },
        { title: 'Formation en Entreprise', desc: 'Programmes de leadership et développement des compétences en équipe', icon: 'ph-chalkboard-teacher' },
        { title: 'Conférences & Workshops', desc: 'Interventions inspirantes sur la motivation et la performance', icon: 'ph-microphone-stage' },
      ],
      skills: ['PNL', 'Coaching ICF', 'Développement Personnel', 'Leadership', 'Gestion du Stress', 'Communication', 'Mindfulness', 'Analyse Transactionnelle'],
      projects: [
        {
          title: 'Programme Leadership Executif',
          category: 'Coaching Professionnel',
          img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600',
        },
        {
          title: 'Workshop Gestion du Temps',
          category: 'Formation',
          img: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=600',
        },
        {
          title: 'Coaching Reconversion Professionnelle',
          category: 'Coaching Carrière',
          img: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=600',
        },
        {
          title: 'Séminaire Confiance en Soi',
          category: 'Développement Personnel',
          img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=600',
        },
        {
          title: 'Programme Équilibre Vie Pro/Perso',
          category: 'Bien-être',
          img: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=600',
        },
        {
          title: 'Formation Prise de Parole en Public',
          category: 'Communication',
          img: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=600',
        },
        {
          title: 'Coaching Performance Sportive',
          category: 'Coaching Mental',
          img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=600',
        },
        {
          title: 'Programme Team Building Entreprise',
          category: 'Coaching d\'Équipe',
          img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Coach Professionnel Indépendant',
          company: 'Cabinet de Coaching',
          date: '2018 - Présent',
          desc: 'Accompagnement de cadres dirigeants et entrepreneurs vers l\'excellence',
        },
        {
          role: 'Formateur en Développement Personnel',
          company: 'Organisme de Formation',
          date: '2015 - 2018',
          desc: 'Animation de formations en leadership et communication',
        },
      ],
      testimonials: [
        {
          name: 'Caroline Dubois',
          role: 'Directrice Marketing',
          text: 'Grâce à son coaching, j\'ai retrouvé confiance en moi et obtenu la promotion dont je rêvais. Une transformation incroyable en 6 mois.',
          avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400',
        },
        {
          name: 'Laurent Petit',
          role: 'Entrepreneur',
          text: 'Un accompagnement exceptionnel qui a changé ma façon de voir les choses. Mon business a décollé après notre collaboration.',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400',
        },
      ],
      blog_posts: [
        {
          title: '5 habitudes matinales des leaders à succès',
          date: '14 Déc 2024',
          excerpt: 'Découvrez les routines matinales qui transformeront votre productivité et votre mindset...',
        },
        {
          title: 'Surmonter le syndrome de l\'imposteur : Guide pratique',
          date: '6 Déc 2024',
          excerpt: 'Comment reconnaître et vaincre le syndrome de l\'imposteur pour libérer votre plein potentiel...',
        },
        {
          title: 'L\'art de fixer des objectifs SMART qui fonctionnent vraiment',
          date: '29 Nov 2024',
          excerpt: 'Méthodologie complète pour définir et atteindre vos objectifs personnels et professionnels...',
        },
        {
          title: 'Gérer le stress et l\'anxiété : Techniques éprouvées',
          date: '21 Nov 2024',
          excerpt: 'Les outils pratiques pour retrouver calme et sérénité même dans les moments les plus difficiles...',
        },
      ],
      style_config: {
        primary: '#0ea5e9',
        fontBody: 'Manrope',
        fontHead: 'Inter',
        radius: '0.75rem',
      },
      is_published: false,
    },
  },
  // ============================================
  // NOUVEAUX TEMPLATES - STYLES VARIÉS
  // ============================================
  
  // Template Neo-Brutalism - Soft Pop Style
  {
    id: 'neo-brutalism',
    name: 'Neo-Brutalism Pop',
    description: 'Style audacieux avec couleurs vives, formes arrondies et ombres dures. Parfait pour les créatifs qui veulent se démarquer',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=600',
    data: {
      title: 'Portfolio Neo-Brutalism',
      hero_data: {
        title: 'Créatif. Audacieux. Mémorable.',
        subtitle: 'Designer qui ose sortir des sentiers battus. Chaque projet est une aventure visuelle unique.',
        ctaPrimary: 'Voir mes créations',
        ctaSecondary: 'On discute ?',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Creative Director',
        email: 'hello@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Passionné par le design audacieux et les couleurs vives. Je crée des expériences visuelles qui marquent les esprits.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Brand Identity', desc: 'Identités visuelles audacieuses et mémorables', icon: 'ph-paint-brush' },
        { title: 'UI/UX Design', desc: 'Interfaces créatives et intuitives', icon: 'ph-devices' },
        { title: 'Motion Design', desc: 'Animations et vidéos créatives', icon: 'ph-film' },
      ],
      skills: ['Figma', 'After Effects', 'Illustrator', 'Photoshop', 'Blender', 'Webflow'],
      projects: [
        { title: 'Rebranding Startup', category: 'Branding', img: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?q=80&w=600' },
        { title: 'App Mobile Gaming', category: 'UI Design', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600' },
        { title: 'Site E-commerce Bold', category: 'Web Design', img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600' },
        { title: 'Packaging Design', category: 'Print Design', img: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=600' },
        { title: 'Landing Page Pop', category: 'Web Design', img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=600' },
        { title: 'Animation Brand', category: 'Motion', img: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=600' },
      ],
      experience: [
        { role: 'Creative Director', company: 'Design Studio', date: '2021 - Présent', desc: 'Direction créative sur des projets innovants' },
        { role: 'Senior Designer', company: 'Digital Agency', date: '2018 - 2021', desc: 'Création d\'identités visuelles et interfaces' },
      ],
      testimonials: [
        { name: 'Marie L.', role: 'CEO Startup', text: 'Un design qui sort vraiment du lot ! Notre rebranding a été un succès total.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
        { name: 'Thomas M.', role: 'Product Manager', text: 'Créativité et professionnalisme au rendez-vous. Un plaisir de collaborer.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Le Neo-Brutalism : Guide complet', date: '18 Déc 2024', excerpt: 'Découvrez ce style audacieux qui révolutionne le design moderne...' },
        { title: 'Couleurs vives : Comment les utiliser', date: '10 Déc 2024', excerpt: 'Les secrets pour créer des palettes de couleurs impactantes...' },
      ],
      style_config: {
        primary: '#FF007F', // Rose électrique
        fontBody: 'Manrope',
        fontHead: 'Inter',
        radius: '1.5rem', // Bordures très arrondies
      },
      is_published: false,
    },
  },
  
  // Template Minimal Clean
  {
    id: 'minimal-clean',
    name: 'Minimal Clean',
    description: 'Style épuré et minimaliste, mettant l\'accent sur le contenu. Parfait pour les portfolios professionnels élégants',
    category: 'Minimal',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=600',
    data: {
      title: 'Portfolio Minimal',
      hero_data: {
        title: 'Simplicité. Élégance. Impact.',
        subtitle: 'Designer minimaliste créant des expériences épurées et efficaces.',
        ctaPrimary: 'Découvrir',
        ctaSecondary: 'Contact',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Designer Minimal',
        email: 'contact@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Moins c\'est plus. Je crée des designs épurés qui communiquent avec clarté et élégance.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Design Minimal', desc: 'Interfaces épurées et fonctionnelles', icon: 'ph-paint-brush' },
        { title: 'Branding Élégant', desc: 'Identités visuelles sobres et raffinées', icon: 'ph-palette' },
        { title: 'Typography', desc: 'Composition typographique soignée', icon: 'ph-text-aa' },
      ],
      skills: ['Figma', 'Sketch', 'Typography', 'Grid Systems', 'White Space'],
      projects: [
        { title: 'Branding Luxe', category: 'Branding', img: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?q=80&w=600' },
        { title: 'Site Portfolio', category: 'Web Design', img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=600' },
        { title: 'App Minimal', category: 'UI Design', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600' },
      ],
      experience: [
        { role: 'Designer Senior', company: 'Studio Minimal', date: '2020 - Présent', desc: 'Création de designs épurés pour clients premium' },
      ],
      testimonials: [
        { name: 'Sophie D.', role: 'Art Director', text: 'Un sens du détail et de l\'élégance remarquable. Design minimaliste parfait.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'L\'art du minimalisme en design', date: '15 Déc 2024', excerpt: 'Comment créer des designs épurés et impactants...' },
      ],
      style_config: {
        primary: '#000000', // Noir pour le minimalisme
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '0.25rem', // Bordures très subtiles
      },
      is_published: false,
    },
  },
  
  // Template Dark Modern
  {
    id: 'dark-modern',
    name: 'Dark Modern',
    description: 'Style sombre et moderne avec des accents lumineux. Parfait pour les développeurs et créateurs tech',
    category: 'Tech',
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=600',
    data: {
      title: 'Portfolio Dark',
      hero_data: {
        title: 'Code. Design. Innovation.',
        subtitle: 'Développeur créatif spécialisé dans les interfaces sombres et modernes.',
        ctaPrimary: 'Voir mes projets',
        ctaSecondary: 'Me contacter',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Full-Stack Developer',
        email: 'dev@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Passionné par le code et le design. Je crée des expériences digitales sombres et élégantes.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Web Development', desc: 'Applications web modernes et performantes', icon: 'ph-code' },
        { title: 'UI/UX Dark Mode', desc: 'Interfaces sombres élégantes', icon: 'ph-moon' },
        { title: 'API Development', desc: 'Backend robuste et scalable', icon: 'ph-database' },
      ],
      skills: ['React', 'TypeScript', 'Node.js', 'Tailwind', 'Next.js', 'PostgreSQL'],
      projects: [
        { title: 'Dashboard Dark', category: 'Web App', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600' },
        { title: 'App Mobile Dark', category: 'Mobile', img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=600' },
        { title: 'API Platform', category: 'Backend', img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=600' },
      ],
      experience: [
        { role: 'Senior Developer', company: 'Tech Corp', date: '2021 - Présent', desc: 'Développement d\'applications web modernes' },
      ],
      testimonials: [
        { name: 'Alex R.', role: 'CTO', text: 'Code propre et design moderne. Un développeur de talent.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Dark Mode : Best Practices', date: '12 Déc 2024', excerpt: 'Comment créer des interfaces sombres élégantes...' },
      ],
      style_config: {
        primary: '#00D9FF', // Cyan lumineux sur fond sombre
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '0.75rem',
      },
      is_published: false,
    },
  },
  
  // Template Gradient Bold
  {
    id: 'gradient-bold',
    name: 'Gradient Bold',
    description: 'Style avec des gradients audacieux et des effets visuels modernes. Parfait pour les créatifs visuels',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=600',
    data: {
      title: 'Portfolio Gradient',
      hero_data: {
        title: 'Couleurs. Mouvement. Énergie.',
        subtitle: 'Designer visuel créant des expériences avec des gradients audacieux et des animations fluides.',
        ctaPrimary: 'Explorer',
        ctaSecondary: 'Collaborer',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Visual Designer',
        email: 'hello@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Spécialiste des gradients et des effets visuels modernes. Chaque projet est une explosion de couleurs.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Gradient Design', desc: 'Créations avec gradients audacieux', icon: 'ph-palette' },
        { title: 'Motion Graphics', desc: 'Animations et effets visuels', icon: 'ph-film' },
        { title: 'Brand Identity', desc: 'Identités visuelles colorées', icon: 'ph-paint-brush' },
      ],
      skills: ['After Effects', 'Figma', 'Illustrator', 'Blender', 'WebGL'],
      projects: [
        { title: 'Branding Gradient', category: 'Branding', img: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?q=80&w=600' },
        { title: 'Animation Colorée', category: 'Motion', img: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=600' },
        { title: 'Site Gradient', category: 'Web Design', img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=600' },
      ],
      experience: [
        { role: 'Visual Designer', company: 'Creative Studio', date: '2020 - Présent', desc: 'Création d\'identités visuelles avec gradients' },
      ],
      testimonials: [
        { name: 'Julie M.', role: 'Brand Manager', text: 'Des designs qui captent l\'attention immédiatement. Gradients parfaits !', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Gradients modernes : Guide 2025', date: '10 Déc 2024', excerpt: 'Les tendances des gradients et comment les utiliser...' },
      ],
      style_config: {
        primary: '#6366F1', // Indigo pour les gradients
        fontBody: 'Manrope',
        fontHead: 'Manrope',
        radius: '1rem',
      },
      is_published: false,
    },
  },
  
  // Template Creative Interactive (avec effets canvas)
  {
    id: 'creative-interactive',
    name: 'Creative Interactive',
    description: 'Template interactif avec effets canvas animés et animations fluides. Parfait pour les créatifs tech',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=600',
    data: {
      title: 'Portfolio Interactive',
      hero_data: {
        title: 'Créatif. Interactif. Innovant.',
        subtitle: 'Designer développeur créant des expériences web interactives et mémorables.',
        ctaPrimary: 'Découvrir',
        ctaSecondary: 'Contact',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Creative Developer',
        email: 'hello@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'À la croisée du design et du code. Je crée des expériences web interactives qui marquent.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Web Interactive', desc: 'Sites web avec animations et interactions', icon: 'ph-code' },
        { title: 'Motion Design', desc: 'Animations et transitions fluides', icon: 'ph-film' },
        { title: 'Creative Coding', desc: 'Art génératif et visualisations', icon: 'ph-cpu' },
      ],
      skills: ['React', 'Three.js', 'Framer Motion', 'Canvas API', 'WebGL', 'GSAP'],
      projects: [
        { title: 'Site Interactif', category: 'Web', img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=600' },
        { title: 'Animation 3D', category: '3D', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600' },
        { title: 'Visualisation Data', category: 'DataViz', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600' },
      ],
      experience: [
        { role: 'Creative Developer', company: 'Digital Studio', date: '2021 - Présent', desc: 'Création d\'expériences web interactives' },
      ],
      testimonials: [
        { name: 'Marc L.', role: 'Creative Director', text: 'Des interactions fluides et créatives. Un talent rare !', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Canvas API : Créer des effets interactifs', date: '8 Déc 2024', excerpt: 'Guide pour créer des animations canvas fluides...' },
      ],
      style_config: {
        primary: '#8B5CF6', // Violet pour le créatif
        fontBody: 'Manrope',
        fontHead: 'Manrope',
        radius: '1rem',
      },
      is_published: false,
    },
  },
  {
    id: 'glassmorphism-modern',
    name: 'Glassmorphism Modern',
    description: 'Design ultra-moderne avec effets de verre, flou et transparence. Style glassmorphism tendance 2025',
    category: 'Modern',
    thumbnail: 'https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=600',
    data: {
      title: 'Portfolio Glassmorphism',
      hero_data: {
        title: 'Design transparent. Impact visible.',
        subtitle: 'Créateur de solutions digitales élégantes avec un design glassmorphism moderne et sophistiqué.',
        ctaPrimary: 'Explorer',
        ctaSecondary: 'Contact',
        bgImage: 'https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Digital Creator',
        email: 'hello@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Spécialiste en design moderne et interfaces utilisateur élégantes. Passionné par les dernières tendances UI/UX.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'UI Design Moderne', desc: 'Interfaces glassmorphism et design systems', icon: 'ph-paint-brush' },
        { title: 'Développement Frontend', desc: 'React, Next.js et animations fluides', icon: 'ph-code' },
        { title: 'Branding Digital', desc: 'Identité visuelle et stratégie de marque', icon: 'ph-palette' },
      ],
      skills: ['Figma', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Design Systems'],
      projects: [
        { title: 'App Glassmorphism', category: 'Mobile', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600' },
        { title: 'Dashboard Moderne', category: 'Web', img: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=600' },
        { title: 'Landing Page Premium', category: 'Web', img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=600' },
      ],
      experience: [
        { role: 'Senior UI Designer', company: 'Tech Studio', date: '2022 - Présent', desc: 'Création de designs modernes et interfaces innovantes' },
      ],
      testimonials: [
        { name: 'Sophie M.', role: 'Product Manager', text: 'Design exceptionnel qui allie modernité et élégance. Un vrai talent !', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Glassmorphism : Le design tendance 2025', date: '10 Jan 2025', excerpt: 'Découvrez comment créer des interfaces glassmorphism modernes...' },
      ],
      style_config: {
        primary: '#6366F1', // Indigo moderne
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '1.5rem',
      },
      is_published: false,
    },
  },
  {
    id: 'retro-wave',
    name: 'Retro Wave 80s',
    description: 'Style rétro années 80 avec néons, gradients vibrants et esthétique synthwave. Parfait pour les créatifs audacieux',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600',
    data: {
      title: 'Portfolio Retro Wave',
      hero_data: {
        title: 'Back to the Future.',
        subtitle: 'Designer créatif spécialisé dans l\'esthétique rétro-futuriste et les designs audacieux des années 80.',
        ctaPrimary: 'Enter the Matrix',
        ctaSecondary: 'Contact',
        bgImage: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Retro Designer',
        email: 'hello@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Passionné par l\'esthétique rétro-futuriste et les designs audacieux. Je crée des expériences visuelles mémorables.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Retro Branding', desc: 'Identité visuelle rétro-futuriste', icon: 'ph-palette' },
        { title: 'Motion Graphics', desc: 'Animations synthwave et néon', icon: 'ph-film-strip' },
        { title: 'Digital Art', desc: 'Créations artistiques rétro', icon: 'ph-paint-brush' },
      ],
      skills: ['After Effects', 'Illustrator', 'Photoshop', 'Cinema 4D', 'Blender', 'Figma'],
      projects: [
        { title: 'Synthwave Album Cover', category: 'Music', img: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=600' },
        { title: 'Retro Game UI', category: 'Gaming', img: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=600' },
        { title: 'Neon Brand Identity', category: 'Branding', img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600' },
      ],
      experience: [
        { role: 'Creative Director', company: 'Retro Studio', date: '2021 - Présent', desc: 'Direction créative de projets rétro-futuristes' },
      ],
      testimonials: [
        { name: 'Alex R.', role: 'Music Producer', text: 'Design incroyable qui capture parfaitement l\'esprit synthwave !', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'L\'esthétique Synthwave : Guide complet', date: '5 Jan 2025', excerpt: 'Plongez dans l\'univers du design synthwave...' },
      ],
      style_config: {
        primary: '#FF006E', // Rose néon
        fontBody: 'Manrope',
        fontHead: 'Manrope',
        radius: '0.5rem',
      },
      is_published: false,
    },
  },
  {
    id: 'corporate-elite',
    name: 'Corporate Elite',
    description: 'Design professionnel et élégant pour entreprises et consultants. Style corporate premium avec une touche moderne',
    category: 'Business',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600',
    data: {
      title: 'Portfolio Corporate',
      hero_data: {
        title: 'Excellence. Performance. Résultats.',
        subtitle: 'Consultant en stratégie d\'entreprise avec 15 ans d\'expérience. Accompagnement des leaders vers le succès.',
        ctaPrimary: 'Découvrir nos services',
        ctaSecondary: 'Planifier un appel',
        bgImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Senior Consultant',
        email: 'contact@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Expert en stratégie d\'entreprise et transformation digitale. J\'accompagne les entreprises dans leur croissance.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Stratégie d\'Entreprise', desc: 'Conseil en stratégie et transformation', icon: 'ph-chart-line' },
        { title: 'Digital Transformation', desc: 'Accompagnement dans la transformation digitale', icon: 'ph-devices' },
        { title: 'Leadership Coaching', desc: 'Formation et coaching des dirigeants', icon: 'ph-users' },
      ],
      skills: ['Stratégie', 'Management', 'Digital', 'Finance', 'Marketing', 'Innovation'],
      projects: [
        { title: 'Transformation Digitale Fortune 500', category: 'Consulting', img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600' },
        { title: 'Stratégie de Croissance Startup', category: 'Strategy', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600' },
        { title: 'Restructuration Organisationnelle', category: 'Management', img: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=600' },
      ],
      experience: [
        { role: 'Senior Partner', company: 'Consulting Group', date: '2018 - Présent', desc: 'Direction de projets stratégiques majeurs' },
        { role: 'Strategy Director', company: 'Global Corp', date: '2010 - 2018', desc: 'Développement de stratégies de croissance' },
      ],
      testimonials: [
        { name: 'Pierre D.', role: 'CEO, TechCorp', text: 'Expertise exceptionnelle et accompagnement de qualité. Résultats remarquables.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Les 5 piliers de la transformation digitale', date: '12 Jan 2025', excerpt: 'Guide complet pour réussir votre transformation...' },
      ],
      style_config: {
        primary: '#1E40AF', // Bleu corporate
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '0.5rem',
      },
      is_published: false,
    },
  },
  {
    id: 'minimal-luxury',
    name: 'Minimal Luxury',
    description: 'Design minimaliste et luxueux avec espace blanc généreux et typographie élégante. Parfait pour les marques premium',
    category: 'Luxury',
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=600',
    data: {
      title: 'Portfolio Minimal Luxury',
      hero_data: {
        title: 'Less is More.',
        subtitle: 'Designer spécialisé dans le minimalisme luxueux. Création d\'expériences élégantes et raffinées.',
        ctaPrimary: 'Découvrir',
        ctaSecondary: 'Contact',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Luxury Designer',
        email: 'hello@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Passionné par l\'élégance du minimalisme et la sophistication du design. Chaque détail compte.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Brand Identity', desc: 'Identité visuelle premium et minimaliste', icon: 'ph-palette' },
        { title: 'Luxury Packaging', desc: 'Design d\'emballage haut de gamme', icon: 'ph-package' },
        { title: 'Editorial Design', desc: 'Mise en page élégante et raffinée', icon: 'ph-book' },
      ],
      skills: ['Typography', 'Branding', 'Editorial', 'Packaging', 'Art Direction'],
      projects: [
        { title: 'Luxury Brand Identity', category: 'Branding', img: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?q=80&w=600' },
        { title: 'Premium Packaging Design', category: 'Packaging', img: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=600' },
        { title: 'Editorial Magazine', category: 'Editorial', img: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=600' },
      ],
      experience: [
        { role: 'Creative Director', company: 'Luxury Agency', date: '2020 - Présent', desc: 'Direction créative de marques premium' },
      ],
      testimonials: [
        { name: 'Marie L.', role: 'Brand Manager', text: 'Design d\'une élégance rare. Parfaitement aligné avec notre vision premium.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'L\'art du minimalisme en design', date: '8 Jan 2025', excerpt: 'Comment créer des designs minimalistes et impactants...' },
      ],
      style_config: {
        primary: '#000000', // Noir élégant
        fontBody: 'Playfair Display',
        fontHead: 'Playfair Display',
        radius: '0rem',
      },
      is_published: false,
    },
  },
  {
    id: 'tech-startup',
    name: 'Tech Startup',
    description: 'Design moderne et dynamique pour startups tech. Style jeune, énergique avec animations et couleurs vives',
    category: 'Tech',
    thumbnail: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600',
    data: {
      title: 'Portfolio Tech Startup',
      hero_data: {
        title: 'Building the Future.',
        subtitle: 'Fondateur de startup tech passionné par l\'innovation. Création de produits qui changent le monde.',
        ctaPrimary: 'Voir les produits',
        ctaSecondary: 'Rejoindre l\'aventure',
        bgImage: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Founder & CEO',
        email: 'hello@startup.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Entrepreneur tech avec une vision : démocratiser l\'innovation. Fondateur de plusieurs startups à succès.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Product Development', desc: 'Développement de produits innovants', icon: 'ph-rocket' },
        { title: 'Tech Consulting', desc: 'Conseil en technologies émergentes', icon: 'ph-code' },
        { title: 'Startup Mentoring', desc: 'Accompagnement de jeunes entrepreneurs', icon: 'ph-lightbulb' },
      ],
      skills: ['Product Strategy', 'Tech Leadership', 'Innovation', 'Scaling', 'Fundraising'],
      projects: [
        { title: 'AI SaaS Platform', category: 'SaaS', img: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=600' },
        { title: 'Mobile App Success', category: 'Mobile', img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=600' },
        { title: 'Blockchain Solution', category: 'Blockchain', img: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=600' },
      ],
      experience: [
        { role: 'Founder & CEO', company: 'Tech Startup', date: '2021 - Présent', desc: 'Création et développement d\'une startup tech innovante' },
        { role: 'Product Manager', company: 'Big Tech', date: '2018 - 2021', desc: 'Gestion de produits à grande échelle' },
      ],
      testimonials: [
        { name: 'Thomas B.', role: 'Investor', text: 'Visionnaire et exécuteur exceptionnel. Une startup à suivre !', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Comment lever des fonds pour sa startup', date: '15 Jan 2025', excerpt: 'Guide pratique pour les entrepreneurs...' },
      ],
      style_config: {
        primary: '#10B981', // Vert tech
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '1rem',
      },
      is_published: false,
    },
  },
  {
    id: 'creative-agency',
    name: 'Creative Agency',
    description: 'Design créatif et dynamique pour agences créatives. Style coloré, énergique avec animations et interactions',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=600',
    data: {
      title: 'Portfolio Creative Agency',
      hero_data: {
        title: 'We Create. You Inspire.',
        subtitle: 'Agence créative spécialisée dans le branding, le design digital et les campagnes créatives mémorables.',
        ctaPrimary: 'Voir nos réalisations',
        ctaSecondary: 'Travailler ensemble',
        bgImage: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Creative Director',
        email: 'hello@agency.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Directeur créatif avec 10 ans d\'expérience. Passionné par la création de marques et d\'expériences mémorables.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Branding & Identity', desc: 'Création d\'identités visuelles fortes', icon: 'ph-palette' },
        { title: 'Digital Campaigns', desc: 'Campagnes digitales créatives', icon: 'ph-megaphone' },
        { title: 'Creative Strategy', desc: 'Stratégie créative et storytelling', icon: 'ph-lightbulb' },
      ],
      skills: ['Branding', 'Creative Direction', 'Campaigns', 'Storytelling', 'Art Direction'],
      projects: [
        { title: 'Rebranding Global Brand', category: 'Branding', img: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?q=80&w=600' },
        { title: 'Viral Campaign Success', category: 'Campaign', img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=600' },
        { title: 'Creative Website', category: 'Web', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600' },
      ],
      experience: [
        { role: 'Creative Director', company: 'Creative Agency', date: '2019 - Présent', desc: 'Direction créative de projets majeurs' },
        { role: 'Senior Designer', company: 'Design Studio', date: '2015 - 2019', desc: 'Création de designs innovants' },
      ],
      testimonials: [
        { name: 'Julie M.', role: 'Marketing Director', text: 'Agence créative exceptionnelle. Résultats dépassant nos attentes !', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Les tendances créatives 2025', date: '18 Jan 2025', excerpt: 'Découvrez les tendances qui marqueront 2025...' },
      ],
      style_config: {
        primary: '#F59E0B', // Orange créatif
        fontBody: 'Manrope',
        fontHead: 'Manrope',
        radius: '1.25rem',
      },
      is_published: false,
    },
  },
  // Template Soft Pop Neo-Brutalism
  {
    id: 'soft-pop-neo-brutalism',
    name: 'Soft Pop Neo-Brutalism',
    description: 'Style audacieux et joueur avec couleurs saturées, formes arrondies, ombres dures et typographie bold. Parfait pour les créatifs qui veulent se démarquer',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=600',
    data: {
      title: 'Portfolio Soft Pop',
      hero_data: {
        title: 'Créatif. Audacieux. Mémorable.',
        subtitle: 'Designer qui ose sortir des sentiers battus avec un style "toy-like" mais professionnel. Chaque projet est une aventure visuelle unique.',
        ctaPrimary: 'Voir mes créations',
        ctaSecondary: 'On discute ?',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Creative Director',
        email: 'hello@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Passionné par le design audacieux et les couleurs vives. Je crée des expériences visuelles qui marquent les esprits avec un style "Soft Pop Neo-Brutalism".',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Brand Identity Bold', desc: 'Identités visuelles audacieuses avec couleurs saturées', icon: 'ph-paint-brush' },
        { title: 'UI/UX Playful', desc: 'Interfaces créatives avec micro-animations et effets', icon: 'ph-devices' },
        { title: 'Motion Design', desc: 'Animations et vidéos créatives avec style pop', icon: 'ph-film' },
      ],
      skills: ['Figma', 'After Effects', 'Illustrator', 'Framer Motion', 'Blender', 'Webflow'],
      projects: [
        { title: 'Rebranding Startup Pop', category: 'Branding', img: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?q=80&w=600' },
        { title: 'App Mobile Gaming', category: 'UI Design', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600' },
        { title: 'Site E-commerce Bold', category: 'Web Design', img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600' },
        { title: 'Packaging Design Coloré', category: 'Print Design', img: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=600' },
        { title: 'Landing Page Pop', category: 'Web Design', img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=600' },
        { title: 'Animation Brand', category: 'Motion', img: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=600' },
      ],
      experience: [
        { role: 'Creative Director', company: 'Design Studio', date: '2021 - Présent', desc: 'Direction créative sur des projets innovants avec style Neo-Brutalism' },
        { role: 'Senior Designer', company: 'Digital Agency', date: '2018 - 2021', desc: 'Création d\'identités visuelles audacieuses et interfaces créatives' },
      ],
      testimonials: [
        { name: 'Marie L.', role: 'CEO Startup', text: 'Un design qui sort vraiment du lot ! Notre rebranding a été un succès total avec ce style audacieux.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
        { name: 'Thomas M.', role: 'Product Manager', text: 'Créativité et professionnalisme au rendez-vous. Le style Soft Pop a transformé notre image.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Le Soft Pop Neo-Brutalism : Guide complet', date: '18 Déc 2024', excerpt: 'Découvrez ce style audacieux qui révolutionne le design moderne avec couleurs saturées et ombres dures...' },
        { title: 'Couleurs vives : Comment les utiliser', date: '10 Déc 2024', excerpt: 'Les secrets pour créer des palettes de couleurs impactantes dans le style Neo-Brutalism...' },
      ],
      style_config: {
        primary: '#00D4FF', // Electric Blue
        secondary: '#FFD93D', // Pastel Yellow
        accent: '#FF6B6B', // Coral
        background: '#FAFAFA', // Off-white
        fontBody: 'Space Grotesk',
        fontHead: 'Space Grotesk',
        radius: '2rem', // Bordures très arrondies
        shadow: 'hard', // Ombres dures (3px+)
        style: 'soft-pop-neo-brutalism', // Style identifier
      },
      is_published: false,
    },
  },
  // Template Playful Kinetic
  {
    id: 'playful-kinetic',
    name: 'Playful Kinetic',
    description: 'Style minimaliste joueur, clean brutalism avec couleurs vives. Design Notion-like mais coloré avec animations fluides et formes très arrondies',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=600',
    data: {
      title: 'Portfolio Playful',
      hero_data: {
        title: 'Créatif. Minimaliste. Dynamique.',
        subtitle: 'Designer qui allie simplicité et créativité. Un style clean brutalism avec une touche de couleur et d\'animation.',
        ctaPrimary: 'Découvrir',
        ctaSecondary: 'Contact',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'UI/UX Designer',
        email: 'hello@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Passionné par le design minimaliste mais coloré. Je crée des interfaces épurées avec des touches de créativité et d\'animation.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'UI Design Clean', desc: 'Interfaces minimalistes avec touches colorées', icon: 'ph-devices' },
        { title: 'Branding Coloré', desc: 'Identités visuelles sobres mais dynamiques', icon: 'ph-palette' },
        { title: 'Motion Design', desc: 'Animations fluides et micro-interactions', icon: 'ph-film' },
      ],
      skills: ['Figma', 'Framer', 'After Effects', 'Principle', 'Webflow', 'React'],
      projects: [
        { title: 'App Mobile Minimal', category: 'UI Design', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600' },
        { title: 'Site Portfolio Clean', category: 'Web Design', img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=600' },
        { title: 'Branding Coloré', category: 'Branding', img: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?q=80&w=600' },
        { title: 'Dashboard Notion-like', category: 'Web App', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600' },
        { title: 'Landing Page Kinetic', category: 'Web Design', img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600' },
        { title: 'Animation Micro', category: 'Motion', img: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=600' },
      ],
      experience: [
        { role: 'UI/UX Designer', company: 'Design Studio', date: '2020 - Présent', desc: 'Création d\'interfaces minimalistes avec style Playful Kinetic' },
        { role: 'Product Designer', company: 'Tech Startup', date: '2018 - 2020', desc: 'Design de produits avec approche clean brutalism' },
      ],
      testimonials: [
        { name: 'Sophie D.', role: 'Product Manager', text: 'Un design qui allie simplicité et créativité. Parfait pour notre produit !', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
        { name: 'Lucas P.', role: 'CEO', text: 'Le style Playful Kinetic a transformé notre interface. Épuré mais dynamique !', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Le Clean Brutalism : Guide pratique', date: '15 Déc 2024', excerpt: 'Découvrez comment allier minimalisme et créativité dans vos designs...' },
        { title: 'Animations fluides : Les meilleures pratiques', date: '8 Déc 2024', excerpt: 'Comment créer des micro-animations qui améliorent l\'expérience utilisateur...' },
      ],
      style_config: {
        primary: '#E3F53C', // Jaune Acide
        secondary: '#FF5A5A', // Rouge Vif
        accent: '#FFC02D', // Jaune Moutarde
        background: '#F2F4F8', // Gris Clair
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '100px', // Forme pillule pour boutons
        shadow: 'soft', // Ombres douces
        style: 'playful-kinetic', // Style identifier
      },
      is_published: false,
    },
  },
  // Template 3D Interactive
  {
    id: '3d-interactive',
    name: '3D Interactive',
    description: 'Portfolio avec scènes 3D interactives utilisant Spline. Design moderne avec effets 3D immersifs et animations fluides',
    category: 'Tech',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=600',
    data: {
      title: 'Portfolio 3D',
      hero_data: {
        title: 'Expériences 3D Immersives.',
        subtitle: 'Développeur créatif spécialisé dans les expériences 3D interactives. Je transforme vos idées en scènes 3D immersives avec Spline.',
        ctaPrimary: 'Explorer',
        ctaSecondary: 'Contact',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: '3D Developer',
        email: 'hello@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Passionné par la 3D interactive et les expériences immersives. Je crée des scènes 3D avec Spline pour des portfolios uniques.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: '3D Interactive', desc: 'Scènes 3D interactives avec Spline', icon: 'ph-cube' },
        { title: 'WebGL Development', desc: 'Développement WebGL et Three.js', icon: 'ph-code' },
        { title: 'Motion 3D', desc: 'Animations et interactions 3D', icon: 'ph-film' },
      ],
      skills: ['Spline', 'Three.js', 'WebGL', 'React', 'Framer Motion', 'Blender'],
      projects: [
        { title: 'Portfolio 3D Immersif', category: '3D Web', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600' },
        { title: 'Landing Page 3D', category: '3D Web', img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=600' },
        { title: 'App Interactive 3D', category: '3D Mobile', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600' },
        { title: 'Visualisation Produit 3D', category: '3D E-commerce', img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600' },
        { title: 'Expérience VR Web', category: 'VR/AR', img: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=600' },
        { title: 'Animation 3D Brand', category: '3D Motion', img: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?q=80&w=600' },
      ],
      experience: [
        { role: '3D Developer', company: 'Creative Studio', date: '2021 - Présent', desc: 'Développement d\'expériences 3D interactives avec Spline et Three.js' },
        { role: 'Frontend Developer', company: 'Tech Agency', date: '2019 - 2021', desc: 'Création d\'interfaces web avec intégration 3D' },
      ],
      testimonials: [
        { name: 'Emma R.', role: 'Creative Director', text: 'Les expériences 3D créées sont absolument époustouflantes ! Un niveau de qualité exceptionnel.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
        { name: 'Alex T.', role: 'Product Manager', text: 'L\'intégration 3D a transformé notre produit. Les utilisateurs adorent l\'expérience immersive !', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Spline 3D : Guide complet pour débutants', date: '20 Déc 2024', excerpt: 'Découvrez comment créer des scènes 3D interactives avec Spline pour vos projets web...' },
        { title: 'WebGL vs Spline : Comparaison', date: '12 Déc 2024', excerpt: 'Quand utiliser WebGL natif vs Spline pour vos projets 3D interactifs...' },
      ],
      style_config: {
        primary: '#6366F1', // Indigo moderne
        secondary: '#8B5CF6', // Violet
        accent: '#EC4899', // Rose
        background: '#000000', // Noir profond
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '1rem',
        shadow: 'glow', // Effets de lueur pour 3D
        style: '3d-interactive', // Style identifier
        splineScene: 'https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode', // URL de la scène Spline
      },
      is_published: false,
    },
  },
  // ============================================
  // VARIATIONS SOFT POP NEO-BRUTALISM (4 templates)
  // ============================================
  {
    id: 'neo-brutalism-electric',
    name: 'Neo-Brutalism Electric',
    description: 'Style Neo-Brutalism avec couleurs électriques vives, ombres dures prononcées et typographie extra-bold',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=600',
    data: {
      title: 'Portfolio Electric',
      hero_data: {
        title: 'ÉLECTRIQUE. AUDACIEUX. IMMÉDIAT.',
        subtitle: 'Designer qui pousse les limites avec des couleurs saturées et des formes géométriques hardcore.',
        ctaPrimary: 'VOIR MON TRAVAIL',
        ctaSecondary: 'CONTACT',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Creative Director',
        email: 'hello@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Spécialiste du design électrique et audacieux. Chaque projet est une explosion de couleurs et de formes.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Branding Électrique', desc: 'Identités visuelles avec couleurs saturées', icon: 'ph-lightning' },
        { title: 'UI Bold', desc: 'Interfaces avec ombres dures et formes arrondies', icon: 'ph-devices' },
        { title: 'Motion Brutal', desc: 'Animations hardcore et micro-interactions', icon: 'ph-film' },
      ],
      skills: ['Figma', 'After Effects', 'Illustrator', 'Framer Motion', 'Blender'],
      projects: [
        { title: 'Rebranding Startup', category: 'Branding', img: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?q=80&w=600' },
        { title: 'App Mobile Gaming', category: 'UI Design', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600' },
        { title: 'Site E-commerce Bold', category: 'Web Design', img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600' },
      ],
      experience: [
        { role: 'Creative Director', company: 'Design Studio', date: '2021 - Présent', desc: 'Direction créative avec style Neo-Brutalism électrique' },
      ],
      testimonials: [
        { name: 'Marie L.', role: 'CEO', text: 'Un design qui électrise ! Notre image de marque a été transformée.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Le Neo-Brutalism : Guide complet', date: '18 Déc 2024', excerpt: 'Découvrez ce style audacieux qui révolutionne le design...' },
      ],
      style_config: {
        primary: '#FF006E', // Rose électrique
        secondary: '#00F5FF', // Cyan électrique
        accent: '#FFD93D', // Jaune vif
        background: '#FFFFFF', // Blanc pur
        fontBody: 'Space Grotesk',
        fontHead: 'Space Grotesk',
        radius: '1rem',
        shadow: 'hard',
        style: 'neo-brutalism-electric',
      },
      is_published: false,
    },
  },
  {
    id: 'neo-brutalism-pastel',
    name: 'Neo-Brutalism Pastel',
    description: 'Style Neo-Brutalism avec palette pastel douce, ombres dures subtiles et formes très arrondies',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=600',
    data: {
      title: 'Portfolio Pastel',
      hero_data: {
        title: 'Douceur. Audace. Élégance.',
        subtitle: 'Designer qui allie la douceur des pastels avec la force du Neo-Brutalism. Un style unique et raffiné.',
        ctaPrimary: 'Découvrir',
        ctaSecondary: 'Contact',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Designer',
        email: 'hello@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Passionné par les couleurs pastel et le design audacieux. Je crée des expériences visuelles douces mais impactantes.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Branding Pastel', desc: 'Identités visuelles avec palette pastel', icon: 'ph-palette' },
        { title: 'UI Douce', desc: 'Interfaces pastel avec ombres subtiles', icon: 'ph-devices' },
        { title: 'Motion Soft', desc: 'Animations douces et fluides', icon: 'ph-film' },
      ],
      skills: ['Figma', 'After Effects', 'Illustrator', 'Framer Motion'],
      projects: [
        { title: 'Branding Pastel', category: 'Branding', img: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?q=80&w=600' },
        { title: 'App Mobile Soft', category: 'UI Design', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600' },
        { title: 'Site E-commerce Pastel', category: 'Web Design', img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600' },
      ],
      experience: [
        { role: 'Designer', company: 'Studio', date: '2020 - Présent', desc: 'Création de designs pastel avec style Neo-Brutalism' },
      ],
      testimonials: [
        { name: 'Sophie D.', role: 'Art Director', text: 'Un style unique qui allie douceur et audace parfaitement.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Pastel Neo-Brutalism : Le nouveau style', date: '15 Déc 2024', excerpt: 'Comment allier douceur et audace dans le design...' },
      ],
      style_config: {
        primary: '#FFB3D9', // Rose pastel
        secondary: '#B3E5FC', // Bleu pastel
        accent: '#FFF9C4', // Jaune pastel
        background: '#FFF8E1', // Crème
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '2.5rem', // Très arrondi
        shadow: 'soft',
        style: 'neo-brutalism-pastel',
      },
      is_published: false,
    },
  },
  {
    id: 'neo-brutalism-dark',
    name: 'Neo-Brutalism Dark',
    description: 'Style Neo-Brutalism sur fond sombre avec couleurs néon, ombres dures lumineuses et contraste élevé',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=600',
    data: {
      title: 'Portfolio Dark',
      hero_data: {
        title: 'SOMBRE. NÉON. BRUTAL.',
        subtitle: 'Designer qui explore le Neo-Brutalism sur fond sombre avec des accents néon et des ombres lumineuses.',
        ctaPrimary: 'EXPLORER',
        ctaSecondary: 'CONTACT',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Dark Designer',
        email: 'hello@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Spécialiste du design sombre avec accents néon. Je crée des expériences visuelles intenses et mémorables.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Branding Dark', desc: 'Identités visuelles sombres avec néon', icon: 'ph-lightning' },
        { title: 'UI Néon', desc: 'Interfaces sombres avec accents lumineux', icon: 'ph-devices' },
        { title: 'Motion Dark', desc: 'Animations sombres et intenses', icon: 'ph-film' },
      ],
      skills: ['Figma', 'After Effects', 'Illustrator', 'Framer Motion'],
      projects: [
        { title: 'Rebranding Dark', category: 'Branding', img: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?q=80&w=600' },
        { title: 'App Mobile Dark', category: 'UI Design', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600' },
        { title: 'Site E-commerce Néon', category: 'Web Design', img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600' },
      ],
      experience: [
        { role: 'Dark Designer', company: 'Studio', date: '2021 - Présent', desc: 'Création de designs sombres avec style Neo-Brutalism' },
      ],
      testimonials: [
        { name: 'Thomas M.', role: 'Product Manager', text: 'Un style sombre et intense qui marque les esprits !', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Neo-Brutalism Dark : Guide', date: '12 Déc 2024', excerpt: 'Comment créer des designs sombres avec style...' },
      ],
      style_config: {
        primary: '#00FF88', // Vert néon
        secondary: '#FF0080', // Rose néon
        accent: '#00D4FF', // Cyan néon
        background: '#0A0A0A', // Noir profond
        fontBody: 'Space Grotesk',
        fontHead: 'Space Grotesk',
        radius: '1.5rem',
        shadow: 'glow', // Ombres lumineuses
        style: 'neo-brutalism-dark',
      },
      is_published: false,
    },
  },
  {
    id: 'neo-brutalism-minimal',
    name: 'Neo-Brutalism Minimal',
    description: 'Style Neo-Brutalism épuré avec peu de couleurs, ombres dures subtiles et espace blanc généreux',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=600',
    data: {
      title: 'Portfolio Minimal Brutal',
      hero_data: {
        title: 'MINIMAL. BRUTAL. PUR.',
        subtitle: 'Designer qui allie minimalisme et Neo-Brutalism. Moins c\'est plus, mais avec impact.',
        ctaPrimary: 'VOIR',
        ctaSecondary: 'CONTACT',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Minimal Designer',
        email: 'hello@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Spécialiste du design minimal avec touche Neo-Brutalism. Simplicité et impact.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Branding Minimal', desc: 'Identités visuelles épurées', icon: 'ph-paint-brush' },
        { title: 'UI Clean', desc: 'Interfaces minimales avec impact', icon: 'ph-devices' },
        { title: 'Motion Subtle', desc: 'Animations subtiles et élégantes', icon: 'ph-film' },
      ],
      skills: ['Figma', 'After Effects', 'Illustrator', 'Framer Motion'],
      projects: [
        { title: 'Branding Minimal', category: 'Branding', img: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?q=80&w=600' },
        { title: 'App Mobile Clean', category: 'UI Design', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600' },
        { title: 'Site Minimal', category: 'Web Design', img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600' },
      ],
      experience: [
        { role: 'Minimal Designer', company: 'Studio', date: '2020 - Présent', desc: 'Création de designs minimalistes avec style Neo-Brutalism' },
      ],
      testimonials: [
        { name: 'Emma R.', role: 'Creative Director', text: 'Un style minimal mais impactant. Parfait équilibre !', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Minimal Neo-Brutalism', date: '10 Déc 2024', excerpt: 'Comment allier minimalisme et audace...' },
      ],
      style_config: {
        primary: '#000000', // Noir
        secondary: '#FFFFFF', // Blanc
        accent: '#FF6B6B', // Rouge unique
        background: '#FAFAFA', // Off-white
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '0.5rem', // Moins arrondi
        shadow: 'hard',
        style: 'neo-brutalism-minimal',
      },
      is_published: false,
    },
  },
  // ============================================
  // VARIATIONS PLAYFUL KINETIC (4 templates)
  // ============================================
  {
    id: 'playful-kinetic-bento',
    name: 'Playful Kinetic Bento',
    description: 'Style Playful Kinetic avec grille Bento colorée, animations fluides et formes très arrondies',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=600',
    data: {
      title: 'Portfolio Bento',
      hero_data: {
        title: 'Créatif. Organisé. Dynamique.',
        subtitle: 'Designer qui organise le contenu en grille Bento colorée avec animations fluides et interactions joueuses.',
        ctaPrimary: 'Explorer',
        ctaSecondary: 'Contact',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'UI/UX Designer',
        email: 'hello@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Passionné par les grilles Bento et les animations fluides. Je crée des interfaces organisées mais créatives.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'UI Bento', desc: 'Interfaces avec grille Bento colorée', icon: 'ph-grid-four' },
        { title: 'Motion Fluide', desc: 'Animations fluides et micro-interactions', icon: 'ph-film' },
        { title: 'Layout Créatif', desc: 'Mises en page organisées et créatives', icon: 'ph-layout' },
      ],
      skills: ['Figma', 'Framer', 'After Effects', 'Webflow', 'React'],
      projects: [
        { title: 'Dashboard Bento', category: 'UI Design', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600' },
        { title: 'App Mobile Bento', category: 'Mobile', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600' },
        { title: 'Site Portfolio Bento', category: 'Web Design', img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=600' },
      ],
      experience: [
        { role: 'UI/UX Designer', company: 'Studio', date: '2021 - Présent', desc: 'Création d\'interfaces Bento avec style Playful Kinetic' },
      ],
      testimonials: [
        { name: 'Lucas P.', role: 'CEO', text: 'Le style Bento a transformé notre interface. Organisé et créatif !', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Grille Bento : Guide complet', date: '14 Déc 2024', excerpt: 'Comment créer des interfaces avec grille Bento...' },
      ],
      style_config: {
        primary: '#E3F53C', // Jaune Acide
        secondary: '#FF5A5A', // Rouge Vif
        accent: '#FFC02D', // Jaune Moutarde
        background: '#F2F4F8', // Gris Clair
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '2rem', // Très arrondi
        shadow: 'soft',
        style: 'playful-kinetic-bento',
      },
      is_published: false,
    },
  },
  {
    id: 'playful-kinetic-glass',
    name: 'Playful Kinetic Glass',
    description: 'Style Playful Kinetic avec glassmorphism, couleurs vives et animations fluides',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=600',
    data: {
      title: 'Portfolio Glass',
      hero_data: {
        title: 'Transparent. Coloré. Fluide.',
        subtitle: 'Designer qui allie glassmorphism et couleurs vives avec animations fluides et effets de transparence.',
        ctaPrimary: 'Découvrir',
        ctaSecondary: 'Contact',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'UI Designer',
        email: 'hello@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Spécialiste du glassmorphism coloré. Je crée des interfaces transparentes avec couleurs vives et animations.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'UI Glass', desc: 'Interfaces avec glassmorphism coloré', icon: 'ph-sparkle' },
        { title: 'Motion Fluide', desc: 'Animations fluides et transparentes', icon: 'ph-film' },
        { title: 'Effects Modern', desc: 'Effets de transparence et blur', icon: 'ph-magic-wand' },
      ],
      skills: ['Figma', 'Framer', 'After Effects', 'CSS', 'React'],
      projects: [
        { title: 'App Glass', category: 'UI Design', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600' },
        { title: 'Site Glass', category: 'Web Design', img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=600' },
        { title: 'Dashboard Glass', category: 'Dashboard', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600' },
      ],
      experience: [
        { role: 'UI Designer', company: 'Studio', date: '2020 - Présent', desc: 'Création d\'interfaces glassmorphism avec style Playful Kinetic' },
      ],
      testimonials: [
        { name: 'Sophie D.', role: 'Product Manager', text: 'Le glassmorphism coloré est magnifique ! Interface moderne et fluide.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Glassmorphism Coloré', date: '13 Déc 2024', excerpt: 'Comment créer des interfaces transparentes colorées...' },
      ],
      style_config: {
        primary: '#E3F53C', // Jaune Acide
        secondary: '#FF5A5A', // Rouge Vif
        accent: '#00D4FF', // Cyan
        background: '#F2F4F8', // Gris Clair
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '2rem',
        shadow: 'soft',
        style: 'playful-kinetic-glass',
        glassmorphism: true, // Activer glassmorphism
      },
      is_published: false,
    },
  },
  {
    id: 'playful-kinetic-dark',
    name: 'Playful Kinetic Dark',
    description: 'Style Playful Kinetic sur fond sombre avec couleurs néon, animations fluides et formes arrondies',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=600',
    data: {
      title: 'Portfolio Dark Kinetic',
      hero_data: {
        title: 'Sombre. Coloré. Dynamique.',
        subtitle: 'Designer qui allie fond sombre et couleurs néon avec animations fluides et interactions joueuses.',
        ctaPrimary: 'Explorer',
        ctaSecondary: 'Contact',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Dark UI Designer',
        email: 'hello@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Spécialiste du design sombre avec couleurs néon. Je crée des interfaces sombres mais colorées et dynamiques.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'UI Dark', desc: 'Interfaces sombres avec néon', icon: 'ph-lightning' },
        { title: 'Motion Néon', desc: 'Animations fluides avec effets néon', icon: 'ph-film' },
        { title: 'Effects Glow', desc: 'Effets de lueur et néon', icon: 'ph-sparkle' },
      ],
      skills: ['Figma', 'Framer', 'After Effects', 'CSS', 'React'],
      projects: [
        { title: 'App Dark', category: 'UI Design', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600' },
        { title: 'Site Dark', category: 'Web Design', img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=600' },
        { title: 'Dashboard Dark', category: 'Dashboard', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600' },
      ],
      experience: [
        { role: 'Dark UI Designer', company: 'Studio', date: '2021 - Présent', desc: 'Création d\'interfaces sombres avec style Playful Kinetic' },
      ],
      testimonials: [
        { name: 'Alex T.', role: 'Product Manager', text: 'Le style dark avec néon est époustouflant ! Interface moderne et dynamique.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Dark Playful Kinetic', date: '11 Déc 2024', excerpt: 'Comment créer des interfaces sombres colorées...' },
      ],
      style_config: {
        primary: '#E3F53C', // Jaune Acide
        secondary: '#FF5A5A', // Rouge Vif
        accent: '#00D4FF', // Cyan
        background: '#0A0A0A', // Noir
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '2rem',
        shadow: 'glow',
        style: 'playful-kinetic-dark',
      },
      is_published: false,
    },
  },
  {
    id: 'playful-kinetic-minimal',
    name: 'Playful Kinetic Minimal',
    description: 'Style Playful Kinetic épuré avec peu de couleurs, animations subtiles et espace blanc',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=600',
    data: {
      title: 'Portfolio Minimal Kinetic',
      hero_data: {
        title: 'Minimal. Fluide. Élégant.',
        subtitle: 'Designer qui allie minimalisme et animations fluides. Simplicité avec une touche de mouvement.',
        ctaPrimary: 'Découvrir',
        ctaSecondary: 'Contact',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Minimal Designer',
        email: 'hello@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Spécialiste du design minimal avec animations fluides. Je crée des interfaces épurées mais dynamiques.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'UI Minimal', desc: 'Interfaces épurées avec animations', icon: 'ph-paint-brush' },
        { title: 'Motion Subtle', desc: 'Animations subtiles et élégantes', icon: 'ph-film' },
        { title: 'Layout Clean', desc: 'Mises en page épurées et aérées', icon: 'ph-layout' },
      ],
      skills: ['Figma', 'Framer', 'After Effects', 'CSS', 'React'],
      projects: [
        { title: 'App Minimal', category: 'UI Design', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600' },
        { title: 'Site Minimal', category: 'Web Design', img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=600' },
        { title: 'Dashboard Clean', category: 'Dashboard', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600' },
      ],
      experience: [
        { role: 'Minimal Designer', company: 'Studio', date: '2020 - Présent', desc: 'Création d\'interfaces minimales avec style Playful Kinetic' },
      ],
      testimonials: [
        { name: 'Emma R.', role: 'Creative Director', text: 'Le style minimal avec animations est parfait ! Épuré mais dynamique.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Minimal Playful Kinetic', date: '9 Déc 2024', excerpt: 'Comment allier minimalisme et animations...' },
      ],
      style_config: {
        primary: '#000000', // Noir
        secondary: '#E3F53C', // Jaune Acide (accent unique)
        accent: '#FFFFFF', // Blanc
        background: '#FFFFFF', // Blanc
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '100px', // Forme pillule
        shadow: 'none',
        style: 'playful-kinetic-minimal',
      },
      is_published: false,
    },
  },
  // ============================================
  // STYLES COMPLÈTEMENT DIFFÉRENTS (4 templates)
  // ============================================
  {
    id: 'glassmorphism-luxury',
    name: 'Glassmorphism Luxury',
    description: 'Style glassmorphism premium avec effets de transparence, blur et couleurs élégantes',
    category: 'Luxury',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=600',
    data: {
      title: 'Portfolio Luxury',
      hero_data: {
        title: 'Luxe. Transparent. Élégant.',
        subtitle: 'Designer qui crée des expériences premium avec glassmorphism, effets de transparence et couleurs raffinées.',
        ctaPrimary: 'Découvrir',
        ctaSecondary: 'Contact',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Luxury Designer',
        email: 'hello@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Spécialiste du design premium avec glassmorphism. Je crée des interfaces luxueuses et élégantes.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Branding Luxury', desc: 'Identités visuelles premium', icon: 'ph-crown' },
        { title: 'UI Premium', desc: 'Interfaces glassmorphism élégantes', icon: 'ph-devices' },
        { title: 'Motion Elegant', desc: 'Animations raffinées et fluides', icon: 'ph-film' },
      ],
      skills: ['Figma', 'After Effects', 'Illustrator', 'Framer Motion'],
      projects: [
        { title: 'Branding Luxury', category: 'Branding', img: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?q=80&w=600' },
        { title: 'App Premium', category: 'UI Design', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600' },
        { title: 'Site Luxury', category: 'Web Design', img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600' },
      ],
      experience: [
        { role: 'Luxury Designer', company: 'Studio', date: '2021 - Présent', desc: 'Création de designs premium avec glassmorphism' },
      ],
      testimonials: [
        { name: 'Sophie D.', role: 'Art Director', text: 'Le glassmorphism luxury est magnifique ! Interface premium et élégante.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Glassmorphism Luxury', date: '8 Déc 2024', excerpt: 'Comment créer des interfaces premium avec glassmorphism...' },
      ],
      style_config: {
        primary: '#8B5CF6', // Violet premium
        secondary: '#EC4899', // Rose élégant
        accent: '#F59E0B', // Or
        background: '#0F172A', // Bleu foncé
        fontBody: 'Inter',
        fontHead: 'Playfair Display',
        radius: '1.5rem',
        shadow: 'soft',
        style: 'glassmorphism-luxury',
        glassmorphism: true,
        blur: 'heavy', // Blur prononcé
      },
      is_published: false,
    },
  },
  {
    id: 'cyber-dark',
    name: 'Cyber Dark',
    description: 'Style cyberpunk sombre avec effets néon, grilles, typographie monospace et esthétique futuriste',
    category: 'Tech',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=600',
    data: {
      title: 'Portfolio Cyber',
      hero_data: {
        title: 'CYBER. FUTURISTE. IMMERSIF.',
        subtitle: 'Designer qui explore l\'esthétique cyberpunk avec effets néon, grilles et typographie monospace.',
        ctaPrimary: 'ACCÉDER',
        ctaSecondary: 'CONTACT',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Cyber Designer',
        email: 'hello@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Spécialiste du design cyberpunk. Je crée des expériences futuristes avec effets néon et esthétique cyber.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Branding Cyber', desc: 'Identités visuelles cyberpunk', icon: 'ph-circuit-board' },
        { title: 'UI Futuriste', desc: 'Interfaces avec effets néon et grilles', icon: 'ph-devices' },
        { title: 'Motion Cyber', desc: 'Animations futuristes et immersives', icon: 'ph-film' },
      ],
      skills: ['Figma', 'After Effects', 'Blender', 'Three.js', 'WebGL'],
      projects: [
        { title: 'Branding Cyber', category: 'Branding', img: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?q=80&w=600' },
        { title: 'App Cyber', category: 'UI Design', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600' },
        { title: 'Site Futuriste', category: 'Web Design', img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600' },
      ],
      experience: [
        { role: 'Cyber Designer', company: 'Studio', date: '2021 - Présent', desc: 'Création de designs cyberpunk avec effets néon' },
      ],
      testimonials: [
        { name: 'Thomas M.', role: 'Product Manager', text: 'Le style cyber est époustouflant ! Interface futuriste et immersive.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Design Cyberpunk', date: '7 Déc 2024', excerpt: 'Comment créer des interfaces cyberpunk avec effets néon...' },
      ],
      style_config: {
        primary: '#00FF41', // Vert néon cyber
        secondary: '#FF0080', // Rose néon
        accent: '#00D4FF', // Cyan néon
        background: '#000000', // Noir
        fontBody: 'JetBrains Mono',
        fontHead: 'JetBrains Mono',
        radius: '0rem', // Angles droits
        shadow: 'glow',
        style: 'cyber-dark',
        grid: true, // Grilles visibles
        monospace: true, // Typographie monospace
      },
      is_published: false,
    },
  },
  {
    id: 'retro-vaporwave',
    name: 'Retro Vaporwave',
    description: 'Style rétro vaporwave avec couleurs pastel néon, esthétique 80s/90s et effets de glitch',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=600',
    data: {
      title: 'Portfolio Vaporwave',
      hero_data: {
        title: 'RETRO. NÉON. VAPORWAVE.',
        subtitle: 'Designer qui revisite l\'esthétique 80s/90s avec couleurs pastel néon, effets de glitch et ambiance vaporwave.',
        ctaPrimary: 'EXPLORER',
        ctaSecondary: 'CONTACT',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Vaporwave Designer',
        email: 'hello@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Spécialiste du design vaporwave. Je crée des expériences rétro-futuristes avec couleurs pastel néon.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Branding Vaporwave', desc: 'Identités visuelles rétro-futuristes', icon: 'ph-sun' },
        { title: 'UI Retro', desc: 'Interfaces avec esthétique 80s/90s', icon: 'ph-devices' },
        { title: 'Motion Glitch', desc: 'Animations avec effets de glitch', icon: 'ph-film' },
      ],
      skills: ['Figma', 'After Effects', 'Illustrator', 'Photoshop'],
      projects: [
        { title: 'Branding Vaporwave', category: 'Branding', img: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?q=80&w=600' },
        { title: 'App Retro', category: 'UI Design', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600' },
        { title: 'Site Vaporwave', category: 'Web Design', img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600' },
      ],
      experience: [
        { role: 'Vaporwave Designer', company: 'Studio', date: '2021 - Présent', desc: 'Création de designs vaporwave avec esthétique rétro' },
      ],
      testimonials: [
        { name: 'Marie L.', role: 'CEO', text: 'Le style vaporwave est unique ! Interface rétro-futuriste et mémorable.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Design Vaporwave', date: '6 Déc 2024', excerpt: 'Comment créer des interfaces vaporwave avec esthétique 80s...' },
      ],
      style_config: {
        primary: '#FF006E', // Rose néon
        secondary: '#00F5FF', // Cyan néon
        accent: '#8338EC', // Violet néon
        background: '#0A0A0A', // Noir
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '0.5rem',
        shadow: 'glow',
        style: 'retro-vaporwave',
        gradient: true, // Gradients vaporwave
        glitch: true, // Effets de glitch
      },
      is_published: false,
    },
  },
  {
    id: 'organic-nature',
    name: 'Organic Nature',
    description: 'Style organique avec formes fluides, couleurs naturelles, typographie douce et esthétique biophilique',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=600',
    data: {
      title: 'Portfolio Nature',
      hero_data: {
        title: 'Organique. Naturel. Fluide.',
        subtitle: 'Designer qui s\'inspire de la nature avec formes fluides, couleurs organiques et esthétique biophilique.',
        ctaPrimary: 'Découvrir',
        ctaSecondary: 'Contact',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Nature Designer',
        email: 'hello@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Spécialiste du design organique. Je crée des expériences inspirées de la nature avec formes fluides et couleurs douces.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Branding Nature', desc: 'Identités visuelles organiques', icon: 'ph-leaf' },
        { title: 'UI Fluide', desc: 'Interfaces avec formes organiques', icon: 'ph-devices' },
        { title: 'Motion Nature', desc: 'Animations fluides et naturelles', icon: 'ph-film' },
      ],
      skills: ['Figma', 'After Effects', 'Illustrator', 'Blender'],
      projects: [
        { title: 'Branding Nature', category: 'Branding', img: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?q=80&w=600' },
        { title: 'App Organique', category: 'UI Design', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600' },
        { title: 'Site Nature', category: 'Web Design', img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600' },
      ],
      experience: [
        { role: 'Nature Designer', company: 'Studio', date: '2021 - Présent', desc: 'Création de designs organiques inspirés de la nature' },
      ],
      testimonials: [
        { name: 'Emma R.', role: 'Creative Director', text: 'Le style organique est apaisant ! Interface naturelle et fluide.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Design Organique', date: '5 Déc 2024', excerpt: 'Comment créer des interfaces inspirées de la nature...' },
      ],
      style_config: {
        primary: '#10B981', // Vert nature
        secondary: '#F59E0B', // Orange terre
        accent: '#8B5CF6', // Violet doux
        background: '#F9FAFB', // Blanc cassé
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '3rem', // Très arrondi (formes fluides)
        shadow: 'soft',
        style: 'organic-nature',
        organic: true, // Formes organiques
        biophilic: true, // Esthétique biophilique
      },
      is_published: false,
    },
  },

  // Template Soft Pop Neo-Brutalism - Electric Blue (Variation principale du prompt)
  {
    id: 'soft-pop-neo-brutalism-electric-blue',
    name: 'Soft Pop Electric Blue',
    description: 'Style Soft Pop Neo-Brutalism avec Electric Blue comme couleur principale. Ombres dures, bordures épaisses, typographie bold Grotesk. Parfait pour les portfolios créatifs audacieux.',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=600',
    data: {
      title: 'Portfolio Electric Blue',
      hero_data: {
        title: 'Créatif. Audacieux. Mémorable.',
        subtitle: 'Designer qui ose sortir des sentiers battus avec un style "toy-like" mais professionnel. Chaque projet est une aventure visuelle unique.',
        ctaPrimary: 'Voir mes créations',
        ctaSecondary: 'On discute ?',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Creative Director',
        email: 'hello@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Passionné par le design audacieux et les couleurs vives. Je crée des expériences visuelles qui marquent les esprits avec un style "Soft Pop Neo-Brutalism".',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Brand Identity Bold', desc: 'Identités visuelles audacieuses avec couleurs saturées', icon: 'ph-paint-brush' },
        { title: 'UI/UX Playful', desc: 'Interfaces créatives avec micro-animations et effets', icon: 'ph-devices' },
        { title: 'Motion Design', desc: 'Animations et vidéos créatives avec style pop', icon: 'ph-film' },
      ],
      skills: ['Figma', 'After Effects', 'Illustrator', 'Framer Motion', 'Blender', 'Webflow'],
      projects: [
        { title: 'Rebranding Startup Pop', category: 'Branding', img: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?q=80&w=600' },
        { title: 'App Mobile Gaming', category: 'UI Design', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600' },
        { title: 'Site E-commerce Bold', category: 'Web Design', img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600' },
        { title: 'Packaging Design Coloré', category: 'Print Design', img: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=600' },
        { title: 'Landing Page Pop', category: 'Web Design', img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=600' },
        { title: 'Animation Brand', category: 'Motion', img: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=600' },
      ],
      experience: [
        { role: 'Creative Director', company: 'Design Studio', date: '2021 - Présent', desc: 'Direction créative sur des projets innovants avec style Neo-Brutalism' },
        { role: 'Senior Designer', company: 'Digital Agency', date: '2018 - 2021', desc: 'Création d\'identités visuelles audacieuses et interfaces créatives' },
      ],
      testimonials: [
        { name: 'Marie L.', role: 'CEO Startup', text: 'Un design qui sort vraiment du lot ! Notre rebranding a été un succès total avec ce style audacieux.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
        { name: 'Thomas M.', role: 'Product Manager', text: 'Créativité et professionnalisme au rendez-vous. Le style Soft Pop a transformé notre image.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Le Soft Pop Neo-Brutalism : Guide complet', date: '18 Déc 2024', excerpt: 'Découvrez ce style audacieux qui révolutionne le design moderne avec couleurs saturées et ombres dures...' },
        { title: 'Couleurs vives : Comment les utiliser', date: '10 Déc 2024', excerpt: 'Les secrets pour créer des palettes de couleurs impactantes dans le style Neo-Brutalism...' },
      ],
      style_config: {
        primary: '#00D4FF', // Electric Blue (couleur principale du prompt)
        secondary: '#FFD93D', // Pastel Yellow
        accent: '#FF6B6B', // Coral
        background: '#FAFAFA', // Off-white background
        fontBody: 'Space Grotesk',
        fontHead: 'Space Grotesk',
        radius: '2rem', // Large rounded rectangles
        shadow: 'hard', // Hard drop shadows (no blur) - 3px+
        style: 'soft-pop-neo-brutalism-electric-blue',
      },
      is_published: false,
    },
  },

  // Template Soft Pop Neo-Brutalism - Pastel Yellow
  {
    id: 'soft-pop-neo-brutalism-pastel-yellow',
    name: 'Soft Pop Pastel Yellow',
    description: 'Variation Soft Pop avec Pastel Yellow comme couleur principale. Style "toy-like" professionnel avec ombres dures et bordures épaisses.',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=600',
    data: {
      title: 'Portfolio Pastel Yellow',
      hero_data: {
        title: 'Créatif. Joyeux. Impactant.',
        subtitle: 'Designer qui apporte de la joie et de l\'énergie avec un style "Soft Pop Neo-Brutalism" basé sur le Pastel Yellow.',
        ctaPrimary: 'Découvrir',
        ctaSecondary: 'Contact',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Brand Designer',
        email: 'hello@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Spécialisé dans le design joyeux et énergique. Je crée des identités visuelles qui rayonnent avec le style Soft Pop.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Branding Joyeux', desc: 'Identités visuelles énergiques et mémorables', icon: 'ph-palette' },
        { title: 'UI Colorful', desc: 'Interfaces créatives avec couleurs saturées', icon: 'ph-devices' },
        { title: 'Illustration Pop', desc: 'Illustrations audacieuses style Neo-Brutalism', icon: 'ph-paint-brush' },
      ],
      skills: ['Figma', 'Illustrator', 'Procreate', 'Framer Motion', 'After Effects'],
      projects: [
        { title: 'Brand Identity Yellow', category: 'Branding', img: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?q=80&w=600' },
        { title: 'App Mobile Joyeuse', category: 'UI Design', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600' },
        { title: 'Packaging Coloré', category: 'Print Design', img: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=600' },
        { title: 'Site E-commerce Pop', category: 'Web Design', img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600' },
        { title: 'Landing Page Bold', category: 'Web Design', img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=600' },
        { title: 'Animation Joyeuse', category: 'Motion', img: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=600' },
      ],
      experience: [
        { role: 'Brand Designer', company: 'Creative Studio', date: '2020 - Présent', desc: 'Création d\'identités visuelles joyeuses et impactantes' },
        { role: 'UI Designer', company: 'Digital Agency', date: '2017 - 2020', desc: 'Design d\'interfaces créatives et colorées' },
      ],
      testimonials: [
        { name: 'Sophie D.', role: 'Founder', text: 'Le style Pastel Yellow a transformé notre marque ! Énergique et professionnel.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
        { name: 'Lucas P.', role: 'Marketing Director', text: 'Un design qui respire la joie et la créativité. Parfait pour notre image.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Pastel Yellow : La couleur de la joie', date: '15 Déc 2024', excerpt: 'Comment utiliser le Pastel Yellow dans le design moderne...' },
      ],
      style_config: {
        primary: '#FFD93D', // Pastel Yellow (couleur principale)
        secondary: '#00D4FF', // Electric Blue
        accent: '#FF6B6B', // Coral
        background: '#FAFAFA', // Off-white
        fontBody: 'Space Grotesk',
        fontHead: 'Space Grotesk',
        radius: '2rem', // Large rounded rectangles
        shadow: 'hard', // Hard drop shadows (3px+)
        style: 'soft-pop-neo-brutalism-pastel-yellow',
      },
      is_published: false,
    },
  },

  // Template Soft Pop Neo-Brutalism - Coral
  {
    id: 'soft-pop-neo-brutalism-coral',
    name: 'Soft Pop Coral',
    description: 'Variation Soft Pop avec Coral comme couleur principale. Style audacieux et chaleureux avec ombres dures et typographie bold.',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=600',
    data: {
      title: 'Portfolio Coral',
      hero_data: {
        title: 'Bold. Chaleureux. Mémorable.',
        subtitle: 'Designer qui crée des expériences visuelles chaleureuses et impactantes avec le style Soft Pop Neo-Brutalism en Coral.',
        ctaPrimary: 'Voir mes projets',
        ctaSecondary: 'Me contacter',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Creative Designer',
        email: 'hello@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Passionné par le design chaleureux et audacieux. Je crée des identités visuelles qui marquent avec le style Coral.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Brand Identity Warm', desc: 'Identités visuelles chaleureuses et audacieuses', icon: 'ph-paint-brush' },
        { title: 'UI Design Bold', desc: 'Interfaces créatives avec style Coral', icon: 'ph-devices' },
        { title: 'Motion Design', desc: 'Animations dynamiques et colorées', icon: 'ph-film' },
      ],
      skills: ['Figma', 'After Effects', 'Illustrator', 'Framer Motion', 'Principle'],
      projects: [
        { title: 'Rebranding Coral', category: 'Branding', img: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?q=80&w=600' },
        { title: 'App Mobile Warm', category: 'UI Design', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600' },
        { title: 'Site E-commerce Bold', category: 'Web Design', img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600' },
        { title: 'Packaging Design', category: 'Print Design', img: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=600' },
        { title: 'Landing Page Pop', category: 'Web Design', img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=600' },
        { title: 'Animation Colorée', category: 'Motion', img: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=600' },
      ],
      experience: [
        { role: 'Creative Designer', company: 'Design Studio', date: '2019 - Présent', desc: 'Création d\'identités visuelles chaleureuses et impactantes' },
        { role: 'UI Designer', company: 'Agency', date: '2016 - 2019', desc: 'Design d\'interfaces créatives et colorées' },
      ],
      testimonials: [
        { name: 'Emma R.', role: 'CEO', text: 'Le style Coral est parfait ! Chaleureux et professionnel à la fois.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
        { name: 'Alex M.', role: 'Founder', text: 'Un design qui respire la créativité et l\'audace. Excellent travail !', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Coral : La couleur de l\'audace', date: '12 Déc 2024', excerpt: 'Comment utiliser le Coral dans le design moderne...' },
      ],
      style_config: {
        primary: '#FF6B6B', // Coral (couleur principale)
        secondary: '#00D4FF', // Electric Blue
        accent: '#FFD93D', // Pastel Yellow
        background: '#FAFAFA', // Off-white
        fontBody: 'Space Grotesk',
        fontHead: 'Space Grotesk',
        radius: '2rem', // Large rounded rectangles
        shadow: 'hard', // Hard drop shadows (3px+)
        style: 'soft-pop-neo-brutalism-coral',
      },
      is_published: false,
    },
  },

  // Template Soft Pop Neo-Brutalism - Mint
  {
    id: 'soft-pop-neo-brutalism-mint',
    name: 'Soft Pop Mint',
    description: 'Variation Soft Pop avec Mint comme couleur principale. Style frais et moderne avec ombres dures et bordures épaisses.',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=600',
    data: {
      title: 'Portfolio Mint',
      hero_data: {
        title: 'Frais. Moderne. Impactant.',
        subtitle: 'Designer qui crée des expériences visuelles fraîches et modernes avec le style Soft Pop Neo-Brutalism en Mint.',
        ctaPrimary: 'Découvrir',
        ctaSecondary: 'Contact',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'UI/UX Designer',
        email: 'hello@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Spécialisé dans le design moderne et frais. Je crée des interfaces qui respirent avec le style Mint.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'UI Design Fresh', desc: 'Interfaces modernes et fraîches', icon: 'ph-devices' },
        { title: 'Branding Modern', desc: 'Identités visuelles contemporaines', icon: 'ph-palette' },
        { title: 'Motion Design', desc: 'Animations fluides et modernes', icon: 'ph-film' },
      ],
      skills: ['Figma', 'Framer', 'After Effects', 'Principle', 'Webflow'],
      projects: [
        { title: 'App Mobile Fresh', category: 'UI Design', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600' },
        { title: 'Brand Identity Mint', category: 'Branding', img: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?q=80&w=600' },
        { title: 'Site Portfolio Modern', category: 'Web Design', img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=600' },
        { title: 'Packaging Design', category: 'Print Design', img: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=600' },
        { title: 'Landing Page Fresh', category: 'Web Design', img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600' },
        { title: 'Animation Modern', category: 'Motion', img: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=600' },
      ],
      experience: [
        { role: 'UI/UX Designer', company: 'Tech Studio', date: '2021 - Présent', desc: 'Création d\'interfaces modernes et fraîches' },
        { role: 'Product Designer', company: 'Startup', date: '2018 - 2021', desc: 'Design de produits digitaux innovants' },
      ],
      testimonials: [
        { name: 'Julie L.', role: 'Product Manager', text: 'Le style Mint est parfait ! Frais et professionnel.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
        { name: 'Marc D.', role: 'CTO', text: 'Un design moderne qui respire la fraîcheur. Excellent !', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Mint : La couleur de la modernité', date: '8 Déc 2024', excerpt: 'Comment utiliser le Mint dans le design contemporain...' },
      ],
      style_config: {
        primary: '#4ECDC4', // Mint (couleur principale)
        secondary: '#00D4FF', // Electric Blue
        accent: '#FFD93D', // Pastel Yellow
        background: '#FAFAFA', // Off-white
        fontBody: 'Space Grotesk',
        fontHead: 'Space Grotesk',
        radius: '2rem', // Large rounded rectangles
        shadow: 'hard', // Hard drop shadows (3px+)
        style: 'soft-pop-neo-brutalism-mint',
      },
      is_published: false,
    },
  },

  // Template Soft Pop Neo-Brutalism - Multi-Color (Toutes les couleurs du prompt)
  {
    id: 'soft-pop-neo-brutalism-multicolor',
    name: 'Soft Pop Multi-Color',
    description: 'Variation Soft Pop avec toutes les couleurs du prompt (Electric Blue, Pastel Yellow, Coral, Mint). Style maximaliste et audacieux.',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=600',
    data: {
      title: 'Portfolio Multi-Color',
      hero_data: {
        title: 'Bold. Coloré. Maximaliste.',
        subtitle: 'Designer qui ose toutes les couleurs avec le style Soft Pop Neo-Brutalism. Un mélange audacieux d\'Electric Blue, Pastel Yellow, Coral et Mint.',
        ctaPrimary: 'Explorer',
        ctaSecondary: 'Contact',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Creative Director',
        email: 'hello@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Passionné par le design maximaliste et coloré. Je crée des expériences visuelles qui explosent de couleurs avec le style Soft Pop.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#' },
      },
      services: [
        { title: 'Brand Identity Maximalist', desc: 'Identités visuelles colorées et audacieuses', icon: 'ph-paint-brush' },
        { title: 'UI/UX Colorful', desc: 'Interfaces créatives avec palette multi-couleurs', icon: 'ph-devices' },
        { title: 'Motion Design Pop', desc: 'Animations dynamiques et colorées', icon: 'ph-film' },
      ],
      skills: ['Figma', 'After Effects', 'Illustrator', 'Framer Motion', 'Blender', 'Webflow'],
      projects: [
        { title: 'Rebranding Coloré', category: 'Branding', img: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?q=80&w=600' },
        { title: 'App Mobile Pop', category: 'UI Design', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600' },
        { title: 'Site E-commerce Bold', category: 'Web Design', img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600' },
        { title: 'Packaging Multi-Color', category: 'Print Design', img: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=600' },
        { title: 'Landing Page Pop', category: 'Web Design', img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=600' },
        { title: 'Animation Colorée', category: 'Motion', img: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=600' },
      ],
      experience: [
        { role: 'Creative Director', company: 'Design Studio', date: '2020 - Présent', desc: 'Direction créative sur des projets maximalistes et colorés' },
        { role: 'Senior Designer', company: 'Digital Agency', date: '2017 - 2020', desc: 'Création d\'identités visuelles audacieuses et colorées' },
      ],
      testimonials: [
        { name: 'Sarah K.', role: 'CEO', text: 'Le style Multi-Color est incroyable ! Audacieux et mémorable.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
        { name: 'David P.', role: 'Founder', text: 'Un design qui sort vraiment du lot ! Les couleurs sont parfaites.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Multi-Color : L\'art du maximalisme', date: '20 Déc 2024', excerpt: 'Comment combiner toutes les couleurs du Soft Pop...' },
      ],
      style_config: {
        primary: '#00D4FF', // Electric Blue (couleur principale)
        secondary: '#FFD93D', // Pastel Yellow
        accent: '#FF6B6B', // Coral
        background: '#FAFAFA', // Off-white
        fontBody: 'Space Grotesk',
        fontHead: 'Space Grotesk',
        radius: '2rem', // Large rounded rectangles
        shadow: 'hard', // Hard drop shadows (3px+)
        style: 'soft-pop-neo-brutalism-multicolor',
        gradient: true, // Activer gradients pour multi-couleurs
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
