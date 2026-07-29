import { Portfolio } from '../lib/supabase';

export interface PortfolioTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  thumbnail: string;
  isPremium?: boolean;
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
  // Template Developer Terminal (Nouveau - Inspiré des portfolios de développeurs)
  {
    id: 'developer-terminal',
    name: 'Developer Terminal',
    description: 'Portfolio style terminal de commande pour développeurs. Interface nostalgique type CLI avec typographie monospace et animations de frappe. Parfait pour développeurs qui aiment le style old-school.',
    category: 'Tech',
    thumbnail: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?q=80&w=800&h=600&fit=crop',
    data: {
      title: 'Portfolio Terminal',
      hero_data: {
        title: '$ whoami',
        subtitle: 'Développeur Full Stack | Créateur d\'expériences web | Expert en code propre et architecture scalable',
        ctaPrimary: '$ voir-projets',
        ctaSecondary: '$ contact',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Full Stack Developer',
        email: 'dev@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: '$ cat about.txt\n\nDéveloppeur passionné avec 5+ ans d\'expérience. Spécialisé en React, Node.js et architecture cloud. J\'adore créer des solutions élégantes à des problèmes complexes.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', github: '#', twitter: '#', gmail: '#' },
      },
      services: [
        { title: 'Frontend Development', desc: 'React, Vue.js, Next.js | Interfaces modernes et performantes', icon: 'ph-code' },
        { title: 'Backend Architecture', desc: 'Node.js, Python, Go | APIs robustes et scalables', icon: 'ph-database' },
        { title: 'Cloud & DevOps', desc: 'AWS, Docker, CI/CD | Infrastructure moderne et automatisée', icon: 'ph-cloud' },
      ],
      skills: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'Go', 'AWS', 'Docker', 'PostgreSQL', 'MongoDB'],
      projects: [
        { title: 'Plateforme E-commerce', category: 'Full Stack', img: 'https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=600' },
        { title: 'App Mobile React Native', category: 'Mobile', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600' },
        { title: 'Dashboard Analytics', category: 'Frontend', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600' },
        { title: 'API Microservices', category: 'Backend', img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=600' },
      ],
      experience: [
        { role: 'Senior Full Stack Developer', company: 'Tech Corp', date: '2021 - Présent', desc: 'Lead technique sur applications web à fort trafic. Architecture microservices et cloud AWS.' },
        { role: 'Full Stack Developer', company: 'Startup Innovante', date: '2019 - 2021', desc: 'Développement de MVP et scaling de produits. Stack MERN et DevOps.' },
      ],
      testimonials: [
        { name: 'Marie D.', role: 'Product Manager', text: 'Code impeccable et architectures solides. Un vrai plaisir de travailler ensemble !', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Architecture microservices : retour d\'expérience', date: '10 Jan 2025', excerpt: 'Mes apprentissages après 2 ans de microservices en production...' },
      ],
      style_config: {
        primary: '#00FF00', // Vert terminal (clair)
        primaryDark: '#33FF33', // Vert terminal brillant (dark)
        secondary: '#00CCCC', // Cyan (clair)
        secondaryDark: '#00FFFF', // Cyan brillant (dark)
        accent: '#FFCC00', // Jaune warning (clair)
        accentDark: '#FFFF00', // Jaune brillant (dark)
        background: '#F5F5F5', // Gris très clair (clair)
        backgroundDark: '#0A0A0A', // Noir terminal (dark)
        fontBody: 'JetBrains Mono',
        fontHead: 'JetBrains Mono',
        radius: '0rem',
        shadow: 'none',
        style: 'developer-terminal',
        terminal: true,
        monospace: true,
      },
      is_published: false,
    },
  },
  // Template Animated Creative (Nouveau - Inspiré des portfolios animés)
  {
    id: 'animated-creative',
    name: 'Animated Creative',
    description: 'Portfolio avec animations fluides et transitions modernes. Scroll parallax, micro-interactions et effets visuels créatifs. Idéal pour designers et créatifs qui veulent impressionner.',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?q=80&w=800&h=600&fit=crop',
    data: {
      title: 'Portfolio Animé',
      hero_data: {
        title: 'Créativité. Animation. Innovation.',
        subtitle: 'Designer créatif qui donne vie aux idées à travers le design et l\'animation. Chaque projet est une histoire visuelle unique.',
        ctaPrimary: 'Voir mes créations',
        ctaSecondary: 'Collaborer',
        bgImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Creative Designer & Animator',
        email: 'hello@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Designer créatif passionné par l\'animation et les expériences interactives. Je transforme les concepts en réalités visuelles captivantes avec des animations fluides et des transitions mémorables.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { instagram: '#', behance: '#', dribbble: '#', twitter: '#' },
      },
      services: [
        { title: 'Motion Design', desc: 'Animations fluides et micro-interactions', icon: 'ph-film' },
        { title: 'UI/UX Design', desc: 'Interfaces créatives et intuitives', icon: 'ph-devices' },
        { title: 'Branding Animé', desc: 'Identités visuelles dynamiques', icon: 'ph-palette' },
      ],
      skills: ['After Effects', 'Figma', 'Framer', 'Principle', 'Cinema 4D', 'Lottie', 'WebGL'],
      projects: [
        { title: 'Logo Animé Startup', category: 'Motion Design', img: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?q=80&w=600' },
        { title: 'App Mobile Interactive', category: 'UI/UX', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600' },
        { title: 'Site Web Parallax', category: 'Web Design', img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=600' },
        { title: 'Vidéo Explicative 2D', category: 'Animation', img: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=600' },
      ],
      experience: [
        { role: 'Motion Designer', company: 'Creative Agency', date: '2020 - Présent', desc: 'Création d\'animations et transitions pour marques premium' },
        { role: 'UI/UX Designer', company: 'Digital Studio', date: '2018 - 2020', desc: 'Design d\'interfaces avec focus sur animations et micro-interactions' },
      ],
      testimonials: [
        { name: 'Sophie L.', role: 'Marketing Director', text: 'Animations époustouflantes qui ont transformé notre identité de marque !', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Les 10 principes des animations fluides', date: '5 Jan 2025', excerpt: 'Comment créer des animations qui captivent sans distraire...' },
      ],
      style_config: {
        primary: '#FF3366', // Rose vibrant (clair)
        primaryDark: '#FF5588', // Rose plus clair (dark)
        secondary: '#6366F1', // Indigo (clair)
        secondaryDark: '#818CF8', // Indigo plus clair (dark)
        accent: '#FBBF24', // Jaune doré (clair)
        accentDark: '#FCD34D', // Jaune plus clair (dark)
        background: '#FFFFFF', // Blanc (clair)
        backgroundDark: '#0F172A', // Bleu très foncé (dark)
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '1.5rem',
        shadow: 'glow',
        style: 'animated-creative',
        animations: true,
        parallax: true,
      },
      is_published: false,
    },
  },
  // Template Photography Focus (Nouveau - Inspiré des portfolios de photographes)
  {
    id: 'photography-focus',
    name: 'Photography Focus',
    description: 'Portfolio centré sur les images avec grille masonry et galeries immersives. Design minimal qui met vos photos en valeur. Parfait pour photographes, designers graphiques et artistes visuels.',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=800&h=600&fit=crop',
    data: {
      title: 'Portfolio Photo',
      hero_data: {
        title: 'Capturer. Créer. Inspirer.',
        subtitle: 'Photographe professionnel spécialisé dans les portraits et paysages. Chaque image raconte une histoire unique.',
        ctaPrimary: 'Voir Portfolio',
        ctaSecondary: 'Me contacter',
        bgImage: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Photographe Professionnel',
        email: 'photo@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Photographe passionné avec un œil pour les détails et la lumière. Je capture des moments authentiques et crée des images qui résonnent. Spécialisé en portraits, paysages et photographie commerciale.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { instagram: '#', behance: '#', unsplash: '#', '500px': '#' },
      },
      services: [
        { title: 'Portraits Studio', desc: 'Sessions photos professionnelles en studio', icon: 'ph-user-circle' },
        { title: 'Photographie Événementielle', desc: 'Mariages, événements corporatifs, cérémonies', icon: 'ph-camera' },
        { title: 'Paysages & Nature', desc: 'Photographie de voyage et nature', icon: 'ph-mountains' },
      ],
      skills: ['Photographie', 'Lightroom', 'Photoshop', 'Capture One', 'Direction Artistique', 'Retouche'],
      projects: [
        { title: 'Série Portraits NYC', category: 'Portraits', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600' },
        { title: 'Paysages Islande', category: 'Paysages', img: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=600' },
        { title: 'Shooting Mode Paris', category: 'Mode', img: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=600' },
        { title: 'Architecture Moderne', category: 'Architecture', img: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=600' },
        { title: 'Nature Morte', category: 'Studio', img: 'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?q=80&w=600' },
        { title: 'Événement Corporate', category: 'Événementiel', img: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=600' },
      ],
      experience: [
        { role: 'Photographe Freelance', company: 'Indépendant', date: '2018 - Présent', desc: 'Collaborations avec marques internationales et magazines de mode' },
        { role: 'Assistant Photographe', company: 'Studio Photo Paris', date: '2016 - 2018', desc: 'Apprentissage des techniques professionnelles de studio' },
      ],
      testimonials: [
        { name: 'Claire M.', role: 'Directrice Artistique', text: 'Des photos magnifiques qui ont transformé notre campagne. Talent exceptionnel !', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Maîtriser la lumière naturelle en portrait', date: '2 Jan 2025', excerpt: 'Mes techniques pour utiliser la lumière naturelle...' },
      ],
      style_config: {
        primary: '#1A1A1A', // Noir profond (clair)
        primaryDark: '#FFFFFF', // Blanc (dark)
        secondary: '#666666', // Gris moyen (clair)
        secondaryDark: '#AAAAAA', // Gris clair (dark)
        accent: '#D4AF37', // Or (clair)
        accentDark: '#FFD700', // Or brillant (dark)
        background: '#FAFAFA', // Blanc cassé (clair)
        backgroundDark: '#000000', // Noir pur (dark)
        fontBody: 'Inter',
        fontHead: 'Playfair Display',
        radius: '0.25rem',
        shadow: 'subtle',
        style: 'photography-focus',
        masonry: true,
        fullscreen_gallery: true,
      },
      is_published: false,
    },
  },
  // Template Startup Founder (Nouveau - Inspiré des portfolios d'entrepreneurs)
  {
    id: 'startup-founder',
    name: 'Startup Founder',
    description: 'Portfolio pour entrepreneurs et fondateurs de startups. Design audacieux avec focus sur la vision, les réalisations et l\'impact. Idéal pour présenter votre parcours entrepreneurial et attirer investisseurs.',
    category: 'Business',
    thumbnail: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=800&h=600&fit=crop',
    data: {
      title: 'Portfolio Entrepreneur',
      hero_data: {
        title: 'Build. Launch. Scale.',
        subtitle: 'Entrepreneur passionné qui transforme les idées en entreprises à succès. Fondateur de 3 startups, mentor pour la prochaine génération.',
        ctaPrimary: 'Mon Parcours',
        ctaSecondary: 'Investir',
        bgImage: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Founder & CEO',
        email: 'founder@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Serial entrepreneur avec 10+ ans d\'expérience dans la création et le scaling de startups tech. Passionné par l\'innovation et l\'impact social. Levées de fonds totales : 5M€. 3 exits réussis.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', twitter: '#', medium: '#', crunchbase: '#' },
      },
      services: [
        { title: 'Conseil Stratégique', desc: 'Accompagnement de startups en phase de croissance', icon: 'ph-chart-line' },
        { title: 'Levée de Fonds', desc: 'Aide à la préparation et aux pitchs investisseurs', icon: 'ph-currency-dollar' },
        { title: 'Mentorat', desc: 'Coaching de fondateurs et équipes de direction', icon: 'ph-users-three' },
      ],
      skills: ['Stratégie', 'Fundraising', 'Product Management', 'Leadership', 'Growth Hacking', 'Pitch'],
      projects: [
        { title: 'TechCorp - Exit 2M€', category: 'SaaS', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600' },
        { title: 'GreenStart - Series A 3M€', category: 'GreenTech', img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=600' },
        { title: 'HealthApp - Bootstrapped 1M ARR', category: 'HealthTech', img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=600' },
      ],
      experience: [
        { role: 'Founder & CEO', company: 'GreenStart', date: '2021 - Présent', desc: 'Startup greentech en phase de scaling. 15 employés, Series A bouclée.' },
        { role: 'Co-Founder & CTO', company: 'TechCorp', date: '2018 - 2021', desc: 'SaaS B2B. Exit réussi à concurrent majeur pour 2M€.' },
        { role: 'Founding Engineer', company: 'HealthApp', date: '2016 - 2018', desc: 'Première embauche d\'une healthtech bootstrapped. De 0 à 1M ARR.' },
      ],
      testimonials: [
        { name: 'Jean-Pierre M.', role: 'VC Partner', text: 'Vision exceptionnelle et exécution impeccable. Un des meilleurs founders avec qui j\'ai travaillé.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'De 0 à Series A : leçons apprises', date: '28 Déc 2024', excerpt: 'Mon parcours de bootstrapped à levée de fonds...' },
      ],
      style_config: {
        primary: '#FF4500', // Orange vif startup (clair)
        primaryDark: '#FF6347', // Orange plus clair (dark)
        secondary: '#1E3A8A', // Bleu profond (clair)
        secondaryDark: '#3B82F6', // Bleu plus clair (dark)
        accent: '#10B981', // Vert succès (clair)
        accentDark: '#34D399', // Vert plus clair (dark)
        background: '#FFFFFF', // Blanc (clair)
        backgroundDark: '#111827', // Gris très foncé (dark)
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '0.75rem',
        shadow: 'medium',
        style: 'startup-founder',
        bold: true,
      },
      is_published: false,
    },
  },
  // Template Tech Innovator (Nouveau - Inspiré des portfolios tech)
  {
    id: 'tech-innovator',
    name: 'Tech Innovator',
    description: 'Portfolio moderne pour innovateurs tech et experts en IA/ML. Design futuriste avec accent sur les technologies de pointe et projets innovants. Parfait pour chercheurs, data scientists et tech leaders.',
    category: 'Tech',
    thumbnail: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=800&h=600&fit=crop',
    data: {
      title: 'Portfolio Tech',
      hero_data: {
        title: 'Innovate. Code. Transform.',
        subtitle: 'Expert en IA et Machine Learning qui repousse les limites du possible. Créateur de solutions intelligentes qui changent la donne.',
        ctaPrimary: 'Découvrir',
        ctaSecondary: 'Collaborer',
        bgImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'AI/ML Engineer & Tech Innovator',
        email: 'ai@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Expert en Intelligence Artificielle avec 7+ ans d\'expérience en ML/DL. Spécialisé en NLP, Computer Vision et systèmes de recommandation. Contributeur open-source et speaker à des conférences tech internationales.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { github: '#', linkedin: '#', twitter: '#', medium: '#' },
      },
      services: [
        { title: 'AI/ML Solutions', desc: 'Développement de modèles ML personnalisés', icon: 'ph-brain' },
        { title: 'NLP & ChatGPT', desc: 'Intégration de LLMs et traitement du langage', icon: 'ph-chat-text' },
        { title: 'Computer Vision', desc: 'Systèmes de reconnaissance et détection', icon: 'ph-eye' },
      ],
      skills: ['Python', 'TensorFlow', 'PyTorch', 'OpenAI', 'Computer Vision', 'NLP', 'Deep Learning', 'MLOps', 'AWS SageMaker'],
      projects: [
        { title: 'Chatbot IA Healthcare', category: 'NLP', img: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?q=80&w=600' },
        { title: 'Détection Objets Temps Réel', category: 'Computer Vision', img: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=600' },
        { title: 'Système Recommandation ML', category: 'Recommender Systems', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600' },
        { title: 'Prédiction Séries Temporelles', category: 'Time Series', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600' },
      ],
      experience: [
        { role: 'Senior AI Engineer', company: 'Tech Giant', date: '2021 - Présent', desc: 'Lead de projets ML à grande échelle. Modèles en production servant millions d\'utilisateurs.' },
        { role: 'ML Engineer', company: 'AI Startup', date: '2018 - 2021', desc: 'Développement de pipeline ML et déploiement de modèles en production.' },
      ],
      testimonials: [
        { name: 'Dr. Sarah L.', role: 'Head of AI Research', text: 'Expertise technique exceptionnelle et capacité à transformer la recherche en produits.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Fine-tuning de LLMs : guide pratique', date: '20 Déc 2024', excerpt: 'Comment adapter GPT-4 à vos cas d\'usage spécifiques...' },
      ],
      style_config: {
        primary: '#7C3AED', // Violet tech (clair)
        primaryDark: '#A78BFA', // Violet plus clair (dark)
        secondary: '#06B6D4', // Cyan tech (clair)
        secondaryDark: '#22D3EE', // Cyan plus clair (dark)
        accent: '#F59E0B', // Orange accent (clair)
        accentDark: '#FBBF24', // Orange plus clair (dark)
        background: '#FFFFFF', // Blanc (clair)
        backgroundDark: '#0C0A09', // Noir tech (dark)
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '1rem',
        shadow: 'glow',
        style: 'tech-innovator',
        tech: true,
        particles: true,
      },
      is_published: false,
    },
  },
  // Template Magazine Editorial (Nouveau)
  {
    id: 'magazine-editorial',
    name: 'Magazine Editorial',
    description: 'Design type magazine avec typographie audacieuse et layouts asymétriques. Grilles cassées, grands titres et images impactantes. Idéal pour créatifs qui veulent sortir des sentiers battus.',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?q=80&w=800&h=600&fit=crop',
    data: {
      title: 'Portfolio Magazine',
      hero_data: {
        title: 'DESIGN IS STORYTELLING',
        subtitle: 'Creative Director & Designer qui transforme les marques en expériences mémorables à travers le design éditorial et la direction artistique.',
        ctaPrimary: 'Voir Projets',
        ctaSecondary: 'Contact',
        bgImage: 'https://images.unsplash.com/photo-1618556450991-2f1af64e8191?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Creative Director | Editorial Designer',
        email: 'creative@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Directeur créatif avec 10+ ans dans le design éditorial. Spécialisé en magazines, branding et direction artistique. Lauréat de plusieurs prix internationaux de design.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { behance: '#', dribbble: '#', instagram: '#', pinterest: '#' },
      },
      services: [
        { title: 'Direction Créative', desc: 'Vision et stratégie créative globale', icon: 'ph-eye' },
        { title: 'Design Éditorial', desc: 'Magazines, livres et publications', icon: 'ph-newspaper' },
        { title: 'Branding Magazine', desc: 'Identités visuelles éditoriales', icon: 'ph-palette' },
      ],
      skills: ['InDesign', 'Photoshop', 'Illustrator', 'Editorial Design', 'Typography', 'Art Direction'],
      projects: [
        { title: 'Magazine Mode Luxe', category: 'Editorial', img: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=600' },
        { title: 'Branding Journal Culturel', category: 'Branding', img: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?q=80&w=600' },
        { title: 'Livre d\'Art Contemporain', category: 'Book Design', img: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=600' },
      ],
      experience: [
        { role: 'Creative Director', company: 'Magazine Luxe', date: '2019 - Présent', desc: 'Direction créative d\'un magazine mensuel premium avec 100k+ lecteurs' },
        { role: 'Senior Designer', company: 'Studio Éditorial', date: '2015 - 2019', desc: 'Design de magazines, livres et identités éditoriales' },
      ],
      testimonials: [
        { name: 'Sophie V.', role: 'Editor in Chief', text: 'Vision créative exceptionnelle. Chaque numéro est une œuvre d\'art.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'L\'art de la typographie éditoriale', date: '15 Jan 2025', excerpt: 'Comment choisir et utiliser les typographies pour un impact maximal...' },
      ],
      style_config: {
        primary: '#DC2626', // Rouge éditorial (clair)
        primaryDark: '#EF4444', // Rouge plus clair (dark)
        secondary: '#1F2937', // Gris foncé (clair)
        secondaryDark: '#E5E7EB', // Gris clair (dark)
        accent: '#F59E0B', // Jaune accent (clair)
        accentDark: '#FBBF24', // Jaune plus clair (dark)
        background: '#FFFFFF', // Blanc (clair)
        backgroundDark: '#111827', // Noir (dark)
        fontBody: 'Inter',
        fontHead: 'Playfair Display',
        radius: '0rem',
        shadow: 'medium',
        style: 'magazine-editorial',
        asymmetric: true,
        bold_typography: true,
      },
      is_published: false,
    },
  },
  // Template Freelance Developer (Nouveau)
  {
    id: 'freelance-developer',
    name: 'Freelance Developer',
    description: 'Portfolio clean et professionnel pour développeurs freelances. Focus sur disponibilité, expertise technique et projets clients. Design moderne avec sections clients et tarifs.',
    category: 'Professional',
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&h=600&fit=crop',
    data: {
      title: 'Portfolio Freelance',
      hero_data: {
        title: 'Développeur Freelance Disponible',
        subtitle: 'Expert Full Stack JavaScript disponible pour vos projets web et mobile. 5+ ans d\'expérience, 50+ projets livrés avec succès.',
        ctaPrimary: 'Voir Disponibilités',
        ctaSecondary: 'Demander un Devis',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Développeur Full Stack Freelance',
        email: 'freelance@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Développeur freelance spécialisé en React, Node.js et applications web modernes. Je travaille avec startups et PME pour transformer leurs idées en produits digitaux performants. Actuellement disponible pour missions de 2-6 mois.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { linkedin: '#', github: '#', malt: '#', gmail: '#' },
      },
      services: [
        { title: 'Développement Web', desc: 'Applications React/Next.js performantes | À partir de 500€/jour', icon: 'ph-code' },
        { title: 'Applications Mobile', desc: 'React Native cross-platform | À partir de 550€/jour', icon: 'ph-device-mobile' },
        { title: 'API & Backend', desc: 'Node.js, PostgreSQL, AWS | À partir de 500€/jour', icon: 'ph-database' },
        { title: 'Consulting Technique', desc: 'Architecture, code review, formation | 600€/jour', icon: 'ph-lightbulb' },
      ],
      skills: ['React', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'MongoDB', 'AWS', 'Docker', 'React Native'],
      projects: [
        { title: 'SaaS E-commerce B2B', category: 'Client: TechCorp', img: 'https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=600' },
        { title: 'App Mobile Santé', category: 'Client: HealthStart', img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=600' },
        { title: 'Dashboard Analytics', category: 'Client: DataViz', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600' },
        { title: 'Marketplace', category: 'Client: Marketplace Inc', img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600' },
      ],
      experience: [
        { role: 'Développeur Freelance', company: 'Indépendant', date: '2020 - Présent', desc: '50+ projets web/mobile pour startups et PME. 100% satisfaction client.' },
        { role: 'Lead Developer', company: 'Agence Web', date: '2018 - 2020', desc: 'Direction technique de projets clients et management d\'équipe' },
      ],
      testimonials: [
        { name: 'Thomas M.', role: 'CEO TechCorp', text: 'Excellent développeur, livraison dans les temps et qualité irréprochable. Je recommande !', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400' },
        { name: 'Marie D.', role: 'CTO HealthStart', text: 'Expertise technique solide et excellente communication. Un vrai plaisir de collaborer.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Guide complet Next.js 14 pour 2025', date: '12 Jan 2025', excerpt: 'Tout ce qu\'il faut savoir sur Next.js 14 et App Router...' },
      ],
      style_config: {
        primary: '#0EA5E9', // Bleu freelance (clair)
        primaryDark: '#38BDF8', // Bleu plus clair (dark)
        secondary: '#64748B', // Gris professionnel (clair)
        secondaryDark: '#94A3B8', // Gris plus clair (dark)
        accent: '#10B981', // Vert disponible (clair)
        accentDark: '#34D399', // Vert plus clair (dark)
        background: '#FFFFFF', // Blanc (clair)
        backgroundDark: '#0F172A', // Bleu foncé (dark)
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '0.5rem',
        shadow: 'soft',
        style: 'freelance-developer',
        availability_badge: true,
      },
      is_published: false,
    },
  },
  // Template Blockchain Web3 (Nouveau)
  {
    id: 'blockchain-web3',
    name: 'Blockchain & Web3',
    description: 'Portfolio futuriste pour développeurs blockchain et Web3. Design crypto-native avec animations de blockchain, palette néon et terminologie Web3. Parfait pour devs Solidity, DeFi et NFTs.',
    category: 'Tech',
    thumbnail: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=800&h=600&fit=crop',
    data: {
      title: 'Portfolio Web3',
      hero_data: {
        title: 'Building the Decentralized Future',
        subtitle: 'Blockchain Developer | Smart Contracts Expert | DeFi & NFT Specialist | Transforming Web2 into Web3',
        ctaPrimary: 'View Projects',
        ctaSecondary: 'Connect Wallet',
        bgImage: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Blockchain & Smart Contract Developer',
        email: 'web3@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Blockchain developer with 4+ years building on Ethereum, Polygon and Solana. Specialized in DeFi protocols, NFT marketplaces and DAO governance. Audited smart contracts securing 50M+ USD in TVL.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { github: '#', twitter: '#', discord: '#', telegram: '#' },
      },
      services: [
        { title: 'Smart Contract Development', desc: 'Solidity, Rust | ERC-20, ERC-721, ERC-1155', icon: 'ph-file-code' },
        { title: 'DeFi Protocols', desc: 'AMMs, Lending, Staking, Yield Farming', icon: 'ph-currency-circle-dollar' },
        { title: 'NFT Platforms', desc: 'Marketplaces, Minting, Royalties', icon: 'ph-image' },
        { title: 'Web3 dApps', desc: 'React + Ethers.js + IPFS Integration', icon: 'ph-globe' },
      ],
      skills: ['Solidity', 'Rust', 'Hardhat', 'Foundry', 'Ethers.js', 'Web3.js', 'IPFS', 'The Graph', 'React', 'Node.js'],
      projects: [
        { title: 'DeFi Lending Protocol', category: 'DeFi | 10M TVL', img: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?q=80&w=600' },
        { title: 'NFT Marketplace', category: 'NFT | 50k Users', img: 'https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?q=80&w=600' },
        { title: 'DAO Governance Platform', category: 'DAO | 5k Members', img: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=600' },
        { title: 'Staking dApp', category: 'Staking | 20% APY', img: 'https://images.unsplash.com/photo-1621504450181-5d356f61d307?q=80&w=600' },
      ],
      experience: [
        { role: 'Senior Blockchain Developer', company: 'DeFi Protocol', date: '2022 - Présent', desc: 'Lead development of lending protocol with 10M+ TVL. Smart contract architecture and security.' },
        { role: 'Smart Contract Developer', company: 'NFT Startup', date: '2020 - 2022', desc: 'Built NFT marketplace from scratch. 50k+ users and 1M+ in trading volume.' },
      ],
      testimonials: [
        { name: 'Alex K.', role: 'Protocol Founder', text: 'Exceptional Solidity skills and deep understanding of DeFi economics. Highly recommended.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Building Secure DeFi Protocols in 2025', date: '8 Jan 2025', excerpt: 'Best practices for smart contract security and DeFi design patterns...' },
      ],
      style_config: {
        primary: '#00D4FF', // Cyan crypto (clair)
        primaryDark: '#33E0FF', // Cyan plus clair (dark)
        secondary: '#9333EA', // Violet blockchain (clair)
        secondaryDark: '#A855F7', // Violet plus clair (dark)
        accent: '#10B981', // Vert success (clair)
        accentDark: '#34D399', // Vert plus clair (dark)
        background: '#FAFAFA', // Gris très clair (clair)
        backgroundDark: '#050505', // Noir profond (dark)
        fontBody: 'Inter',
        fontHead: 'Space Grotesk',
        radius: '0.75rem',
        shadow: 'glow',
        style: 'blockchain-web3',
        blockchain: true,
        crypto: true,
      },
      is_published: false,
    },
  },
  // Template Game Developer (Nouveau)
  {
    id: 'game-developer',
    name: 'Game Developer',
    description: 'Portfolio gaming avec esthétique jeu vidéo. Sections showcase de jeux, démos jouables et GIFs animés. Design énergique avec particules et effets visuels. Pour développeurs de jeux et designers.',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=800&h=600&fit=crop',
    data: {
      title: 'Portfolio Game Dev',
      hero_data: {
        title: 'LEVEL UP YOUR GAME',
        subtitle: 'Game Developer | Unity & Unreal Expert | Creating Immersive Gaming Experiences | Indie Game Creator',
        ctaPrimary: 'Play My Games',
        ctaSecondary: 'Hire Me',
        bgImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2000',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Game Developer & Designer',
        email: 'gamedev@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Passionate game developer with 6+ years creating engaging gaming experiences. Specialized in Unity, Unreal Engine and game mechanics design. Published 5+ indie games on Steam with 100k+ players combined.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { steam: '#', itch: '#', twitter: '#', youtube: '#' },
      },
      services: [
        { title: 'Game Development', desc: 'Unity, Unreal Engine, C#, C++', icon: 'ph-game-controller' },
        { title: 'Game Design', desc: 'Mechanics, Level Design, Balancing', icon: 'ph-puzzle-piece' },
        { title: '3D Art & Animation', desc: 'Blender, Maya, Character Rigging', icon: 'ph-cube' },
        { title: 'Mobile Games', desc: 'iOS & Android Gaming', icon: 'ph-device-mobile' },
      ],
      skills: ['Unity', 'Unreal Engine', 'C#', 'C++', 'Blender', 'Game Design', 'Shader Programming', 'Physics'],
      projects: [
        { title: 'Cyber Runner 3D', category: 'Action | Steam', img: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=600' },
        { title: 'Puzzle Quest RPG', category: 'Puzzle | Mobile', img: 'https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?q=80&w=600' },
        { title: 'Space Defender VR', category: 'VR | Oculus', img: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?q=80&w=600' },
        { title: 'Fantasy Kingdom', category: 'Strategy | PC', img: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600' },
      ],
      experience: [
        { role: 'Senior Game Developer', company: 'Indie Studio', date: '2020 - Présent', desc: 'Lead developer on 3 successful indie games. Unity and Unreal expertise.' },
        { role: 'Game Programmer', company: 'Mobile Gaming Co', date: '2018 - 2020', desc: 'Developed mobile games with 1M+ downloads combined' },
      ],
      testimonials: [
        { name: 'Lucas G.', role: 'Game Designer', text: 'Incredible technical skills and great game feel. Games are polished and fun!', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Creating Juicy Game Feel in Unity', date: '5 Jan 2025', excerpt: 'How to make your games feel amazing with particles, screen shake and more...' },
      ],
      style_config: {
        primary: '#FF00FF', // Magenta gaming (clair)
        primaryDark: '#FF33FF', // Magenta plus clair (dark)
        secondary: '#00FFFF', // Cyan gaming (clair)
        secondaryDark: '#33FFFF', // Cyan plus clair (dark)
        accent: '#FFFF00', // Jaune gaming (clair)
        accentDark: '#FFFF33', // Jaune plus clair (dark)
        background: '#F0F0F0', // Gris clair (clair)
        backgroundDark: '#0A0A0A', // Noir gaming (dark)
        fontBody: 'Inter',
        fontHead: 'Orbitron',
        radius: '0.5rem',
        shadow: 'glow',
        style: 'game-developer',
        gaming: true,
        particles: true,
      },
      is_published: false,
    },
  },
  // Template Writer Content Creator (Nouveau)
  {
    id: 'writer-content-creator',
    name: 'Writer & Content Creator',
    description: 'Portfolio pour écrivains, rédacteurs et créateurs de contenu. Design type blog avec focus sur les articles, typographie lisible et espaces blancs. Parfait pour auteurs, journalistes et content marketers.',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=800&h=600&fit=crop',
    data: {
      title: 'Portfolio Writer',
      hero_data: {
        title: 'Words That Matter.',
        subtitle: 'Content Writer & Storyteller | 500+ articles published | Transforming complex ideas into engaging stories that resonate.',
        ctaPrimary: 'Read My Work',
        ctaSecondary: 'Hire Me',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Content Writer & Storyteller',
        email: 'writer@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Professional content writer specializing in tech, business and lifestyle. 7+ years crafting compelling narratives for brands and publications. Published in TechCrunch, Forbes and Medium with 1M+ readers.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { medium: '#', twitter: '#', linkedin: '#', substack: '#' },
      },
      services: [
        { title: 'Blog Writing', desc: 'SEO-optimized articles that convert | From 0.15€/word', icon: 'ph-article' },
        { title: 'Content Strategy', desc: 'Editorial planning and content calendars', icon: 'ph-calendar' },
        { title: 'Copywriting', desc: 'Websites, emails, landing pages', icon: 'ph-megaphone' },
        { title: 'Ghostwriting', desc: 'Thought leadership and executive content', icon: 'ph-pen' },
      ],
      skills: ['Content Writing', 'SEO', 'Copywriting', 'Storytelling', 'Content Strategy', 'Research'],
      projects: [
        { title: 'Tech Blog Series', category: 'TechCrunch | 50k reads', img: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=600' },
        { title: 'Startup Growth Stories', category: 'Medium | 100k reads', img: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=80&w=600' },
        { title: 'Brand Content', category: 'Corporate Blog', img: 'https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?q=80&w=600' },
      ],
      experience: [
        { role: 'Senior Content Writer', company: 'Tech Media', date: '2021 - Présent', desc: 'Writing tech articles and thought leadership pieces for major publications' },
        { role: 'Content Strategist', company: 'Marketing Agency', date: '2018 - 2021', desc: 'Content strategy and writing for B2B SaaS clients' },
      ],
      testimonials: [
        { name: 'Emma R.', role: 'Editor', text: 'Exceptional writer with a gift for making complex topics accessible. Reliable and creative.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'The Art of Storytelling in Content Marketing', date: '10 Jan 2025', excerpt: 'Why stories sell better than features and how to craft compelling narratives...' },
        { title: 'SEO Writing in 2025: What Actually Works', date: '3 Jan 2025', excerpt: 'Practical SEO tips that drive organic traffic without compromising quality...' },
        { title: 'Building an Audience as a Writer', date: '28 Déc 2024', excerpt: 'How I grew from 0 to 50k followers in 18 months...' },
      ],
      style_config: {
        primary: '#0F172A', // Bleu très foncé (clair)
        primaryDark: '#E2E8F0', // Gris très clair (dark)
        secondary: '#64748B', // Gris moyen (clair)
        secondaryDark: '#CBD5E1', // Gris clair (dark)
        accent: '#F59E0B', // Orange accent (clair)
        accentDark: '#FBBF24', // Orange plus clair (dark)
        background: '#FFFFFF', // Blanc (clair)
        backgroundDark: '#1E293B', // Bleu-gris foncé (dark)
        fontBody: 'Lora',
        fontHead: 'Merriweather',
        radius: '0.25rem',
        shadow: 'soft',
        style: 'writer-content-creator',
        serif: true,
        readable: true,
      },
      is_published: false,
    },
  },
  // Template DevOps SRE (Nouveau)
  {
    id: 'devops-sre',
    name: 'DevOps & SRE',
    description: 'Portfolio technique pour DevOps et SRE. Focus sur infrastructure, monitoring et automation. Metrics-driven avec graphiques de uptime et performance. Design tech avec palette dark terminal.',
    category: 'Tech',
    thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&h=600&fit=crop',
    data: {
      title: 'Portfolio DevOps',
      hero_data: {
        title: '99.99% Uptime. Every Time.',
        subtitle: 'DevOps Engineer & SRE | Building Scalable Infrastructure | Kubernetes Expert | Cloud Architect | Automation Specialist',
        ctaPrimary: 'View Infrastructure',
        ctaSecondary: 'Contact',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'DevOps Engineer & SRE',
        email: 'devops@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'DevOps engineer with 8+ years building and maintaining production infrastructure. Specialized in Kubernetes, AWS, and CI/CD automation. Managed systems serving 10M+ requests/day with 99.99% uptime.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { github: '#', linkedin: '#', twitter: '#', hashnode: '#' },
      },
      services: [
        { title: 'Infrastructure as Code', desc: 'Terraform, CloudFormation, Ansible', icon: 'ph-code' },
        { title: 'Kubernetes & Docker', desc: 'Container orchestration and microservices', icon: 'ph-container' },
        { title: 'CI/CD Pipelines', desc: 'GitHub Actions, Jenkins, GitLab CI', icon: 'ph-git-branch' },
        { title: 'Monitoring & Observability', desc: 'Prometheus, Grafana, ELK Stack', icon: 'ph-chart-line' },
      ],
      skills: ['Kubernetes', 'Docker', 'AWS', 'Terraform', 'Ansible', 'GitOps', 'Prometheus', 'Grafana', 'Python', 'Bash'],
      projects: [
        { title: 'Multi-Region K8s Cluster', category: 'Infrastructure | 99.99% SLA', img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600' },
        { title: 'Zero-Downtime Migration', category: 'Migration | 1M users', img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=600' },
        { title: 'Auto-Scaling System', category: 'Automation | 50% cost save', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600' },
      ],
      experience: [
        { role: 'Senior DevOps Engineer', company: 'Tech Corp', date: '2020 - Présent', desc: 'Managing production infrastructure on AWS with K8s. 10M+ requests/day.' },
        { role: 'DevOps Engineer', company: 'Cloud Startup', date: '2017 - 2020', desc: 'Built CI/CD pipelines and container infrastructure from scratch' },
      ],
      testimonials: [
        { name: 'John D.', role: 'CTO', text: 'Rock-solid infrastructure and excellent incident management. True SRE mindset.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'Kubernetes Production Best Practices', date: '7 Jan 2025', excerpt: 'Lessons learned running K8s in production for 3 years...' },
      ],
      style_config: {
        primary: '#059669', // Vert infra (clair)
        primaryDark: '#10B981', // Vert plus clair (dark)
        secondary: '#6366F1', // Indigo (clair)
        secondaryDark: '#818CF8', // Indigo plus clair (dark)
        accent: '#EAB308', // Jaune warning (clair)
        accentDark: '#FACC15', // Jaune plus clair (dark)
        background: '#F9FAFB', // Gris très clair (clair)
        backgroundDark: '#111827', // Gris très foncé (dark)
        fontBody: 'JetBrains Mono',
        fontHead: 'Inter',
        radius: '0.5rem',
        shadow: 'soft',
        style: 'devops-sre',
        monospace: true,
        metrics: true,
      },
      is_published: false,
    },
  },
  // Template Product Designer (Nouveau)
  {
    id: 'product-designer-ux',
    name: 'Product Designer UX',
    description: 'Portfolio UX/Product Design avec case studies détaillés. Focus sur le processus de design, recherche utilisateur et wireframes. Design system showcase. Parfait pour UX/UI designers et product designers.',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=800&h=600&fit=crop',
    data: {
      title: 'Portfolio UX',
      hero_data: {
        title: 'Design for Humans.',
        subtitle: 'Product Designer who bridges user needs and business goals through thoughtful, data-driven design. Creating delightful experiences that users love.',
        ctaPrimary: 'View Case Studies',
        ctaSecondary: 'Let\'s Talk',
        bgImage: '',
      },
      profile_data: {
        name: 'Votre Nom',
        role: 'Senior Product Designer',
        email: 'ux@exemple.com',
        phone: '+33 6 12 34 56 78',
        bio: 'Product designer with 6+ years creating user-centered digital experiences. Specialized in UX research, design systems and product strategy. Designed products used by 5M+ users across web and mobile.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
        socials: { behance: '#', dribbble: '#', linkedin: '#', medium: '#' },
      },
      services: [
        { title: 'UX Research', desc: 'User interviews, testing, personas', icon: 'ph-magnifying-glass' },
        { title: 'Product Design', desc: 'End-to-end product design process', icon: 'ph-figma-logo' },
        { title: 'Design Systems', desc: 'Scalable component libraries', icon: 'ph-grid-four' },
        { title: 'Prototyping', desc: 'High-fidelity interactive prototypes', icon: 'ph-device-mobile' },
      ],
      skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems', 'Wireframing', 'UsabilityTesting', 'Product Strategy'],
      projects: [
        { title: 'SaaS Dashboard Redesign', category: 'Case Study | 40% ↑ engagement', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=600' },
        { title: 'E-commerce Mobile App', category: 'Case Study | 25% ↑ conversion', img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=600' },
        { title: 'Design System Creation', category: 'Design System | 50 components', img: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=600' },
        { title: 'FinTech App UX', category: 'Case Study | 4.8★ rating', img: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=600' },
      ],
      experience: [
        { role: 'Senior Product Designer', company: 'Tech Unicorn', date: '2021 - Présent', desc: 'Lead designer on core product. Increased user engagement by 45%.' },
        { role: 'Product Designer', company: 'Design Studio', date: '2018 - 2021', desc: 'Designed products for startups and established companies' },
      ],
      testimonials: [
        { name: 'Sarah M.', role: 'Product Manager', text: 'Exceptional designer who truly understands users. Data-driven and collaborative.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
      ],
      blog_posts: [
        { title: 'The Product Design Process: A Complete Guide', date: '6 Jan 2025', excerpt: 'From discovery to delivery: my framework for product design projects...' },
      ],
      style_config: {
        primary: '#8B5CF6', // Violet UX (clair)
        primaryDark: '#A78BFA', // Violet plus clair (dark)
        secondary: '#64748B', // Gris (clair)
        secondaryDark: '#94A3B8', // Gris plus clair (dark)
        accent: '#F59E0B', // Orange (clair)
        accentDark: '#FBBF24', // Orange plus clair (dark)
        background: '#FFFFFF', // Blanc (clair)
        backgroundDark: '#1E293B', // Bleu-gris foncé (dark)
        fontBody: 'Inter',
        fontHead: 'Inter',
        radius: '1rem',
        shadow: 'soft',
        style: 'product-designer-ux',
        case_studies: true,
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