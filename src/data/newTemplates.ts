/**
 * NOUVEAUX TEMPLATES AVEC STYLES VISUELS DISTINCTS
 *
 * Chaque template a une identité visuelle unique :
 * 1. Soft Pop Neo-Brutalism - Jouet professionnel avec bordures épaisses
 * 2. Playful Kinetic - Minimalist coloré façon Notion+
 * 3. Spline 3D Immersive - Dark mode avec effets 3D
 */

export interface TemplateStyleConfig {
  primary: string;
  secondary?: string;
  accent?: string;
  background?: string;
  surface?: string;
  fontBody: string;
  fontHead: string;
  radius: string;
  // Propriétés spécifiques aux styles
  template_style?: 'neo-brutalism' | 'playful-kinetic' | 'spline-3d';
  shadow_style?: 'hard' | 'soft' | 'none' | 'glow';
  animation_intensity?: 'low' | 'medium' | 'high';
  border_width?: string;
  color_palette?: string[];
}

export interface NewTemplate {
  id: string;
  name: string;
  category: string;
  description: string;
  thumbnail: string;
  isPremium: boolean;
  data: {
    title: string;
    hero_data: {
      headline: string;
      subheadline: string;
      cta_text: string;
      background_image?: string;
      profile_image?: string;
      badges?: string[];
    };
    profile_data: {
      name: string;
      tagline: string;
      bio: string;
      location: string;
      email: string;
      social_links: {
        platform: string;
        url: string;
        icon: string;
      }[];
    };
    services: {
      id: string;
      title: string;
      description: string;
      icon: string;
      color?: string;
    }[];
    skills: {
      name: string;
      level: number;
      category: string;
      color?: string;
    }[];
    projects: {
      id: string;
      title: string;
      description: string;
      image: string;
      tags: string[];
      link?: string;
      featured: boolean;
    }[];
    experience: {
      id: string;
      company: string;
      position: string;
      period: string;
      description: string;
      logo?: string;
    }[];
    testimonials: {
      id: string;
      name: string;
      role: string;
      company: string;
      content: string;
      avatar: string;
      rating: number;
    }[];
    blog_posts: {
      id: string;
      title: string;
      excerpt: string;
      image: string;
      date: string;
      category: string;
      read_time: string;
    }[];
    style_config: TemplateStyleConfig;
    is_published: boolean;
  };
}

export const newTemplates: NewTemplate[] = [
  // ========================================
  // 1. SOFT POP NEO-BRUTALISM
  // ========================================
  {
    id: 'neo-brutalism-pop',
    name: 'Soft Pop Neo-Brutalism',
    category: 'Creative',
    description: 'Jouet professionnel avec bordures épaisses, ombres portées dures et couleurs électriques',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=600&fit=crop',
    isPremium: true,
    data: {
      title: 'Creative Powerhouse Portfolio',
      hero_data: {
        headline: 'Designer Who Makes Bold Moves',
        subheadline: 'Crafting playful digital experiences that make people smile and businesses grow',
        cta_text: "Let's Create Magic",
        background_image: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=1920&h=1080&fit=crop',
        profile_image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop',
        badges: ['Available for Hire', 'Top Rated 2025', '100+ Projects', 'Fast Response']
      },
      profile_data: {
        name: 'Alex Rivera',
        tagline: 'Bold Creative Designer',
        bio: 'I transform brands into visual experiences that pop off the screen. With a playful approach to serious design challenges, I help companies stand out in crowded markets.',
        location: 'Brooklyn, NY',
        email: 'alex@creativepop.design',
        social_links: [
          { platform: 'Dribbble', url: 'https://dribbble.com/alexrivera', icon: 'dribbble' },
          { platform: 'Instagram', url: 'https://instagram.com/alexrivera', icon: 'instagram' },
          { platform: 'LinkedIn', url: 'https://linkedin.com/in/alexrivera', icon: 'linkedin' },
          { platform: 'Twitter', url: 'https://twitter.com/alexrivera', icon: 'twitter' }
        ]
      },
      services: [
        {
          id: 'srv-1',
          title: 'Brand Identity',
          description: 'Bold logos and cohesive brand systems that make your business unforgettable',
          icon: 'palette',
          color: '#00D9FF' // Electric Blue
        },
        {
          id: 'srv-2',
          title: 'UI/UX Design',
          description: 'Playful interfaces that users actually enjoy interacting with every single day',
          icon: 'smartphone',
          color: '#FFD93D' // Pastel Yellow
        },
        {
          id: 'srv-3',
          title: 'Illustration',
          description: 'Custom visuals that bring personality and warmth to your digital presence',
          icon: 'pen-tool',
          color: '#FF6B6B' // Coral
        },
        {
          id: 'srv-4',
          title: 'Motion Design',
          description: 'Micro-animations and transitions that add delight to every interaction',
          icon: 'zap',
          color: '#4ECDC4' // Mint
        }
      ],
      skills: [
        { name: 'Figma', level: 95, category: 'Design Tools', color: '#00D9FF' },
        { name: 'Adobe Creative Suite', level: 90, category: 'Design Tools', color: '#FFD93D' },
        { name: 'Framer', level: 85, category: 'Prototyping', color: '#FF6B6B' },
        { name: 'Webflow', level: 80, category: 'Development', color: '#4ECDC4' },
        { name: 'Principle', level: 88, category: 'Animation', color: '#00D9FF' },
        { name: 'Procreate', level: 92, category: 'Illustration', color: '#FFD93D' },
        { name: 'Branding', level: 93, category: 'Strategy', color: '#FF6B6B' },
        { name: 'Typography', level: 90, category: 'Design', color: '#4ECDC4' }
      ],
      projects: [
        {
          id: 'proj-1',
          title: 'Bubble Tea Brand Refresh',
          description: 'Complete rebrand for a national bubble tea chain with playful mascots and vibrant packaging',
          image: 'https://images.unsplash.com/photo-1576673442511-7e39b6545c87?w=800&h=600&fit=crop',
          tags: ['Branding', 'Packaging', 'Illustration'],
          link: 'https://behance.net/project',
          featured: true
        },
        {
          id: 'proj-2',
          title: 'FinTech App Redesign',
          description: 'Made banking fun with bold colors and delightful micro-interactions',
          image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop',
          tags: ['UI/UX', 'Mobile', 'Finance'],
          link: 'https://behance.net/project',
          featured: true
        },
        {
          id: 'proj-3',
          title: 'Music Festival Identity',
          description: 'Eye-popping visual system for a 3-day electronic music festival',
          image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800&h=600&fit=crop',
          tags: ['Branding', 'Event Design', 'Motion'],
          featured: true
        },
        {
          id: 'proj-4',
          title: 'E-commerce Platform UI',
          description: 'Playful shopping experience with gamification elements',
          image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop',
          tags: ['UI/UX', 'E-commerce', 'Web'],
          featured: false
        }
      ],
      experience: [
        {
          id: 'exp-1',
          company: 'Pop Design Studio',
          position: 'Senior Creative Designer',
          period: '2023 - Present',
          description: 'Leading bold design initiatives for Fortune 500 clients, specializing in brand refresh projects',
          logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop'
        },
        {
          id: 'exp-2',
          company: 'Vibrant Agency',
          position: 'Mid-Level Designer',
          period: '2021 - 2023',
          description: 'Designed playful interfaces for startups in tech, food, and entertainment sectors',
          logo: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=100&h=100&fit=crop'
        },
        {
          id: 'exp-3',
          company: 'Freelance',
          position: 'Brand & UI Designer',
          period: '2019 - 2021',
          description: 'Built diverse portfolio working with 50+ clients across multiple industries',
          logo: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=100&h=100&fit=crop'
        }
      ],
      testimonials: [
        {
          id: 'test-1',
          name: 'Sarah Chen',
          role: 'CEO',
          company: 'BubblePop Inc',
          content: 'Alex transformed our entire brand! The playful designs increased our customer engagement by 300%. Best investment we ever made.',
          avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
          rating: 5
        },
        {
          id: 'test-2',
          name: 'Marcus Johnson',
          role: 'Product Lead',
          company: 'FinFlow',
          content: 'Our users actually love using our banking app now. Alex made finance feel fun without compromising trust.',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
          rating: 5
        },
        {
          id: 'test-3',
          name: 'Emma Rodriguez',
          role: 'Festival Director',
          company: 'BeatWave Festival',
          content: 'The visual identity Alex created was everywhere on social media. Tickets sold out in record time!',
          avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop',
          rating: 5
        }
      ],
      blog_posts: [
        {
          id: 'blog-1',
          title: 'Why Neo-Brutalism is Taking Over Design',
          excerpt: 'Exploring the bold design trend that is making everything more playful and honest',
          image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&h=500&fit=crop',
          date: '2025-01-15',
          category: 'Design Trends',
          read_time: '5 min'
        },
        {
          id: 'blog-2',
          title: 'Adding Personality to Your Brand',
          excerpt: 'How to make your business stand out with bold colors and playful elements',
          image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=500&fit=crop',
          date: '2025-01-08',
          category: 'Branding',
          read_time: '7 min'
        },
        {
          id: 'blog-3',
          title: 'Micro-Interactions That Delight',
          excerpt: 'Small animations that make big impacts on user experience',
          image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=500&fit=crop',
          date: '2024-12-20',
          category: 'UI/UX',
          read_time: '6 min'
        }
      ],
      style_config: {
        primary: '#00D9FF', // Electric Blue
        secondary: '#FFD93D', // Pastel Yellow
        accent: '#FF6B6B', // Coral
        background: '#F7F7F5', // Off-white
        surface: '#FFFFFF',
        fontBody: 'Inter, system-ui, sans-serif',
        fontHead: 'Space Grotesk, sans-serif', // Bold Grotesk
        radius: '1rem', // Grands rectangles arrondis
        template_style: 'neo-brutalism',
        shadow_style: 'hard',
        animation_intensity: 'high',
        border_width: '3px',
        color_palette: ['#00D9FF', '#FFD93D', '#FF6B6B', '#4ECDC4', '#1A1A1A']
      },
      is_published: true
    }
  },

  // ========================================
  // 2. PLAYFUL KINETIC (Minimalist Coloré)
  // ========================================
  {
    id: 'playful-kinetic',
    name: 'Playful Kinetic',
    category: 'Modern',
    description: 'Clean Brutalism + Notion coloré avec animations chorégraphiées et formes ultra-arrondies',
    thumbnail: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&h=600&fit=crop',
    isPremium: true,
    data: {
      title: 'Motion-First Portfolio',
      hero_data: {
        headline: 'Designer × Developer × Dreamer',
        subheadline: 'I build digital products that move beautifully and work flawlessly',
        cta_text: 'Start a Project',
        background_image: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=1920&h=1080&fit=crop',
        profile_image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop',
        badges: ['Design', 'Code', 'Motion']
      },
      profile_data: {
        name: 'Jamie Park',
        tagline: 'Product Designer & Motion Enthusiast',
        bio: 'I bridge the gap between design and development, creating interfaces that feel alive. Every pixel is intentional, every animation has purpose.',
        location: 'San Francisco, CA',
        email: 'jamie@kineticdesign.co',
        social_links: [
          { platform: 'Behance', url: 'https://behance.net/jamiepark', icon: 'behance' },
          { platform: 'GitHub', url: 'https://github.com/jamiepark', icon: 'github' },
          { platform: 'LinkedIn', url: 'https://linkedin.com/in/jamiepark', icon: 'linkedin' },
          { platform: 'Twitter', url: 'https://twitter.com/jamiepark', icon: 'twitter' }
        ]
      },
      services: [
        {
          id: 'srv-1',
          title: 'Product Design',
          description: 'End-to-end design of digital products with motion and interaction at the core',
          icon: 'layout',
          color: '#E3F53C' // Jaune Acide
        },
        {
          id: 'srv-2',
          title: 'Design Systems',
          description: 'Scalable component libraries that maintain consistency across platforms',
          icon: 'grid',
          color: '#FF5A5A' // Rouge Vif
        },
        {
          id: 'srv-3',
          title: 'Motion Design',
          description: 'Purposeful animations that guide users and enhance understanding',
          icon: 'activity',
          color: '#FFC02D' // Jaune Moutarde
        },
        {
          id: 'srv-4',
          title: 'Development',
          description: 'React + Framer Motion implementation of pixel-perfect designs',
          icon: 'code',
          color: '#E3F53C'
        }
      ],
      skills: [
        { name: 'Figma Design', level: 98, category: 'Design', color: '#E3F53C' },
        { name: 'React', level: 92, category: 'Development', color: '#FF5A5A' },
        { name: 'Framer Motion', level: 95, category: 'Animation', color: '#FFC02D' },
        { name: 'TypeScript', level: 88, category: 'Development', color: '#E3F53C' },
        { name: 'Design Systems', level: 94, category: 'Design', color: '#FF5A5A' },
        { name: 'Tailwind CSS', level: 96, category: 'Development', color: '#FFC02D' },
        { name: 'Prototyping', level: 93, category: 'Design', color: '#E3F53C' },
        { name: 'User Research', level: 85, category: 'Strategy', color: '#FF5A5A' }
      ],
      projects: [
        {
          id: 'proj-1',
          title: 'Task Management SaaS',
          description: 'Clean, motion-rich productivity app with intuitive gestures and smooth transitions',
          image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop',
          tags: ['Product Design', 'React', 'Framer Motion'],
          link: 'https://dribbble.com/shots/project',
          featured: true
        },
        {
          id: 'proj-2',
          title: 'Healthcare Mobile App',
          description: 'Patient-first interface with calming animations and accessible design',
          image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop',
          tags: ['Mobile', 'Healthcare', 'Accessibility'],
          link: 'https://dribbble.com/shots/project',
          featured: true
        },
        {
          id: 'proj-3',
          title: 'Design System Library',
          description: 'Component library used by 50+ designers across enterprise organization',
          image: 'https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=800&h=600&fit=crop',
          tags: ['Design System', 'React', 'Documentation'],
          featured: true
        },
        {
          id: 'proj-4',
          title: 'E-learning Platform',
          description: 'Engaging educational experience with gamification and progress tracking',
          image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop',
          tags: ['Education', 'Gamification', 'Web'],
          featured: false
        }
      ],
      experience: [
        {
          id: 'exp-1',
          company: 'Kinetic Labs',
          position: 'Lead Product Designer',
          period: '2024 - Present',
          description: 'Building next-gen SaaS products with focus on motion design and developer handoff',
          logo: 'https://images.unsplash.com/photo-1567446537708-ac4aa75c9c28?w=100&h=100&fit=crop'
        },
        {
          id: 'exp-2',
          company: 'Motion Studio',
          position: 'Senior Designer & Developer',
          period: '2022 - 2024',
          description: 'Hybrid role designing and coding React applications with advanced animations',
          logo: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=100&h=100&fit=crop'
        },
        {
          id: 'exp-3',
          company: 'Startup Ventures',
          position: 'Product Designer',
          period: '2020 - 2022',
          description: 'Designed and shipped 15+ products from concept to launch',
          logo: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=100&h=100&fit=crop'
        }
      ],
      testimonials: [
        {
          id: 'test-1',
          name: 'David Kim',
          role: 'CTO',
          company: 'TaskFlow',
          content: 'Jamie designs with developers in mind. Every handoff is perfect, and the animations actually enhance performance.',
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
          rating: 5
        },
        {
          id: 'test-2',
          name: 'Lisa Thompson',
          role: 'Head of Product',
          company: 'HealthFirst',
          content: 'Our patient satisfaction scores jumped 40% after Jamie redesigned our app. The motion design makes everything feel effortless.',
          avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop',
          rating: 5
        },
        {
          id: 'test-3',
          name: 'Ryan Martinez',
          role: 'Design Director',
          company: 'Global Corp',
          content: 'The design system Jamie built is used daily by our entire team. It is clean, well-documented, and a joy to work with.',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
          rating: 5
        }
      ],
      blog_posts: [
        {
          id: 'blog-1',
          title: 'Choreographing UI Animations',
          excerpt: 'How to create purposeful motion that enhances user experience instead of distracting',
          image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=500&fit=crop',
          date: '2025-01-20',
          category: 'Motion Design',
          read_time: '8 min'
        },
        {
          id: 'blog-2',
          title: 'Building Design Systems That Scale',
          excerpt: 'Lessons learned from creating component libraries for enterprise teams',
          image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&h=500&fit=crop',
          date: '2025-01-10',
          category: 'Design Systems',
          read_time: '10 min'
        },
        {
          id: 'blog-3',
          title: 'Framer Motion Best Practices',
          excerpt: 'Performance tips and techniques for smooth React animations',
          image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=500&fit=crop',
          date: '2024-12-28',
          category: 'Development',
          read_time: '6 min'
        }
      ],
      style_config: {
        primary: '#E3F53C', // Jaune Acide
        secondary: '#FF5A5A', // Rouge Vif
        accent: '#FFC02D', // Jaune Moutarde
        background: '#F5F5F5', // Gris clair
        surface: '#FFFFFF',
        fontBody: 'Inter, system-ui, sans-serif',
        fontHead: 'Inter, system-ui, sans-serif', // Sans-serif bold
        radius: '2rem', // Très arrondi
        template_style: 'playful-kinetic',
        shadow_style: 'soft',
        animation_intensity: 'high',
        border_width: '0px',
        color_palette: ['#E3F53C', '#FF5A5A', '#FFC02D', '#1A1A1A', '#F5F5F5']
      },
      is_published: true
    }
  },

  // ========================================
  // 3. SPLINE 3D IMMERSIVE
  // ========================================
  {
    id: 'spline-3d-immersive',
    name: 'Spline 3D Immersive',
    category: 'Premium',
    description: 'Dark mode sophistiqué avec intégrations 3D, spotlight effects et glassmorphism',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=600&fit=crop',
    isPremium: true,
    data: {
      title: '3D Interactive Experience',
      hero_data: {
        headline: 'Crafting Immersive Digital Worlds',
        subheadline: 'Where 3D design meets interactive storytelling to create unforgettable experiences',
        cta_text: 'Explore My Work',
        background_image: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=1920&h=1080&fit=crop',
        profile_image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
        badges: ['3D Expert', 'WebGL', 'Spline', 'Three.js']
      },
      profile_data: {
        name: 'Morgan Blake',
        tagline: '3D Designer & Interactive Developer',
        bio: 'I create immersive digital experiences that blur the line between reality and imagination. Specializing in 3D web experiences, I help brands tell their stories in new dimensions.',
        location: 'Los Angeles, CA',
        email: 'morgan@splineworld.design',
        social_links: [
          { platform: 'Spline', url: 'https://spline.design/@morganblake', icon: 'box' },
          { platform: 'Behance', url: 'https://behance.net/morganblake', icon: 'behance' },
          { platform: 'LinkedIn', url: 'https://linkedin.com/in/morganblake', icon: 'linkedin' },
          { platform: 'GitHub', url: 'https://github.com/morganblake', icon: 'github' }
        ]
      },
      services: [
        {
          id: 'srv-1',
          title: '3D Web Experiences',
          description: 'Interactive 3D scenes with Spline, Three.js, and WebGL for next-level engagement',
          icon: 'box',
          color: '#8B5CF6' // Purple accent
        },
        {
          id: 'srv-2',
          title: 'Product Visualization',
          description: '360° product renders and configurators that let customers explore every detail',
          icon: 'cube',
          color: '#06B6D4' // Cyan accent
        },
        {
          id: 'srv-3',
          title: 'Motion Graphics',
          description: 'Cinematic animations and transitions that captivate and tell compelling stories',
          icon: 'film',
          color: '#F59E0B' // Amber accent
        },
        {
          id: 'srv-4',
          title: 'Immersive UI',
          description: 'Dark mode interfaces with depth, glassmorphism, and spatial interactions',
          icon: 'layers',
          color: '#10B981' // Green accent
        }
      ],
      skills: [
        { name: 'Spline 3D', level: 96, category: '3D Tools', color: '#8B5CF6' },
        { name: 'Three.js', level: 90, category: 'Development', color: '#06B6D4' },
        { name: 'Blender', level: 88, category: '3D Tools', color: '#F59E0B' },
        { name: 'WebGL', level: 85, category: 'Development', color: '#10B981' },
        { name: 'Cinema 4D', level: 82, category: '3D Tools', color: '#8B5CF6' },
        { name: 'After Effects', level: 91, category: 'Motion', color: '#06B6D4' },
        { name: 'React Three Fiber', level: 87, category: 'Development', color: '#F59E0B' },
        { name: 'GSAP', level: 93, category: 'Animation', color: '#10B981' }
      ],
      projects: [
        {
          id: 'proj-1',
          title: 'Luxury Watch Configurator',
          description: 'Interactive 3D product viewer with real-time customization and photorealistic rendering',
          image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=600&fit=crop',
          tags: ['3D', 'Product', 'E-commerce', 'Spline'],
          link: 'https://behance.net/gallery/watch',
          featured: true
        },
        {
          id: 'proj-2',
          title: 'Immersive Brand Experience',
          description: '3D storytelling website for tech startup with parallax scroll and WebGL effects',
          image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=600&fit=crop',
          tags: ['3D', 'WebGL', 'Storytelling', 'Three.js'],
          link: 'https://behance.net/gallery/brand',
          featured: true
        },
        {
          id: 'proj-3',
          title: 'Architectural Visualization',
          description: 'Virtual walkthrough of modern architecture with interactive lighting controls',
          image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&h=600&fit=crop',
          tags: ['3D', 'Architecture', 'VR', 'Blender'],
          featured: true
        },
        {
          id: 'proj-4',
          title: 'Game Character Design',
          description: 'Stylized 3D characters with animations for indie game project',
          image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop',
          tags: ['3D', 'Character', 'Animation', 'Gaming'],
          featured: false
        }
      ],
      experience: [
        {
          id: 'exp-1',
          company: 'Immersive Studios',
          position: 'Lead 3D Designer',
          period: '2023 - Present',
          description: 'Creating cutting-edge 3D web experiences for luxury brands and Fortune 500 companies',
          logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&h=100&fit=crop'
        },
        {
          id: 'exp-2',
          company: 'Digital Dimensions',
          position: '3D Motion Designer',
          period: '2021 - 2023',
          description: 'Specialized in product visualization and interactive 3D experiences for e-commerce',
          logo: 'https://images.unsplash.com/photo-1618556450994-a6a128ef0d9d?w=100&h=100&fit=crop'
        },
        {
          id: 'exp-3',
          company: 'Creative Lab',
          position: 'Junior 3D Artist',
          period: '2019 - 2021',
          description: 'Built foundation in 3D modeling, texturing, and rendering for various client projects',
          logo: 'https://images.unsplash.com/photo-1618556450991-2f1af64e8191?w=100&h=100&fit=crop'
        }
      ],
      testimonials: [
        {
          id: 'test-1',
          name: 'Alexandra White',
          role: 'VP Marketing',
          company: 'LuxuryTime Watches',
          content: 'The 3D configurator Morgan built increased our online conversion rate by 250%. Customers love being able to see every angle.',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
          rating: 5
        },
        {
          id: 'test-2',
          name: 'Thomas Anderson',
          role: 'Creative Director',
          company: 'TechVision',
          content: 'Morgan brought our brand story to life in ways we never imagined. The 3D website is a masterpiece that won us 3 industry awards.',
          avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop',
          rating: 5
        },
        {
          id: 'test-3',
          name: 'Sofia Martinez',
          role: 'Architect',
          company: 'Modern Spaces',
          content: 'The virtual walkthrough helped us close deals with clients who could not visit in person. Absolutely game-changing.',
          avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop',
          rating: 5
        }
      ],
      blog_posts: [
        {
          id: 'blog-1',
          title: 'Getting Started with Spline 3D',
          excerpt: 'A comprehensive guide to creating interactive 3D experiences for the web',
          image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=500&fit=crop',
          date: '2025-01-18',
          category: '3D Design',
          read_time: '12 min'
        },
        {
          id: 'blog-2',
          title: 'WebGL Performance Optimization',
          excerpt: 'How to keep 3D web experiences smooth and responsive on all devices',
          image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=500&fit=crop',
          date: '2025-01-05',
          category: 'Development',
          read_time: '9 min'
        },
        {
          id: 'blog-3',
          title: 'The Future of 3D on the Web',
          excerpt: 'Exploring upcoming technologies like WebGPU and their impact on interactive design',
          image: 'https://images.unsplash.com/photo-1618556450994-a6a128ef0d9d?w=800&h=500&fit=crop',
          date: '2024-12-22',
          category: 'Industry Trends',
          read_time: '7 min'
        }
      ],
      style_config: {
        primary: '#FFFFFF', // White text
        secondary: '#8B5CF6', // Purple accent
        accent: '#06B6D4', // Cyan accent
        background: '#0A0A0A', // Deep black
        surface: '#1A1A1A', // Dark surface
        fontBody: 'Inter, system-ui, sans-serif',
        fontHead: 'Cal Sans, Inter, sans-serif', // Modern sans
        radius: '1rem',
        template_style: 'spline-3d',
        shadow_style: 'glow',
        animation_intensity: 'medium',
        border_width: '1px',
        color_palette: ['#FFFFFF', '#8B5CF6', '#06B6D4', '#F59E0B', '#10B981']
      },
      is_published: true
    }
  }
];

export default newTemplates;
