import { PortfolioTemplate } from './templates';

/**
 * TEMPLATES MODERNES VARIÉS
 * 
 * Ces templates sont radicalement différents les uns des autres :
 * - Différences structurelles (layouts, grilles, sections)
 * - Différences visuelles (typographie, espacements, effets)
 * - Différences conceptuelles (approche du design)
 * 
 * Collection de templates modernes avec styles visuels distincts
 */

export const modernTemplates: PortfolioTemplate[] = [
  // ========================================
  // 1. SAAS MODERN LANDING
  // ========================================
  {
    id: 'saas-modern-landing',
    name: 'SaaS Modern Landing',
    description: 'Layout moderne type SaaS avec hero section large, features en grille, et CTA stratégiques. Parfait pour produits tech et startups.',
    category: 'SaaS',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&h=600&fit=crop',
    data: {
      title: 'SaaS Portfolio',
      hero_data: {
        title: 'Build faster. Ship smarter.',
        subtitle: 'Créateur de produits SaaS qui transforment la façon dont les équipes travaillent. Design centré utilisateur et développement agile.',
        ctaPrimary: 'Démarrer un projet',
        ctaSecondary: 'Voir les projets',
        bgImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000',
      },
      profile_data: {
        name: 'Alex Tech',
        role: 'Product Designer & Developer',
        email: 'alex@saasportfolio.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Spécialisé dans la création de produits SaaS performants avec une approche data-driven et user-centric.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#', facebook: '#', gmail: '#' },
      },
      services: [
        { title: 'Product Design', desc: 'Design de produits SaaS de la recherche à l\'implémentation', icon: 'ph-devices' },
        { title: 'UI/UX Design', desc: 'Interfaces utilisateur intuitives et expériences mémorables', icon: 'ph-paint-brush' },
        { title: 'Frontend Development', desc: 'Développement React/Next.js avec focus performance', icon: 'ph-code' },
        { title: 'Design Systems', desc: 'Systèmes de design scalables pour équipes', icon: 'ph-grid-four' },
      ],
      skills: ['Figma', 'React', 'TypeScript', 'Next.js', 'Design Systems', 'User Research', 'Prototyping'],
      projects: [
        {
          title: 'Task Management SaaS',
          category: 'SaaS Product',
          img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600',
        },
        {
          title: 'Analytics Dashboard',
          category: 'Data Visualization',
          img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600',
        },
        {
          title: 'Team Collaboration Tool',
          category: 'SaaS Product',
          img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600',
        },
        {
          title: 'CRM Platform Redesign',
          category: 'Enterprise SaaS',
          img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Senior Product Designer',
          company: 'Tech Startup',
          date: '2022 - Présent',
          desc: 'Lead design sur produits SaaS B2B, équipe de 15 personnes',
        },
        {
          role: 'UI/UX Designer',
          company: 'Digital Agency',
          date: '2020 - 2022',
          desc: 'Design d\'interfaces pour clients SaaS et startups tech',
        },
      ],
      testimonials: [
        {
          name: 'Sarah Chen',
          role: 'CEO',
          text: 'Alex a transformé notre produit SaaS. L\'engagement utilisateur a augmenté de 300%.',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400',
        },
      ],
      blog_posts: [
        {
          title: '10 principes de design pour produits SaaS performants',
          date: '15 Jan 2025',
          excerpt: 'Les meilleures pratiques pour créer des interfaces SaaS qui convertissent...',
        },
      ],
      style_config: {
        primary: '#6366f1', // Indigo (clair)
        primaryDark: '#818CF8', // Indigo plus clair (dark)
        secondary: '#8b5cf6', // Violet (clair)
        secondaryDark: '#A78BFA', // Violet plus clair (dark)
        accent: '#ec4899', // Rose (clair)
        accentDark: '#F472B6', // Rose plus clair (dark)
        background: '#ffffff', // Blanc (clair)
        backgroundDark: '#0F172A', // Bleu foncé (dark)
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '0.75rem',
        shadow: 'soft',
        style: 'saas-modern',
        grid: false,
      },
      is_published: false,
    },
  },

  // ========================================
  // 2. KINETIC TYPOGRAPHY
  // ========================================
  {
    id: 'kinetic-typography',
    name: 'Kinetic Typography',
    description: 'Focus sur la typographie animée et expressive. Layout minimaliste avec texte en mouvement et hiérarchie typographique forte.',
    category: 'Interactive',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=800&h=600&fit=crop',
    data: {
      title: 'Typography Portfolio',
      hero_data: {
        title: 'TYPE IN MOTION',
        subtitle: 'Designer typographique spécialisé dans les animations de texte et la communication visuelle expressive.',
        ctaPrimary: 'EXPLORE',
        ctaSecondary: 'CONTACT',
        bgImage: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=2000',
      },
      profile_data: {
        name: 'Maya Type',
        role: 'Typography Designer',
        email: 'maya@typeportfolio.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Passionnée par la typographie animée et les mots en mouvement. Chaque lettre raconte une histoire.',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#', facebook: '#', gmail: '#' },
      },
      services: [
        { title: 'Typography Design', desc: 'Création de systèmes typographiques uniques', icon: 'ph-text-aa' },
        { title: 'Motion Typography', desc: 'Animations de texte expressives et narratives', icon: 'ph-film-strip' },
        { title: 'Brand Typography', desc: 'Identités typographiques pour marques', icon: 'ph-pen-nib' },
        { title: 'Editorial Design', desc: 'Mise en page et design éditorial', icon: 'ph-book-open' },
      ],
      skills: ['Typography', 'After Effects', 'Figma', 'Lettering', 'Motion Design', 'Editorial Design'],
      projects: [
        {
          title: 'Animated Brand Identity',
          category: 'Motion Typography',
          img: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=600',
        },
        {
          title: 'Editorial Magazine Layout',
          category: 'Editorial Design',
          img: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=600',
        },
        {
          title: 'Kinetic Logo Animation',
          category: 'Motion Design',
          img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=600',
        },
        {
          title: 'Custom Typeface Design',
          category: 'Typography',
          img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Senior Typography Designer',
          company: 'Design Studio',
          date: '2021 - Présent',
          desc: 'Création de systèmes typographiques pour grandes marques',
        },
      ],
      testimonials: [],
      blog_posts: [
        {
          title: 'L\'art de la typographie animée',
          date: '20 Jan 2025',
          excerpt: 'Comment créer des animations de texte qui captivent et communiquent efficacement...',
        },
      ],
      style_config: {
        primary: '#000000', // Noir (clair)
        primaryDark: '#ffffff', // Blanc (dark)
        secondary: '#ffffff', // Blanc (clair)
        secondaryDark: '#000000', // Noir (dark)
        accent: '#ff0000', // Rouge (clair)
        accentDark: '#ff4444', // Rouge plus clair (dark)
        background: '#ffffff', // Blanc (clair)
        backgroundDark: '#0A0A0A', // Noir profond (dark)
        fontBody: 'Space Grotesk',
        fontHead: 'Space Grotesk',
        radius: '0',
        shadow: 'none',
        style: 'kinetic-typography',
        grid: false,
        monospace: false,
      },
      is_published: false,
    },
  },

  // ========================================
  // 3. BENTO GRIDS
  // ========================================
  {
    id: 'bento-grids',
    name: 'Bento Grids',
    description: 'Layout en grille Bento avec cartes de tailles variées. Parfait pour présenter projets, services et contenus de manière visuelle et organisée.',
    category: 'Dashboard',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&h=600&fit=crop',
    data: {
      title: 'Bento Portfolio',
      hero_data: {
        title: 'Work that speaks',
        subtitle: 'Portfolio organisé en grille Bento pour une navigation visuelle et intuitive à travers mes projets et compétences.',
        ctaPrimary: 'Explorer',
        ctaSecondary: 'Contact',
        bgImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000',
      },
      profile_data: {
        name: 'Jordan Grid',
        role: 'Product Designer',
        email: 'jordan@bentoportfolio.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Designer spécialisé dans les interfaces dashboard et layouts en grille. Organisation visuelle et clarté.',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#', facebook: '#', gmail: '#' },
      },
      services: [
        { title: 'Dashboard Design', desc: 'Interfaces dashboard modernes et fonctionnelles', icon: 'ph-gauge' },
        { title: 'Data Visualization', desc: 'Visualisation de données complexes et claires', icon: 'ph-chart-bar' },
        { title: 'Layout Systems', desc: 'Systèmes de grille et layouts adaptatifs', icon: 'ph-grid-four' },
        { title: 'UI Components', desc: 'Bibliothèques de composants réutilisables', icon: 'ph-stack' },
      ],
      skills: ['Figma', 'React', 'Design Systems', 'Data Viz', 'Grid Layouts', 'Component Design'],
      projects: [
        {
          title: 'Analytics Dashboard',
          category: 'Dashboard',
          img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600',
        },
        {
          title: 'Project Management Tool',
          category: 'SaaS',
          img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600',
        },
        {
          title: 'Financial Dashboard',
          category: 'Finance',
          img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600',
        },
        {
          title: 'Design System Library',
          category: 'Design System',
          img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600',
        },
        {
          title: 'E-commerce Admin',
          category: 'E-commerce',
          img: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=600',
        },
        {
          title: 'Team Collaboration Hub',
          category: 'Collaboration',
          img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Lead Product Designer',
          company: 'Tech Company',
          date: '2023 - Présent',
          desc: 'Design de dashboards et systèmes de design pour produits B2B',
        },
      ],
      testimonials: [],
      blog_posts: [
        {
          title: 'Créer des layouts Bento efficaces',
          date: '18 Jan 2025',
          excerpt: 'Guide complet pour organiser vos contenus en grille Bento moderne...',
        },
      ],
      style_config: {
        primary: '#3b82f6', // Bleu (clair)
        primaryDark: '#60A5FA', // Bleu plus clair (dark)
        secondary: '#64748b', // Gris-bleu (clair)
        secondaryDark: '#94A3B8', // Gris-bleu plus clair (dark)
        accent: '#8b5cf6', // Violet (clair)
        accentDark: '#A78BFA', // Violet plus clair (dark)
        background: '#f8fafc', // Gris très clair (clair)
        backgroundDark: '#1E293B', // Bleu-gris foncé (dark)
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '1rem',
        shadow: 'soft',
        style: 'bento-grids',
        grid: true,
      },
      is_published: false,
    },
  },

  // ========================================
  // 4. BIG TYPOGRAPHY
  // ========================================
  {
    id: 'big-typography',
    name: 'Big Typography',
    description: 'Typographie massive et expressive. Layout minimaliste où le texte est roi. Parfait pour portfolios créatifs et artistiques.',
    category: 'Portfolio',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=800&h=600&fit=crop',
    data: {
      title: 'Big Type Portfolio',
      hero_data: {
        title: 'CREATIVE DIRECTOR',
        subtitle: 'Designer graphique spécialisé dans la communication visuelle forte et la typographie expressive.',
        ctaPrimary: 'VIEW WORK',
        ctaSecondary: 'GET IN TOUCH',
        bgImage: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=2000',
      },
      profile_data: {
        name: 'Sam Bold',
        role: 'Creative Director',
        email: 'sam@bigtypeportfolio.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Passionné par la typographie expressive et la communication visuelle impactante. Chaque mot compte.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#', facebook: '#', gmail: '#' },
      },
      services: [
        { title: 'BRAND IDENTITY', desc: 'Identités visuelles fortes et mémorables', icon: 'ph-paint-brush' },
        { title: 'TYPOGRAPHY', desc: 'Systèmes typographiques expressifs', icon: 'ph-text-aa' },
        { title: 'ART DIRECTION', desc: 'Direction artistique pour campagnes', icon: 'ph-eye' },
        { title: 'EDITORIAL', desc: 'Design éditorial et publications', icon: 'ph-book-open' },
      ],
      skills: ['Typography', 'Branding', 'Art Direction', 'Editorial Design', 'Print Design'],
      projects: [
        {
          title: 'BRAND CAMPAIGN',
          category: 'Branding',
          img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=600',
        },
        {
          title: 'MAGAZINE LAYOUT',
          category: 'Editorial',
          img: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=600',
        },
        {
          title: 'TYPOGRAPHIC POSTER',
          category: 'Print',
          img: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?q=80&w=600',
        },
        {
          title: 'IDENTITY SYSTEM',
          category: 'Brand Identity',
          img: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Creative Director',
          company: 'Design Agency',
          date: '2020 - Présent',
          desc: 'Direction créative pour grandes marques et campagnes',
        },
      ],
      testimonials: [],
      blog_posts: [
        {
          title: 'La puissance de la typographie expressive',
          date: '22 Jan 2025',
          excerpt: 'Comment utiliser la typographie pour créer un impact visuel fort...',
        },
      ],
      style_config: {
        primary: '#000000', // Noir (clair)
        primaryDark: '#ffffff', // Blanc (dark)
        secondary: '#ffffff', // Blanc (clair)
        secondaryDark: '#000000', // Noir (dark)
        accent: '#ff0000', // Rouge (clair)
        accentDark: '#ff4444', // Rouge plus clair (dark)
        background: '#ffffff', // Blanc (clair)
        backgroundDark: '#0A0A0A', // Noir profond (dark)
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '0',
        shadow: 'none',
        style: 'big-typography',
        grid: false,
        monospace: false,
      },
      is_published: false,
    },
  },

  // ========================================
  // 5. IMMERSIVE 3D ELEMENT
  // ========================================
  {
    id: 'immersive-3d',
    name: 'Immersive 3D',
    description: 'Expérience 3D immersive avec intégrations WebGL/Spline. Dark mode sophistiqué avec effets de profondeur et glassmorphism.',
    category: 'Portfolio',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&h=600&fit=crop',
    data: {
      title: '3D Portfolio',
      hero_data: {
        title: 'Enter the dimension',
        subtitle: 'Créateur d\'expériences 3D interactives pour le web. Où le design rencontre la technologie immersive.',
        ctaPrimary: 'Explore 3D',
        ctaSecondary: 'Contact',
        bgImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000',
      },
      profile_data: {
        name: 'Morgan 3D',
        role: '3D Designer & Developer',
        email: 'morgan@3dportfolio.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Spécialisé dans la création d\'expériences 3D immersives avec Spline, Three.js et WebGL.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#', facebook: '#', gmail: '#' },
      },
      services: [
        { title: '3D Web Experiences', desc: 'Expériences 3D interactives pour le web', icon: 'ph-cube' },
        { title: 'Product Visualization', desc: 'Visualisation 3D de produits', icon: 'ph-palette' },
        { title: 'WebGL Development', desc: 'Développement WebGL et Three.js', icon: 'ph-code' },
        { title: 'Spline Design', desc: 'Création de scènes 3D avec Spline', icon: 'ph-sparkle' },
      ],
      skills: ['Spline', 'Three.js', 'WebGL', 'Blender', 'React Three Fiber', '3D Design'],
      projects: [
        {
          title: '3D Product Configurator',
          category: '3D Interactive',
          img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600',
        },
        {
          title: 'Immersive Brand Experience',
          category: '3D Web',
          img: 'https://images.unsplash.com/photo-1618556450994-a6a128ef0d9d?q=80&w=600',
        },
        {
          title: 'Architectural Visualization',
          category: '3D Visualization',
          img: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=600',
        },
        {
          title: 'Interactive 3D Scene',
          category: 'WebGL',
          img: 'https://images.unsplash.com/photo-1618172193622-ae2d025f4032?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Lead 3D Designer',
          company: 'Digital Studio',
          date: '2022 - Présent',
          desc: 'Création d\'expériences 3D pour marques et produits',
        },
      ],
      testimonials: [],
      blog_posts: [
        {
          title: 'Introduction à Spline 3D pour le web',
          date: '25 Jan 2025',
          excerpt: 'Guide complet pour créer des expériences 3D interactives avec Spline...',
        },
      ],
      style_config: {
        primary: '#8b5cf6', // Violet (clair)
        primaryDark: '#A78BFA', // Violet plus clair (dark)
        secondary: '#06b6d4', // Cyan (clair)
        secondaryDark: '#22D3EE', // Cyan plus clair (dark)
        accent: '#f59e0b', // Orange (clair)
        accentDark: '#FBBF24', // Orange plus clair (dark)
        background: '#F8FAFC', // Gris très clair (clair)
        backgroundDark: '#0a0a0a', // Noir (dark)
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '1rem',
        shadow: 'glow',
        style: 'immersive-3d',
        grid: false,
        glassmorphism: true,
        blur: 'medium',
        splineScene: '',
      },
      is_published: false,
    },
  },

  // ========================================
  // 6. FUTURISTIC KINETIC
  // ========================================
  {
    id: 'futuristic-kinetic',
    name: 'Futuristic Kinetic',
    description: 'Style futuriste avec animations cinétiques avancées. Gradients métalliques, effets de mouvement et interface cyberpunk moderne.',
    category: 'E-commerce',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&h=600&fit=crop',
    data: {
      title: 'Future Portfolio',
      hero_data: {
        title: 'NEXT GENERATION',
        subtitle: 'Designer futuriste créant des expériences digitales de demain. Motion design et interfaces cyberpunk.',
        ctaPrimary: 'ENTER',
        ctaSecondary: 'INFO',
        bgImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000',
      },
      profile_data: {
        name: 'Zara Future',
        role: 'Futuristic Designer',
        email: 'zara@futureportfolio.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Spécialisée dans les designs futuristes et les animations cinétiques. L\'avenir du design web.',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#', facebook: '#', gmail: '#' },
      },
      services: [
        { title: 'Motion Design', desc: 'Animations futuristes et cinétiques', icon: 'ph-film-strip' },
        { title: 'UI/UX Futuriste', desc: 'Interfaces cyberpunk et modernes', icon: 'ph-devices' },
        { title: '3D Motion', desc: 'Animations 3D et effets visuels', icon: 'ph-cube' },
        { title: 'Brand Identity', desc: 'Identités visuelles futuristes', icon: 'ph-paint-brush' },
      ],
      skills: ['After Effects', 'Cinema 4D', 'Figma', 'GSAP', 'Motion Design', '3D Animation'],
      projects: [
        {
          title: 'Cyberpunk Interface',
          category: 'UI Design',
          img: 'https://images.unsplash.com/photo-1618172193622-ae2d025f4032?q=80&w=600',
        },
        {
          title: 'Futuristic Brand',
          category: 'Branding',
          img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600',
        },
        {
          title: 'Kinetic Animation',
          category: 'Motion',
          img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=600',
        },
        {
          title: '3D Product Reveal',
          category: '3D Motion',
          img: 'https://images.unsplash.com/photo-1618556450994-a6a128ef0d9d?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Senior Motion Designer',
          company: 'Creative Studio',
          date: '2021 - Présent',
          desc: 'Création d\'animations futuristes pour marques tech',
        },
      ],
      testimonials: [],
      blog_posts: [
        {
          title: 'Le design futuriste en 2025',
          date: '28 Jan 2025',
          excerpt: 'Tendances et techniques pour créer des interfaces cyberpunk modernes...',
        },
      ],
      style_config: {
        primary: '#0099CC', // Cyan (clair - plus doux)
        primaryDark: '#00ffff', // Cyan néon intense (dark)
        secondary: '#CC00CC', // Magenta (clair - plus doux)
        secondaryDark: '#ff00ff', // Magenta néon intense (dark)
        accent: '#99CC00', // Jaune-vert (clair - plus doux)
        accentDark: '#ccff00', // Jaune-vert néon intense (dark)
        background: '#F5F5F5', // Gris très clair (clair)
        backgroundDark: '#0a0a0a', // Noir (dark)
        fontBody: 'Orbitron',
        fontHead: 'Orbitron',
        radius: '0.5rem',
        shadow: 'glow',
        style: 'futuristic-kinetic',
        grid: false,
      },
      is_published: false,
    },
  },

  // ========================================
  // 7. PLAYFUL EMOTICON
  // ========================================
  {
    id: 'playful-emoticon',
    name: 'Playful Emoticon',
    description: 'Design ludique et coloré avec émoticônes et éléments graphiques amusants. Parfait pour portfolios créatifs et personnels.',
    category: 'SaaS',
    thumbnail: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?q=80&w=800&h=600&fit=crop',
    data: {
      title: 'Playful Portfolio',
      hero_data: {
        title: 'Hello! 👋 Let\'s create something amazing',
        subtitle: 'Designer créatif qui croit que le design doit être fun et engageant. Créons ensemble des expériences mémorables !',
        ctaPrimary: 'Let\'s work together 🚀',
        ctaSecondary: 'See my work ✨',
        bgImage: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?q=80&w=2000',
      },
      profile_data: {
        name: 'Luna Playful',
        role: 'Creative Designer',
        email: 'luna@playfulportfolio.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Designer passionnée par les designs ludiques et colorés. Chaque projet est une aventure créative ! 🎨',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', instagram: '#', facebook: '#', gmail: '#' },
      },
      services: [
        { title: 'Brand Design', desc: 'Identités visuelles fun et mémorables 🎨', icon: 'ph-paint-brush' },
        { title: 'Illustration', desc: 'Illustrations colorées et expressives ✏️', icon: 'ph-palette' },
        { title: 'UI/UX Design', desc: 'Interfaces utilisateur engageantes 💻', icon: 'ph-devices' },
        { title: 'Social Media', desc: 'Contenus visuels pour réseaux sociaux 📱', icon: 'ph-instagram-logo' },
      ],
      skills: ['Illustration', 'Branding', 'UI/UX', 'Social Media', 'Animation', 'Color Theory'],
      projects: [
        {
          title: 'Fun Brand Identity',
          category: 'Branding',
          img: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?q=80&w=600',
        },
        {
          title: 'Colorful App Design',
          category: 'UI/UX',
          img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600',
        },
        {
          title: 'Playful Illustrations',
          category: 'Illustration',
          img: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?q=80&w=600',
        },
        {
          title: 'Social Media Campaign',
          category: 'Social Media',
          img: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=600',
        },
      ],
      experience: [
        {
          role: 'Creative Designer',
          company: 'Design Studio',
          date: '2022 - Présent',
          desc: 'Création de designs ludiques pour marques et startups',
        },
      ],
      testimonials: [],
      blog_posts: [
        {
          title: 'Pourquoi le design ludique fonctionne',
          date: '30 Jan 2025',
          excerpt: 'Comment ajouter de la joie et de la personnalité à vos designs...',
        },
      ],
      style_config: {
        primary: '#ff6b9d', // Rose (clair)
        primaryDark: '#FF8FB8', // Rose plus clair (dark)
        secondary: '#c06eff', // Violet (clair)
        secondaryDark: '#D787FF', // Violet plus clair (dark)
        accent: '#ffa07a', // Saumon (clair)
        accentDark: '#FFB896', // Saumon plus clair (dark)
        background: '#ffffff', // Blanc (clair)
        backgroundDark: '#1A1A2E', // Bleu-gris foncé (dark)
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '2rem',
        shadow: 'soft',
        style: 'playful-emoticon',
        grid: false,
      },
      is_published: false,
    },
  },
];

export default modernTemplates;

