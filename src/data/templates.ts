import { Portfolio } from '../lib/supabase';

export interface PortfolioTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  thumbnail: string;
  data: Omit<Portfolio, 'id' | 'user_id' | 'created_at' | 'updated_at' | 'slug'>;
}

/**
 * TEMPLATES AVEC DESIGNS VRAIMENT DIFFÉRENTS
 * 
 * Seuls les templates avec un style: défini sont gardés.
 * Ces templates ont des identités visuelles vraiment différentes.
 */
export const templates: PortfolioTemplate[] = [
  // Template Playful Kinetic
  {
    id: 'playful-kinetic',
    name: 'Playful Kinetic',
    description: 'Style minimaliste joueur, clean brutalism avec couleurs vives. Design Notion-like mais coloré avec animations fluides et formes très arrondies',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?q=80&w=800&h=600&fit=crop',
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
        socials: { linkedin: '#', twitter: '#', instagram: '#', facebook: '#', gmail: '#' },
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
        primary: '#E3F53C', // Jaune Acide (clair)
        primaryDark: '#C8E028', // Jaune plus foncé pour dark mode
        secondary: '#FF5A5A', // Rouge Vif (clair)
        secondaryDark: '#FF4444', // Rouge plus foncé pour dark mode
        accent: '#FFC02D', // Jaune Moutarde (clair)
        accentDark: '#E6A824', // Jaune plus foncé pour dark mode
        background: '#F2F4F8', // Gris Clair (clair)
        backgroundDark: '#1A1A1A', // Fond sombre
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
        socials: { linkedin: '#', twitter: '#', instagram: '#', facebook: '#', gmail: '#' },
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
        primary: '#6366F1', // Indigo moderne (clair)
        primaryDark: '#818CF8', // Indigo plus clair pour dark mode
        secondary: '#8B5CF6', // Violet (clair)
        secondaryDark: '#A78BFA', // Violet plus clair pour dark mode
        accent: '#EC4899', // Rose (clair)
        accentDark: '#F472B6', // Rose plus clair pour dark mode
        background: '#FFFFFF', // Blanc (clair)
        backgroundDark: '#000000', // Noir profond (dark)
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
  // Template Glassmorphism Luxury
  {
    id: 'glassmorphism-luxury',
    name: 'Glassmorphism Luxury',
    description: 'Style glassmorphism premium avec effets de transparence, blur et couleurs élégantes',
    category: 'Luxury',
    thumbnail: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?q=80&w=800&h=600&fit=crop',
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
        socials: { linkedin: '#', twitter: '#', instagram: '#', facebook: '#', gmail: '#' },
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
        primary: '#8B5CF6', // Violet premium (clair)
        primaryDark: '#A78BFA', // Violet plus clair pour dark mode
        secondary: '#EC4899', // Rose élégant (clair)
        secondaryDark: '#F472B6', // Rose plus clair pour dark mode
        accent: '#F59E0B', // Or (clair)
        accentDark: '#FBBF24', // Or plus clair pour dark mode
        background: '#F8FAFC', // Gris très clair (clair)
        backgroundDark: '#0F172A', // Bleu foncé (dark)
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
  // Template Cyber Dark
  {
    id: 'cyber-dark',
    name: 'Cyber Dark',
    description: 'Style cyberpunk sombre avec effets néon, grilles, typographie monospace et esthétique futuriste',
    category: 'Tech',
    thumbnail: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?q=80&w=800&h=600&fit=crop',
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
        socials: { linkedin: '#', twitter: '#', instagram: '#', facebook: '#', gmail: '#' },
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
        primary: '#00CC33', // Vert néon cyber (clair - plus doux)
        primaryDark: '#00FF41', // Vert néon cyber intense (dark)
        secondary: '#CC0066', // Rose néon (clair - plus doux)
        secondaryDark: '#FF0080', // Rose néon intense (dark)
        accent: '#0099CC', // Cyan néon (clair - plus doux)
        accentDark: '#00D4FF', // Cyan néon intense (dark)
        background: '#F5F5F5', // Gris très clair (clair)
        backgroundDark: '#000000', // Noir (dark)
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
  // Template Retro Vaporwave
  {
    id: 'retro-vaporwave',
    name: 'Retro Vaporwave',
    description: 'Style rétro vaporwave avec couleurs pastel néon, esthétique 80s/90s et effets de glitch',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=800&h=600&fit=crop',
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
        socials: { linkedin: '#', twitter: '#', instagram: '#', facebook: '#', gmail: '#' },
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
        primary: '#FF006E', // Rose néon (clair)
        primaryDark: '#FF3399', // Rose néon plus clair (dark)
        secondary: '#00F5FF', // Cyan néon (clair)
        secondaryDark: '#33F8FF', // Cyan néon plus clair (dark)
        accent: '#8338EC', // Violet néon (clair)
        accentDark: '#9D5CF0', // Violet néon plus clair (dark)
        background: '#FFF0F5', // Rose très pâle (clair)
        backgroundDark: '#0A0A0A', // Noir (dark)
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
  // Template Organic Nature
  {
    id: 'organic-nature',
    name: 'Organic Nature',
    description: 'Style organique avec formes fluides, couleurs naturelles, typographie douce et esthétique biophilique',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800&h=600&fit=crop',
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
        socials: { linkedin: '#', twitter: '#', instagram: '#', facebook: '#', gmail: '#' },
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
        primary: '#10B981', // Vert nature (clair)
        primaryDark: '#34D399', // Vert nature plus clair (dark)
        secondary: '#F59E0B', // Orange terre (clair)
        secondaryDark: '#FBBF24', // Orange terre plus clair (dark)
        accent: '#8B5CF6', // Violet doux (clair)
        accentDark: '#A78BFA', // Violet doux plus clair (dark)
        background: '#F9FAFB', // Blanc cassé (clair)
        backgroundDark: '#1A1F2E', // Bleu-gris foncé nature (dark)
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
  // Template Professionnel Moderne (Nouveau - Style LinkRefine)
  {
    id: 'professional-modern',
    name: 'Professionnel Moderne',
    description: 'Design épuré et moderne, parfait pour professionnels. Layout équilibré, typographie élégante, couleurs sobres et professionnelles. Idéal pour consultants, freelances et entreprises.',
    category: 'Professional',
    thumbnail: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=800&h=600&fit=crop',
    data: {
      title: 'Portfolio Professionnel',
      hero_data: {
        title: 'Excellence. Expertise. Résultats.',
        subtitle: 'Consultant expert qui transforme les défis en opportunités. Une approche stratégique alliée à une exécution impeccable pour des résultats mesurables.',
        ctaPrimary: 'Découvrir mes services',
        ctaSecondary: 'Prendre contact',
        bgImage: 'https://images.unsplash.com/photo-1497215842964-222b430dc094?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Consultant Senior | Expert en Stratégie',
        email: 'contact@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Avec plus de 10 ans d\'expérience, j\'accompagne les entreprises dans leur transformation digitale et leur croissance. Expertise reconnue en stratégie, innovation et excellence opérationnelle.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', facebook: '#', gmail: '#' },
      },
      services: [
        { title: 'Stratégie Business', desc: 'Définition de stratégies gagnantes pour votre croissance', icon: 'ph-target' },
        { title: 'Transformation Digitale', desc: 'Accompagnement dans votre transformation digitale', icon: 'ph-devices' },
        { title: 'Innovation & R&D', desc: 'Développement de solutions innovantes et performantes', icon: 'ph-lightbulb' },
        { title: 'Excellence Opérationnelle', desc: 'Optimisation de vos processus et performance', icon: 'ph-trend-up' },
      ],
      skills: ['Stratégie', 'Management', 'Digital', 'Innovation', 'Leadership', 'Conseil'],
      projects: [
        { title: 'Transformation Digitale Groupe', category: 'Transformation', img: 'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=600' },
        { title: 'Stratégie de Croissance Startup', category: 'Stratégie', img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=600' },
        { title: 'Optimisation Processus Entreprise', category: 'Excellence Opérationnelle', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600' },
        { title: 'Innovation Produit Tech', category: 'Innovation', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600' },
      ],
      experience: [
        { role: 'Consultant Senior', company: 'Cabinet de Conseil', date: '2020 - Présent', desc: 'Direction de projets stratégiques pour clients Fortune 500. Transformation digitale et optimisation opérationnelle.' },
        { role: 'Directeur Innovation', company: 'Tech Corporation', date: '2017 - 2020', desc: 'Pilotage de l\'innovation produit et développement de nouvelles offres digitales.' },
        { role: 'Manager Stratégie', company: 'Groupe International', date: '2014 - 2017', desc: 'Élaboration de stratégies de croissance et développement de nouveaux marchés.' },
      ],
      testimonials: [
        { name: 'Marie Dupont', role: 'CEO', text: 'Un accompagnement exceptionnel qui a transformé notre entreprise. Résultats mesurables et expertise remarquable.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
        { name: 'Pierre Martin', role: 'Directeur Général', text: 'Stratégie visionnaire et exécution parfaite. Un partenaire de confiance pour notre croissance.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Les 5 piliers de la transformation digitale réussie', date: '20 Jan 2025', excerpt: 'Découvrez les fondamentaux pour réussir votre transformation digitale en 2025...' },
        { title: 'Stratégie de croissance : les erreurs à éviter', date: '12 Jan 2025', excerpt: 'Les pièges courants dans l\'élaboration de stratégies de croissance et comment les éviter...' },
      ],
      style_config: {
        primary: '#2563eb', // Bleu professionnel (clair)
        primaryDark: '#3b82f6', // Bleu plus clair pour dark mode
        secondary: '#64748b', // Gris professionnel (clair)
        secondaryDark: '#94a3b8', // Gris plus clair pour dark mode
        accent: '#0ea5e9', // Bleu ciel (clair)
        accentDark: '#38bdf8', // Bleu ciel plus clair pour dark mode
        background: '#ffffff', // Blanc pur (clair)
        backgroundDark: '#0f172a', // Bleu foncé (dark)
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '0.75rem',
        shadow: 'soft',
        style: 'professional-modern',
      },
      is_published: false,
    },
  },
  // Template Minimaliste Élégant (Nouveau - Style LinkRefine)
  {
    id: 'minimalist-elegant',
    name: 'Minimaliste Élégant',
    description: 'Design minimaliste et élégant avec beaucoup d\'espace blanc. Parfait pour créatifs, photographes et designers qui veulent mettre en avant leur travail. Typographie raffinée et mise en page aérée.',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=800&h=600&fit=crop',
    data: {
      title: 'Portfolio Minimaliste',
      hero_data: {
        title: 'Simplicité. Élégance. Excellence.',
        subtitle: 'Créateur qui croit en la puissance de la simplicité. Des designs épurés qui parlent d\'eux-mêmes, sans fioritures inutiles.',
        ctaPrimary: 'Voir mes créations',
        ctaSecondary: 'Me contacter',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Designer | Créatif',
        email: 'hello@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Passionné par le design minimaliste et l\'art de la simplicité. Je crée des visuels épurés et élégants qui captent l\'essence de chaque projet.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', instagram: '#', behance: '#', dribbble: '#' },
      },
      services: [
        { title: 'Design Graphique', desc: 'Créations visuelles épurées et impactantes', icon: 'ph-palette' },
        { title: 'Branding Minimaliste', desc: 'Identités visuelles sobres et mémorables', icon: 'ph-paint-brush' },
        { title: 'Direction Artistique', desc: 'Vision créative et direction de projets', icon: 'ph-eye' },
      ],
      skills: ['Design', 'Branding', 'Typographie', 'Photographie', 'Illustration', 'Direction Artistique'],
      projects: [
        { title: 'Identité Visuelle Premium', category: 'Branding', img: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?q=80&w=600' },
        { title: 'Édition Minimaliste', category: 'Édition', img: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=600' },
        { title: 'Photographie Artistique', category: 'Photographie', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=600' },
        { title: 'Design Éditorial', category: 'Édition', img: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=600' },
      ],
      experience: [
        { role: 'Designer Indépendant', company: 'Freelance', date: '2019 - Présent', desc: 'Création d\'identités visuelles et direction artistique pour marques premium' },
        { role: 'Art Director', company: 'Agence Créative', date: '2016 - 2019', desc: 'Direction artistique de campagnes et projets créatifs pour clients internationaux' },
      ],
      testimonials: [
        { name: 'Sophie L.', role: 'Directrice Artistique', text: 'Un design qui respire l\'élégance. La simplicité maîtrisée à la perfection.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'L\'art du minimalisme en design', date: '18 Jan 2025', excerpt: 'Pourquoi moins c\'est plus dans le design moderne...' },
      ],
      style_config: {
        primary: '#000000', // Noir élégant (clair)
        primaryDark: '#ffffff', // Blanc pour dark mode
        secondary: '#6b7280', // Gris doux (clair)
        secondaryDark: '#9ca3af', // Gris plus clair pour dark mode
        accent: '#ef4444', // Rouge minimaliste (clair)
        accentDark: '#f87171', // Rouge plus clair pour dark mode
        background: '#ffffff', // Blanc pur (clair)
        backgroundDark: '#000000', // Noir profond (dark)
        fontBody: 'Inter',
        fontHead: 'Playfair Display',
        radius: '0.5rem',
        shadow: 'soft',
        style: 'minimalist-elegant',
      },
      is_published: false,
    },
  },
  // Template Corporate Business (Nouveau)
  {
    id: 'corporate-business',
    name: 'Corporate Business',
    description: 'Style corporate professionnel et rassurant. Parfait pour entreprises, cabinets d\'affaires et consultants. Design sobre, couleurs classiques et mise en page structurée pour transmettre confiance et crédibilité.',
    category: 'Business',
    thumbnail: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&h=600&fit=crop',
    data: {
      title: 'Portfolio Corporate',
      hero_data: {
        title: 'Confiance. Expertise. Excellence.',
        subtitle: 'Cabinet de conseil qui accompagne les entreprises dans leur développement. Une expertise reconnue au service de votre réussite.',
        ctaPrimary: 'Découvrir nos services',
        ctaSecondary: 'Demander un devis',
        bgImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000',
      },
      profile_data: {
        name: 'Cabinet Conseil',
        role: 'Conseil en Management & Stratégie',
        email: 'contact@cabinet.com',
        phone: '+33 1 23 45 67 89',
        bio: 'Fort de 15 ans d\'expérience, notre cabinet accompagne les dirigeants et entreprises dans leurs défis stratégiques et opérationnels. Expertise, rigueur et résultats.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', facebook: '#' },
      },
      services: [
        { title: 'Conseil en Stratégie', desc: 'Accompagnement stratégique pour votre développement', icon: 'ph-target' },
        { title: 'Management & Organisation', desc: 'Optimisation de la structure et des processus', icon: 'ph-users-three' },
        { title: 'Finance & Performance', desc: 'Amélioration de la performance financière', icon: 'ph-chart-line' },
        { title: 'Transformation', desc: 'Accompagnement dans les projets de transformation', icon: 'ph-arrows-clockwise' },
      ],
      skills: ['Stratégie', 'Management', 'Finance', 'Organisation', 'Transformation', 'Conseil'],
      projects: [
        { title: 'Refonte Stratégique Groupe', category: 'Stratégie', img: 'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=600' },
        { title: 'Optimisation Organisation', category: 'Organisation', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600' },
        { title: 'Pilotage Performance', category: 'Performance', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600' },
      ],
      experience: [
        { role: 'Cabinet de Conseil', company: 'Cabinet Conseil', date: '2010 - Présent', desc: 'Accompagnement de plus de 200 entreprises dans leur développement stratégique' },
      ],
      testimonials: [
        { name: 'Jean Durand', role: 'PDG', text: 'Un accompagnement de qualité qui a transformé notre organisation. Résultats concrets et équipe réactive.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Les enjeux du management en 2025', date: '15 Jan 2025', excerpt: 'Les tendances et défis du management moderne...' },
      ],
      style_config: {
        primary: '#1e3a8a', // Bleu marine corporate (clair)
        primaryDark: '#3b82f6', // Bleu plus clair pour dark mode
        secondary: '#475569', // Gris corporate (clair)
        secondaryDark: '#64748b', // Gris plus clair pour dark mode
        accent: '#0ea5e9', // Bleu accent (clair)
        accentDark: '#38bdf8', // Bleu accent plus clair pour dark mode
        background: '#f8fafc', // Gris très clair (clair)
        backgroundDark: '#1e293b', // Bleu-gris foncé (dark)
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '0.5rem',
        shadow: 'medium',
        style: 'corporate-business',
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
