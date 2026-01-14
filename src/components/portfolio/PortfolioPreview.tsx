import React, { memo, useState, useEffect } from 'react';
import { Portfolio } from '../../lib/supabase';
import {
  Quote,
  Mail,
  Phone,
  Linkedin,
  Twitter,
  Instagram,
  Menu,
  X,
  ArrowRight,
  Sparkles,
  Sun,
  Moon
} from 'lucide-react';
import { DynamicIcon } from '../ui/DynamicIcon';

interface PortfolioPreviewProps {
  portfolio: Portfolio;
  forceDarkMode?: boolean;
  isMobilePreview?: boolean;
  containerWidth?: number;
}

function PortfolioPreviewComponent({
  portfolio,
  forceDarkMode = false,
  isMobilePreview = false
}: PortfolioPreviewProps) {
  const { hero_data, profile_data, services, skills, projects, experience, testimonials, blog_posts, style_config } =
    portfolio;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(forceDarkMode);

  // Synchroniser avec forceDarkMode si changé
  useEffect(() => {
    setIsDark(forceDarkMode);
  }, [forceDarkMode]);

  // Dynamic Google Fonts loading
  useEffect(() => {
    const fonts = [style_config.fontHead, style_config.fontBody].filter(Boolean);
    const uniqueFonts = [...new Set(fonts)];

    uniqueFonts.forEach(font => {
      // Check if font is already loaded
      const fontId = `google-font-${font.replace(/\s+/g, '-')}`;
      if (!document.getElementById(fontId)) {
        const link = document.createElement('link');
        link.id = fontId;
        link.rel = 'stylesheet';
        link.href = `https://fonts.googleapis.com/css2?family=${font.replace(/\s+/g, '+')}:wght@400;500;600;700;800&display=swap`;
        document.head.appendChild(link);
      }
    });
  }, [style_config.fontHead, style_config.fontBody]);

  // Gérer le scroll - fonctionne à la fois pour window et pour les conteneurs scrollables
  useEffect(() => {
    const handleScroll = (e: Event): void => {
      // Si l'événement vient d'un conteneur scrollable
      const target = e.target as HTMLElement | null;
      if (target && target.classList && 'scrollTop' in target) {
        const scrollTop = (target as HTMLElement).scrollTop;
        setScrolled(scrollTop > 20);
      } else {
        // Sinon, utiliser window.scrollY (pour la vue desktop)
        setScrolled(window.scrollY > 20);
      }
    };

    // Écouter le scroll sur window (pour desktop)
    window.addEventListener('scroll', handleScroll);

    // Écouter le scroll sur tous les conteneurs avec overflow-y-auto (pour mobile preview)
    const scrollContainers = document.querySelectorAll('.overflow-y-auto');
    scrollContainers.forEach(container => {
      container.addEventListener('scroll', handleScroll);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      scrollContainers.forEach(container => {
        container.removeEventListener('scroll', handleScroll);
      });
    };
  }, []);

  const navLinks = [
    { href: '#about', label: 'À propos' },
    { href: '#services', label: 'Services' },
    { href: '#projects', label: 'Portfolio' },
    { href: '#experience', label: 'Expérience' },
    { href: '#contact', label: 'Contact' },
  ];

  // Helper pour générer des classes conditionnelles basées sur isDark (isolé du mode sombre global)
  // Cela permet au template d'avoir son propre mode sombre indépendant du mode sombre global du site
  const darkClass = (lightClass: string, darkClass: string) => isDark ? darkClass : lightClass;

  // Helper pour obtenir les couleurs selon le mode clair/sombre
  const getColor = (lightColor: string | undefined, darkColor: string | undefined, fallback?: string) => {
    if (isDark && darkColor) return darkColor;
    if (!isDark && lightColor) return lightColor;
    return darkColor || lightColor || fallback || '#000000';
  };

  // Obtenir les couleurs du template selon le mode actuel
  const colors = {
    primary: getColor(style_config.primary, style_config.primaryDark),
    secondary: getColor(style_config.secondary, style_config.secondaryDark),
    accent: getColor(style_config.accent, style_config.accentDark),
    background: getColor(style_config.background, style_config.backgroundDark),
  };

  // Helper pour obtenir les styles basés sur le style_config.style
  const getStyleClasses = () => {
    const styleType = style_config.style || 'default';
    const shadowType = style_config.shadow || 'soft';
    const hasGlassmorphism = style_config.glassmorphism || false;
    const hasGrid = style_config.grid || false;
    const isMonospace = style_config.monospace || false;
    const hasGradient = style_config.gradient || false;
    const hasGlitch = style_config.glitch || false;
    const isOrganic = style_config.organic || false;

    const classes: {
      container?: string;
      card?: string;
      button?: string;
      text?: string;
      shadow?: string;
      border?: string;
    } = {};

    // Styles Neo-Brutalism
    if (styleType.includes('neo-brutalism') || styleType.includes('soft-pop')) {
      classes.shadow = shadowType === 'hard'
        ? 'shadow-[4px_4px_0_0_rgba(0,0,0,1)]'
        : 'shadow-lg';
      classes.border = 'border-[3px] border-black dark:border-white';
      classes.card = 'bg-white dark:bg-neutral-900';
      if (styleType.includes('electric-blue') || styleType.includes('electric')) {
        classes.container = 'bg-[#FAFAFA] dark:bg-[#0A0A0A]';
      } else if (styleType.includes('pastel-yellow') || styleType.includes('pastel')) {
        classes.container = 'bg-[#FFF8E1] dark:bg-[#1A1A1A]';
      } else if (styleType.includes('coral')) {
        classes.container = 'bg-[#FAFAFA] dark:bg-[#1A0A0A]';
      } else if (styleType.includes('mint')) {
        classes.container = 'bg-[#FAFAFA] dark:bg-[#0A1A1A]';
      } else if (styleType.includes('multicolor') || styleType.includes('multi-color')) {
        classes.container = 'bg-[#FAFAFA] dark:bg-[#0A0A0A]';
        classes.card = 'bg-white dark:bg-neutral-900';
      } else if (styleType.includes('dark')) {
        classes.container = 'bg-[#0A0A0A] dark:bg-[#000000]';
      } else {
        // Style Soft Pop par défaut
        classes.container = 'bg-[#FAFAFA] dark:bg-[#0A0A0A]';
      }
    }

    // Styles Playful Kinetic
    if (styleType.includes('playful-kinetic')) {
      classes.shadow = shadowType === 'soft' ? 'shadow-md' : 'shadow-lg';
      classes.border = 'border-2 border-neutral-300 dark:border-neutral-600';
      if (styleType.includes('bento')) {
        classes.card = 'bg-white dark:bg-neutral-900';
      } else if (styleType.includes('glass')) {
        classes.card = hasGlassmorphism
          ? 'bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-white/20'
          : 'bg-white dark:bg-neutral-900';
      } else if (styleType.includes('dark')) {
        classes.container = 'bg-[#0A0A0A] dark:bg-[#000000]';
      }
    }

    // Style Glassmorphism Luxury
    if (styleType.includes('glassmorphism-luxury')) {
      classes.card = 'bg-white/20 dark:bg-neutral-900/20 backdrop-blur-2xl border border-white/30 dark:border-white/10';
      classes.shadow = 'shadow-2xl';
      classes.container = 'bg-gradient-to-br from-neutral-900 via-purple-900 to-neutral-900';
    }

    // Style Cyber Dark
    if (styleType.includes('cyber-dark')) {
      classes.container = 'bg-black dark:bg-black';
      classes.card = 'bg-neutral-900/50 dark:bg-neutral-800/50 border border-neutral-700';
      classes.shadow = 'shadow-[0_0_20px_rgba(0,255,65,0.3)]';
      classes.border = hasGrid ? 'border border-neutral-700' : 'border border-neutral-800';
    }

    // Style Retro Vaporwave
    if (styleType.includes('retro-vaporwave')) {
      classes.container = 'bg-[#0A0A0A] dark:bg-[#000000]';
      classes.card = 'bg-neutral-900/80 dark:bg-neutral-800/80';
      classes.shadow = hasGlitch ? 'shadow-[0_0_30px_rgba(255,0,110,0.5)]' : 'shadow-lg';
    }

    // Style Organic Nature
    if (styleType.includes('organic-nature')) {
      classes.container = 'bg-[#F9FAFB] dark:bg-neutral-900';
      classes.card = 'bg-white/90 dark:bg-neutral-800/90';
      classes.shadow = 'shadow-sm';
      classes.border = isOrganic ? 'border-0' : 'border border-neutral-200 dark:border-neutral-700';
    }

    return classes;
  };

  const styleClasses = getStyleClasses();

  // Déterminer quel layout utiliser (structure vraiment différente, pas juste CSS)
  const styleType = style_config.style || 'default';
  const useSpecialLayout = ['saas-modern-landing', 'saas-modern', 'kinetic-typography', 'bento-grids', 'big-typography'].includes(styleType);

  return (
    <div className={`w-full min-h-screen relative overflow-x-hidden ${styleClasses.container || darkClass('bg-white', 'bg-neutral-900')}`} style={isMobilePreview ? { maxWidth: '100%', width: '100%', paddingTop: 0, marginTop: 0, top: 0 } : {}}>
      {/* Navigation Élégante - Toujours visible en haut */}
      <nav
        className={`${isMobilePreview ? 'relative top-0' : 'sticky top-0'} left-0 right-0 ${isMobilePreview ? 'z-[100]' : 'z-50'} transition-all duration-300 ${scrolled
          ? `${darkClass('bg-white/95', 'bg-neutral-900/95')} backdrop-blur-xl shadow-medium border-b ${darkClass('border-neutral-200/50', 'border-neutral-700/50')}`
          : `${darkClass('bg-white/80', 'bg-neutral-900/80')} backdrop-blur-md`
          }`}
        style={isMobilePreview ? { position: 'relative', top: 0, left: 0, right: 0 } : {}}
      >
        <div className={`w-full relative ${isMobilePreview ? 'px-2' : 'px-3 xs:px-4 sm:px-6 lg:px-8'}`}>
          <div className={`flex items-center justify-between ${isMobilePreview ? 'h-12' : 'h-12 xs:h-14 sm:h-16 lg:h-20'}`}>
            {/* Logo */}
            <a href="#" className="flex items-center gap-1.5 xs:gap-2 sm:gap-3 group flex-shrink-0 min-w-0">
              <div
                className={`${isMobilePreview ? 'w-6 h-6' : 'w-8 h-8 xs:w-10 xs:h-10'} rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 shadow-medium flex-shrink-0`}
                style={{ backgroundColor: colors.primary }}
              >
                <span className={`text-white font-bold ${isMobilePreview ? 'text-xs' : 'text-sm xs:text-base sm:text-lg'}`}>{profile_data.name.charAt(0).toUpperCase()}</span>
              </div>
              <span className={`font-bold ${isMobilePreview ? 'text-xs' : 'text-sm xs:text-base sm:text-lg md:text-xl'} transition-colors truncate ${darkClass('text-neutral-900', 'text-white')}`} style={{ fontFamily: style_config.fontHead }}>
                {profile_data.name.split(' ')[0]}
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden @md:flex items-center gap-3 @lg:gap-6 @xl:gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`text-xs @lg:text-sm font-medium transition-colors relative group whitespace-nowrap ${scrolled
                    ? `${darkClass('text-neutral-700', 'text-neutral-300')} hover:${darkClass('text-neutral-900', 'text-white')}`
                    : `${darkClass('text-neutral-700', 'text-white/90')} hover:${darkClass('text-neutral-900', 'text-white')}`
                    }`}
                >
                  {link.label}
                  <span
                    className="absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full"
                    style={{ backgroundColor: scrolled ? colors.primary : 'white' }}
                  ></span>
                </a>
              ))}
              <a
                href="#contact"
                className={`px-3 xs:px-4 sm:px-5 @lg:px-6 py-2 xs:py-2.5 rounded-xl font-semibold text-xs @lg:text-sm shadow-medium hover:shadow-large transform hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap ${scrolled
                  ? 'text-white'
                  : `text-white ${darkClass('bg-neutral-700/80', 'bg-white/10')} backdrop-blur-md border ${darkClass('border-neutral-600/50', 'border-white/20')} hover:${darkClass('bg-neutral-800/80', 'bg-white/20')}`
                  }`}
                style={scrolled ? {
                  backgroundColor: colors.primary,
                  borderRadius: style_config.radius
                } : {
                  borderRadius: style_config.radius
                }}
              >
                <span className="hidden lg:inline">Travaillons ensemble</span>
                <span className="lg:hidden">Contact</span>
              </a>

              {/* Theme Toggle */}
              <div className={`flex items-center gap-1 ${darkClass('bg-neutral-200', 'bg-neutral-700')} rounded-full p-1`}>
                <button
                  onClick={() => setIsDark(false)}
                  className={`p-1.5 rounded-full transition-all ${!isDark
                    ? 'bg-amber-500 text-white'
                    : `${darkClass('text-neutral-600', 'text-neutral-400')} hover:${darkClass('text-neutral-900', 'text-white')}`
                    }`}
                  aria-label="Mode clair"
                  title="Mode clair"
                >
                  <Sun size={16} />
                </button>
                <button
                  onClick={() => setIsDark(true)}
                  className={`p-1.5 rounded-full transition-all ${isDark
                    ? 'bg-brand-600 text-white'
                    : `${darkClass('text-neutral-600', 'text-neutral-400')} hover:${darkClass('text-neutral-900', 'text-white')}`
                    }`}
                  aria-label="Mode sombre"
                  title="Mode sombre"
                >
                  <Moon size={16} />
                </button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`@md:hidden ${isMobilePreview ? 'p-1.5' : 'p-2'} transition-colors flex-shrink-0 ${isMobilePreview
                ? `${darkClass('bg-neutral-100', 'bg-neutral-800')} rounded-xl ${darkClass('text-neutral-900', 'text-white')} shadow-soft`
                : `${scrolled ? darkClass('text-neutral-700', 'text-neutral-300') : darkClass('text-neutral-700', 'text-white')}`
                }`}
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {mobileMenuOpen ? (
                <X size={isMobilePreview ? 18 : 20} className={isMobilePreview ? '' : 'xs:w-6 xs:h-6'} />
              ) : (
                <Menu size={isMobilePreview ? 18 : 20} className={isMobilePreview ? '' : 'xs:w-6 xs:h-6'} />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div
              id="mobile-menu"
              className={`@lg:hidden ${isMobilePreview ? 'pb-3 pt-2 space-y-2 absolute left-0 right-0 top-full z-[101]' : 'pb-6 pt-4 space-y-4'} animate-fade-in ${darkClass('bg-white', 'bg-neutral-900')} ${isMobilePreview ? 'shadow-medium border-t' : 'backdrop-blur-xl'} ${darkClass('border-neutral-200', 'border-neutral-700')}`}
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block ${isMobilePreview ? 'py-1.5 px-3 text-xs' : 'py-2 text-base'} font-medium transition-colors rounded-xl ${isMobilePreview
                    ? `${darkClass('text-neutral-700', 'text-neutral-200')} hover:${darkClass('bg-neutral-100', 'bg-neutral-800')}`
                    : `${scrolled
                      ? `${darkClass('text-neutral-700', 'text-neutral-300')} hover:${darkClass('text-neutral-900', 'text-white')}`
                      : `${darkClass('text-neutral-700', 'text-white')} hover:${darkClass('text-neutral-900', 'text-white/80')}`
                    }`
                    }`}
                >
                  {link.label}
                </a>
              ))}

              {/* Theme Toggle pour Mobile/Tablette */}
              <div className={`flex items-center justify-center ${isMobilePreview ? 'py-2' : 'py-3'}`}>
                <div className={`flex items-center gap-1 ${darkClass('bg-neutral-200', 'bg-neutral-700')} rounded-full p-1`}>
                  <button
                    onClick={() => setIsDark(false)}
                    className={`p-1.5 rounded-full transition-all ${!isDark
                      ? 'bg-amber-500 text-white'
                      : `${darkClass('text-neutral-600', 'text-neutral-400')} hover:${darkClass('text-neutral-900', 'text-white')}`
                      }`}
                    aria-label="Mode clair"
                    title="Mode clair"
                  >
                    <Sun size={isMobilePreview ? 14 : 16} />
                  </button>
                  <button
                    onClick={() => setIsDark(true)}
                    className={`p-1.5 rounded-full transition-all ${isDark
                      ? 'bg-brand-600 text-white'
                      : `${darkClass('text-neutral-600', 'text-neutral-400')} hover:${darkClass('text-neutral-900', 'text-white')}`
                      }`}
                    aria-label="Mode sombre"
                    title="Mode sombre"
                  >
                    <Moon size={isMobilePreview ? 14 : 16} />
                  </button>
                </div>
              </div>

              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className={`block w-full ${isMobilePreview ? 'px-4 py-2 text-xs' : 'px-6 py-3 text-base'} font-semibold text-center shadow-medium text-white rounded-xl`}
                style={{ backgroundColor: colors.primary, borderRadius: style_config.radius }}
              >
                {isMobilePreview ? 'Contact' : 'Travaillons ensemble'}
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section - Layout conditionnel selon le style */}
      {styleType === 'playful-kinetic' ? (
        /* Hero Playful Kinetic - Layout Notion-like horizontal avec sidebar */
        <section className={`relative ${isMobilePreview ? 'min-h-[70vh] pt-0' : 'min-h-[90vh]'} flex ${darkClass('bg-neutral-50', 'bg-neutral-900')} overflow-hidden`}>
          <div className="w-full max-w-7xl mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">
            <div className={`flex ${isMobilePreview ? 'flex-col gap-6' : 'flex-row gap-12 lg:gap-16'} items-center h-full`}>
              {/* Contenu principal */}
              <div className={`flex-1 ${isMobilePreview ? 'text-center' : ''} ${isMobilePreview ? 'space-y-4' : 'space-y-6 lg:space-y-8'}`}>
                <div className={`inline-flex items-center ${darkClass('bg-white', 'bg-neutral-800')} ${darkClass('text-neutral-700', 'text-neutral-300')} ${isMobilePreview ? 'px-4 py-2 text-xs rounded-full' : 'px-5 py-2.5 text-sm rounded-full'} font-medium`}>
                  {profile_data.role}
                </div>
                <h1 className={`font-bold ${darkClass('text-neutral-900', 'text-white')} leading-tight ${isMobilePreview
                  ? 'text-3xl'
                  : 'text-5xl sm:text-6xl md:text-7xl lg:text-8xl'
                  }`} style={{ fontFamily: style_config.fontHead, wordBreak: 'break-word', overflowWrap: 'break-word' }}>
                  {hero_data.title}
                </h1>
                <p className={`${darkClass('text-neutral-600', 'text-neutral-400')} ${isMobilePreview ? 'text-base' : 'text-xl sm:text-2xl'} max-w-2xl ${isMobilePreview ? 'mx-auto' : ''}`} style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>
                  {hero_data.subtitle}
                </p>
                <div className={`flex ${isMobilePreview ? 'flex-col gap-3' : 'flex-row gap-4'}`}>
                  <a
                    href="#projects"
                    className={`inline-flex items-center justify-center gap-2 text-white font-semibold ${isMobilePreview ? 'px-6 py-3 text-sm' : 'px-8 py-4 text-base'}`}
                    style={{ borderRadius: style_config.radius, backgroundColor: colors.primary }}
                  >
                    <span>{hero_data.ctaPrimary}</span>
                    <ArrowRight size={20} />
                  </a>
                </div>
              </div>
              {/* Sidebar avec infos */}
              {!isMobilePreview && (
                <div className={`w-80 space-y-6 ${darkClass('bg-white', 'bg-neutral-800')} p-8 rounded-3xl shadow-lg`} style={{ borderRadius: style_config.radius }}>
                  <div>
                    <p className={`text-xs uppercase tracking-wider ${darkClass('text-neutral-500', 'text-neutral-400')} mb-2`}>Contact</p>
                    <p className={`font-medium ${darkClass('text-neutral-900', 'text-white')}`}>{profile_data.email}</p>
                  </div>
                  <div>
                    <p className={`text-xs uppercase tracking-wider ${darkClass('text-neutral-500', 'text-neutral-400')} mb-2`}>Téléphone</p>
                    <p className={`font-medium ${darkClass('text-neutral-900', 'text-white')}`}>{profile_data.phone}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      ) : styleType === 'kinetic-typography' ? (
        /* Hero Typographie Massive - Structure vraiment différente */
        <section className={`relative ${isMobilePreview ? 'min-h-[90vh] pt-0' : 'min-h-screen'} flex flex-col justify-center items-center px-4 xs:px-6 sm:px-8 lg:px-12 overflow-hidden ${darkClass('bg-white', 'bg-black')}`}>
          <div className="w-full max-w-7xl mx-auto text-center">
            <h1 className={`font-black ${darkClass('text-neutral-900', 'text-white')} leading-none tracking-tighter ${isMobilePreview
              ? 'text-5xl'
              : 'text-7xl sm:text-8xl md:text-9xl lg:text-[12rem]'
              } mb-8 lg:mb-12`} style={{ fontFamily: style_config.fontHead, wordBreak: 'break-word', overflowWrap: 'break-word', letterSpacing: '-0.05em' }}>
              {hero_data.title.split(' ').map((word, i) => (
                <span key={i} className="inline-block transform hover:scale-110 transition-transform duration-300" style={{ animationDelay: `${i * 0.1}s` }}>
                  {word}
                  {i < hero_data.title.split(' ').length - 1 && '\u00A0'}
                </span>
              ))}
            </h1>
            <p className={`${darkClass('text-neutral-600', 'text-neutral-400')} font-light leading-relaxed max-w-3xl mx-auto ${isMobilePreview
              ? 'text-lg'
              : 'text-2xl sm:text-3xl md:text-4xl'
              } mb-12 lg:mb-16`} style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>
              {hero_data.subtitle}
            </p>
            <div className={`flex ${isMobilePreview ? 'flex-col gap-4' : 'flex-row gap-6'} justify-center`}>
              <a
                href="#projects"
                className={`inline-flex items-center justify-center gap-3 text-white font-bold ${isMobilePreview ? 'px-8 py-4 text-base' : 'px-12 py-6 text-xl'} uppercase tracking-wider`}
                style={{ borderRadius: style_config.radius, backgroundColor: colors.primary }}
              >
                <span>{hero_data.ctaPrimary}</span>
                <ArrowRight size={24} />
              </a>
            </div>
          </div>
        </section>
      ) : styleType === 'saas-modern-landing' || styleType === 'saas-modern' ? (
        /* Hero Horizontal SaaS - Structure vraiment différente */
        <section className={`relative ${isMobilePreview ? 'min-h-[70vh] pt-0' : 'min-h-[85vh]'} flex items-center px-4 xs:px-6 sm:px-8 lg:px-12 xl:px-16 overflow-hidden ${darkClass('bg-white', 'bg-neutral-900')}`}>
          <div className="w-full max-w-7xl mx-auto">
            <div className={`grid ${isMobilePreview ? 'grid-cols-1 gap-6' : 'grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16'} items-center`}>
              {/* Contenu à gauche */}
              <div className={`${isMobilePreview ? 'text-center space-y-4' : 'space-y-6 lg:space-y-8'} ${isMobilePreview ? '' : 'lg:text-left'}`}>
                <div className={`inline-flex items-center rounded-full ${darkClass('bg-neutral-100', 'bg-neutral-800')} ${isMobilePreview ? 'px-3 py-1 text-xs' : 'px-4 py-2 text-sm'} font-medium`} style={{ color: colors.primary }}>
                  <Sparkles size={isMobilePreview ? 14 : 18} className="mr-2" fill="currentColor" />
                  {isMobilePreview ? (portfolio.title || 'Portfolio') : (profile_data.role || 'Portfolio')}
                </div>
                <h1 className={`font-extrabold ${darkClass('text-neutral-900', 'text-white')} leading-tight ${isMobilePreview
                  ? 'text-2xl'
                  : 'text-4xl sm:text-5xl md:text-6xl lg:text-7xl'
                  }`} style={{ fontFamily: style_config.fontHead, wordBreak: 'break-word', overflowWrap: 'break-word' }}>
                  {hero_data.title}
                </h1>
                <p className={`${darkClass('text-neutral-600', 'text-neutral-400')} leading-relaxed ${isMobilePreview
                  ? 'text-sm'
                  : 'text-lg sm:text-xl md:text-2xl max-w-2xl'
                  }`} style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>
                  {hero_data.subtitle}
                </p>
                <div className={`flex ${isMobilePreview ? 'flex-col gap-3' : 'flex-row gap-4'} ${isMobilePreview ? '' : 'lg:justify-start justify-center'}`}>
                  <a
                    href="#projects"
                    className={`inline-flex items-center justify-center gap-2 text-white font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 ${isMobilePreview ? 'px-6 py-3 text-sm' : 'px-8 py-4 text-base'}`}
                    style={{ borderRadius: style_config.radius, backgroundColor: colors.primary }}
                  >
                    <span>{hero_data.ctaPrimary}</span>
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                  {hero_data.ctaSecondary && (
                    <a
                      href="#contact"
                      className={`inline-flex items-center justify-center ${darkClass('bg-neutral-100', 'bg-neutral-800')} ${darkClass('text-neutral-900', 'text-white')} border-2 ${darkClass('border-neutral-200', 'border-neutral-700')} font-semibold transition-all duration-300 ${isMobilePreview ? 'px-6 py-3 text-sm' : 'px-8 py-4 text-base'}`}
                      style={{ borderRadius: style_config.radius }}
                    >
                      <span>{hero_data.ctaSecondary}</span>
                    </a>
                  )}
                </div>
              </div>
              {/* Visual à droite */}
              <div className={`relative ${isMobilePreview ? 'h-64' : 'h-96 lg:h-[500px]'} rounded-2xl overflow-hidden shadow-2xl`}>
                {hero_data.bgImage ? (
                  <img
                    src={hero_data.bgImage}
                    alt="Hero visual"
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-neutral-800 to-neutral-900 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full" style={{ backgroundColor: colors.primary, opacity: 0.2 }}></div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      ) : styleType === 'glassmorphism-luxury' ? (
        /* Hero Glassmorphism Luxury - Sections flottantes avec blur */
        <section className={`relative ${isMobilePreview ? 'min-h-[85vh] pt-0' : 'min-h-screen'} flex items-center justify-center px-4 xs:px-6 sm:px-8 lg:px-12 overflow-hidden bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900`}>
          <div className="absolute inset-0 backdrop-blur-3xl"></div>
          <div className="relative z-10 w-full max-w-6xl mx-auto text-center">
            <div className={`bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-8 lg:p-16 shadow-2xl ${isMobilePreview ? 'space-y-4' : 'space-y-8'}`} style={{ borderRadius: style_config.radius }}>
              <h1 className={`font-bold text-white leading-tight ${isMobilePreview
                ? 'text-4xl'
                : 'text-6xl sm:text-7xl md:text-8xl'
                } mb-6 lg:mb-8`} style={{ fontFamily: style_config.fontHead, wordBreak: 'break-word', overflowWrap: 'break-word' }}>
                {hero_data.title}
              </h1>
              <p className={`text-white/90 ${isMobilePreview ? 'text-lg' : 'text-2xl sm:text-3xl'} max-w-3xl mx-auto mb-8 lg:mb-12`} style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>
                {hero_data.subtitle}
              </p>
              <a
                href="#projects"
                className={`inline-flex items-center justify-center gap-3 text-white font-bold ${isMobilePreview ? 'px-8 py-4 text-base' : 'px-12 py-6 text-lg'} rounded-full bg-white/20 backdrop-blur-md border border-white/30 hover:bg-white/30 transition-all`}
              >
                <span>{hero_data.ctaPrimary}</span>
                <ArrowRight size={24} />
              </a>
            </div>
          </div>
        </section>
      ) : styleType === 'cyber-dark' ? (
        /* Hero Cyber Dark - Grille cyberpunk, typo monospace */
        <section className={`relative ${isMobilePreview ? 'min-h-[85vh] pt-0' : 'min-h-screen'} flex items-center justify-center px-4 xs:px-6 sm:px-8 lg:px-12 overflow-hidden bg-black`}>
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(cyan 1px, transparent 1px), linear-gradient(90deg, cyan 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>
          <div className="relative z-10 w-full max-w-6xl mx-auto text-center space-y-8 lg:space-y-12">
            <div className="inline-block px-4 py-2 border-2 border-cyan-400 text-cyan-400 font-mono text-sm uppercase tracking-widest">
              SYSTEM INITIALIZED
            </div>
            <h1 className={`font-black text-cyan-400 leading-none tracking-tight font-mono ${isMobilePreview
              ? 'text-4xl'
              : 'text-6xl sm:text-7xl md:text-8xl lg:text-9xl'
              }`} style={{ fontFamily: 'JetBrains Mono, monospace', wordBreak: 'break-word', overflowWrap: 'break-word', textShadow: '0 0 20px rgba(0,255,255,0.5)' }}>
              {hero_data.title.toUpperCase()}
            </h1>
            <p className={`text-cyan-300 font-mono ${isMobilePreview ? 'text-base' : 'text-xl sm:text-2xl'} max-w-3xl mx-auto`} style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>
              {hero_data.subtitle}
            </p>
            <a
              href="#projects"
              className={`inline-flex items-center justify-center gap-3 text-black font-bold font-mono uppercase tracking-wider ${isMobilePreview ? 'px-8 py-4 text-sm' : 'px-12 py-6 text-base'} border-2 border-cyan-400 bg-cyan-400 hover:bg-cyan-300 transition-all`}
              style={{ boxShadow: '0 0 30px rgba(0,255,255,0.5)' }}
            >
              <span>{hero_data.ctaPrimary.toUpperCase()}</span>
              <ArrowRight size={20} />
            </a>
          </div>
        </section>
      ) : styleType === 'retro-vaporwave' ? (
        /* Hero Retro Vaporwave - Gradients pastel néon, esthétique 80s */
        <section className={`relative ${isMobilePreview ? 'min-h-[85vh] pt-0' : 'min-h-screen'} flex items-center justify-center px-4 xs:px-6 sm:px-8 lg:px-12 overflow-hidden`} style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #4facfe 75%, #00f2fe 100%)' }}>
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)' }}></div>
          <div className="relative z-10 w-full max-w-6xl mx-auto text-center space-y-8 lg:space-y-12">
            <h1 className={`font-black text-white leading-none tracking-tight ${isMobilePreview
              ? 'text-5xl'
              : 'text-7xl sm:text-8xl md:text-9xl'
              }`} style={{ fontFamily: style_config.fontHead, wordBreak: 'break-word', overflowWrap: 'break-word', textShadow: '0 0 30px rgba(255,0,110,0.5), 0 0 60px rgba(0,245,255,0.5)' }}>
              {hero_data.title.toUpperCase()}
            </h1>
            <p className={`text-white/90 ${isMobilePreview ? 'text-xl' : 'text-2xl sm:text-3xl'} max-w-3xl mx-auto font-light`} style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>
              {hero_data.subtitle}
            </p>
            <a
              href="#projects"
              className={`inline-flex items-center justify-center gap-3 text-black font-bold uppercase tracking-wider ${isMobilePreview ? 'px-10 py-4 text-base' : 'px-16 py-6 text-xl'} bg-white hover:bg-pink-200 transition-all rounded-full`}
              style={{ boxShadow: '0 0 40px rgba(255,0,110,0.6)' }}
            >
              <span>{hero_data.ctaPrimary}</span>
              <ArrowRight size={24} />
            </a>
          </div>
        </section>
      ) : styleType === 'organic-nature' ? (
        /* Hero Organic Nature - Formes fluides, sections courbées */
        <section className={`relative ${isMobilePreview ? 'min-h-[85vh] pt-0' : 'min-h-screen'} flex items-center justify-center px-4 xs:px-6 sm:px-8 lg:px-12 overflow-hidden ${darkClass('bg-gradient-to-br from-green-50 to-emerald-100', 'bg-gradient-to-br from-green-900 to-emerald-900')}`}>
          <div className="absolute top-20 left-20 w-64 h-64 bg-green-400/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-emerald-400/20 rounded-full blur-3xl"></div>
          <div className="relative z-10 w-full max-w-6xl mx-auto text-center space-y-8 lg:space-y-12">
            <h1 className={`font-bold ${darkClass('text-green-900', 'text-green-100')} leading-tight ${isMobilePreview
              ? 'text-5xl'
              : 'text-7xl sm:text-8xl md:text-9xl'
              }`} style={{ fontFamily: style_config.fontHead, wordBreak: 'break-word', overflowWrap: 'break-word' }}>
              {hero_data.title}
            </h1>
            <p className={`${darkClass('text-green-700', 'text-green-200')} ${isMobilePreview ? 'text-xl' : 'text-2xl sm:text-3xl'} max-w-3xl mx-auto`} style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>
              {hero_data.subtitle}
            </p>
            <a
              href="#projects"
              className={`inline-flex items-center justify-center gap-3 text-white font-semibold ${isMobilePreview ? 'px-10 py-4 text-base' : 'px-16 py-6 text-xl'} rounded-full`}
              style={{ borderRadius: '9999px', backgroundColor: colors.primary }}
            >
              <span>{hero_data.ctaPrimary}</span>
              <ArrowRight size={24} />
            </a>
          </div>
        </section>
      ) : styleType === 'big-typography' ? (
        /* Hero Big Typography - Typographie massive avec sections espacées */
        <section className={`relative ${isMobilePreview ? 'min-h-[90vh] pt-0' : 'min-h-screen'} flex items-center justify-center px-4 xs:px-6 sm:px-8 lg:px-12 overflow-hidden ${darkClass('bg-white', 'bg-neutral-900')}`}>
          <div className="w-full max-w-7xl mx-auto">
            <div className={`space-y-16 lg:space-y-24 ${isMobilePreview ? 'text-center' : ''}`}>
              <h1 className={`font-black ${darkClass('text-neutral-900', 'text-white')} leading-none tracking-tighter ${isMobilePreview
                ? 'text-6xl'
                : 'text-8xl sm:text-9xl md:text-[10rem] lg:text-[14rem]'
                }`} style={{ fontFamily: style_config.fontHead, wordBreak: 'break-word', overflowWrap: 'break-word', letterSpacing: '-0.08em' }}>
                {hero_data.title}
              </h1>
              <div className={`${isMobilePreview ? 'space-y-6' : 'space-y-12 lg:space-y-16'}`}>
                <p className={`${darkClass('text-neutral-600', 'text-neutral-400')} ${isMobilePreview ? 'text-xl' : 'text-3xl sm:text-4xl md:text-5xl'} max-w-4xl ${isMobilePreview ? 'mx-auto' : ''} font-light`} style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>
                  {hero_data.subtitle}
                </p>
                <a
                  href="#projects"
                  className={`inline-flex items-center justify-center gap-4 text-white font-bold uppercase tracking-widest ${isMobilePreview ? 'px-12 py-5 text-lg' : 'px-20 py-8 text-2xl'}`}
                  style={{ borderRadius: style_config.radius, backgroundColor: colors.primary }}
                >
                  <span>{hero_data.ctaPrimary}</span>
                  <ArrowRight size={28} />
                </a>
              </div>
            </div>
          </div>
        </section>
      ) : styleType === '3d-interactive' || styleType === 'immersive-3d' ? (
        /* Hero 3D Interactive - Sections avec zones 3D intégrées */
        <section className={`relative ${isMobilePreview ? 'min-h-[85vh] pt-0' : 'min-h-screen'} flex items-center justify-center px-4 xs:px-6 sm:px-8 lg:px-12 overflow-hidden bg-black`}>
          <div className="absolute inset-0 flex items-center justify-center opacity-20">
            <div className="w-96 h-96 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 blur-3xl"></div>
          </div>
          <div className="relative z-10 w-full max-w-6xl mx-auto text-center space-y-8 lg:space-y-12">
            <div className="inline-block px-6 py-3 border border-purple-400/50 text-purple-400 font-medium text-sm uppercase tracking-widest bg-black/50 backdrop-blur-sm">
              3D EXPERIENCE
            </div>
            <h1 className={`font-bold text-white leading-tight ${isMobilePreview
              ? 'text-5xl'
              : 'text-7xl sm:text-8xl md:text-9xl'
              }`} style={{ fontFamily: style_config.fontHead, wordBreak: 'break-word', overflowWrap: 'break-word' }}>
              {hero_data.title}
            </h1>
            <p className={`text-purple-300 ${isMobilePreview ? 'text-xl' : 'text-2xl sm:text-3xl'} max-w-3xl mx-auto`} style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>
              {hero_data.subtitle}
            </p>
            <a
              href="#projects"
              className={`inline-flex items-center justify-center gap-3 text-white font-bold ${isMobilePreview ? 'px-10 py-4 text-base' : 'px-16 py-6 text-xl'} bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 transition-all rounded-xl`}
            >
              <span>{hero_data.ctaPrimary}</span>
              <ArrowRight size={24} />
            </a>
          </div>
        </section>
      ) : styleType === 'futuristic-kinetic' ? (
        /* Hero Futuristic Kinetic - Sections animées avec effets futuristes */
        <section className={`relative ${isMobilePreview ? 'min-h-[85vh] pt-0' : 'min-h-screen'} flex items-center justify-center px-4 xs:px-6 sm:px-8 lg:px-12 overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900`}>
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-cyan-500/30 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>
          <div className="relative z-10 w-full max-w-6xl mx-auto text-center space-y-8 lg:space-y-12">
            <h1 className={`font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 leading-none ${isMobilePreview
              ? 'text-5xl'
              : 'text-7xl sm:text-8xl md:text-9xl'
              }`} style={{ fontFamily: style_config.fontHead, wordBreak: 'break-word', overflowWrap: 'break-word', backgroundSize: '200% auto' }}>
              {hero_data.title}
            </h1>
            <p className={`text-cyan-200 ${isMobilePreview ? 'text-xl' : 'text-2xl sm:text-3xl'} max-w-3xl mx-auto`} style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>
              {hero_data.subtitle}
            </p>
            <a
              href="#projects"
              className={`inline-flex items-center justify-center gap-3 text-black font-bold ${isMobilePreview ? 'px-10 py-4 text-base' : 'px-16 py-6 text-xl'} bg-gradient-to-r from-cyan-400 to-purple-400 hover:from-cyan-300 hover:to-purple-300 transition-all rounded-full`}
            >
              <span>{hero_data.ctaPrimary}</span>
              <ArrowRight size={24} />
            </a>
          </div>
        </section>
      ) : styleType === 'playful-emoticon' ? (
        /* Hero Playful Emoticon - Sections ludiques avec emojis */
        <section className={`relative ${isMobilePreview ? 'min-h-[85vh] pt-0' : 'min-h-screen'} flex items-center justify-center px-4 xs:px-6 sm:px-8 lg:px-12 overflow-hidden ${darkClass('bg-gradient-to-br from-yellow-50 to-orange-100', 'bg-gradient-to-br from-purple-900 to-pink-900')}`}>
          <div className="relative z-10 w-full max-w-6xl mx-auto text-center space-y-8 lg:space-y-12">
            <div className={`text-6xl lg:text-8xl mb-4 ${isMobilePreview ? '' : 'animate-bounce'}`}>🎨✨</div>
            <h1 className={`font-bold ${darkClass('text-neutral-900', 'text-white')} leading-tight ${isMobilePreview
              ? 'text-5xl'
              : 'text-7xl sm:text-8xl md:text-9xl'
              }`} style={{ fontFamily: style_config.fontHead, wordBreak: 'break-word', overflowWrap: 'break-word' }}>
              {hero_data.title} 🚀
            </h1>
            <p className={`${darkClass('text-neutral-700', 'text-neutral-200')} ${isMobilePreview ? 'text-xl' : 'text-2xl sm:text-3xl'} max-w-3xl mx-auto`} style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>
              {hero_data.subtitle} 💫
            </p>
            <a
              href="#projects"
              className={`inline-flex items-center justify-center gap-3 text-white font-bold ${isMobilePreview ? 'px-10 py-4 text-base' : 'px-16 py-6 text-xl'} rounded-full transform hover:scale-110 transition-all`}
              style={{ borderRadius: '9999px', backgroundColor: colors.primary }}
            >
              <span>{hero_data.ctaPrimary}</span>
              <ArrowRight size={24} />
            </a>
          </div>
        </section>
      ) : (
        /* Hero Centré Classique - Layout par défaut (Adaptatif Light/Dark) */
        <section
          className={`relative ${isMobilePreview ? 'min-h-[60vh] pt-0' : 'min-h-[70vh] xs:min-h-[80vh]'} flex items-center justify-center px-4 xs:px-6 sm:px-8 lg:px-12 overflow-hidden`}
          style={{ backgroundColor: !hero_data.bgImage ? colors.background : undefined }}
        >
          {/* Background avec effets */}
          {hero_data.bgImage ? (
            <>
              <div
                className={`absolute inset-0 ${darkClass('opacity-20', 'opacity-10')} bg-cover bg-center scale-105`}
                style={{ backgroundImage: `url('${hero_data.bgImage}')` }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-br from-neutral-900/95 via-neutral-800/90 to-neutral-900/95"></div>
            </>
          ) : (
            /* Fond couleur unie (géré par le style parent) + gradient subtil */
            <div className={`absolute inset-0 bg-gradient-to-br ${darkClass('from-white/0 to-neutral-100/50', 'from-black/0 to-neutral-900/50')}`}></div>
          )}

          {/* Effets de particules animées */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div
              className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full blur-3xl opacity-30 animate-pulse-slow"
              style={{ backgroundColor: colors.primary }}
            ></div>
            <div
              className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-20 animate-pulse-slow"
              style={{
                backgroundColor: colors.primary,
              }}
            ></div>
          </div>

          {/* Contenu Hero */}
          <div className={`relative z-10 w-full text-center ${isMobilePreview ? 'space-y-3 px-3' : 'space-y-6 xs:space-y-8 sm:space-y-10 px-4 xs:px-6'
            }`}>
            <div className={`inline-flex items-center rounded-full border backdrop-blur-md shadow-medium ${
                hero_data.bgImage
                  ? 'bg-white/10 border-white/10'
                  : `${darkClass('bg-white/50 border-neutral-200', 'bg-neutral-800/50 border-neutral-700')}`
              } ${isMobilePreview ? 'text-[9px] gap-1 px-2 py-1' : 'text-xs xs:text-sm gap-1.5 px-3 py-1.5'
              }`}>
              <Sparkles size={isMobilePreview ? 10 : 16} className={hero_data.bgImage ? "text-yellow-400" : "text-brand-500"} fill="currentColor" />
              <span className={`font-medium ${hero_data.bgImage ? 'text-gray-200' : darkClass('text-neutral-700', 'text-neutral-200')}`}>
                {isMobilePreview ? 'Mon portfolio' : 'Bienvenue sur mon portfolio'}
              </span>
            </div>

            <h1 className={`font-extrabold tracking-tight drop-shadow-lg px-2 mx-auto leading-tight ${
              hero_data.bgImage
                ? 'text-white'
                : darkClass('text-neutral-900', 'text-white')
              } ${isMobilePreview
              ? 'text-lg max-w-full'
              : 'text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl max-w-full xs:max-w-lg sm:max-w-2xl md:max-w-4xl lg:max-w-6xl'
              }`} style={{ fontFamily: style_config.fontHead, wordBreak: 'break-word', overflowWrap: 'break-word' }}>
              {hero_data.title}
            </h1>

            <p className={`font-normal mx-auto px-2 leading-relaxed ${
              hero_data.bgImage
                ? 'text-gray-300'
                : darkClass('text-neutral-600', 'text-neutral-400')
              } ${isMobilePreview
              ? 'text-xs max-w-full'
              : 'text-base xs:text-lg sm:text-l md:text-xl lg:text-2xl max-w-lg xs:max-w-xl sm:max-w-3xl'
              }`}>
              {hero_data.subtitle}
            </p>

            {/* CTA Buttons */}
            <div className={`flex gap-2 justify-center mx-auto w-full ${isMobilePreview ? 'max-w-full pt-2 px-2 flex-row' : 'max-w-lg pt-4 px-4 flex-col sm:flex-row gap-3'
              }`}>
              <a
                href="#projects"
                className={`group inline-flex items-center justify-center gap-1.5 text-white font-semibold ${styleClasses.shadow || 'shadow-medium shadow-brand-900/50'} hover:shadow-large transform hover:scale-[1.02] transition-all duration-300 ${isMobilePreview
                  ? 'px-3 py-2 text-[10px] flex-1'
                  : 'px-8 py-3 xs:py-4 text-sm xs:text-base w-full sm:w-auto gap-2'
                  } ${styleClasses.border || ''}`}
                style={{ borderRadius: style_config.radius, backgroundColor: colors.primary }}
              >
                <span>{hero_data.ctaPrimary}</span>
                <ArrowRight size={isMobilePreview ? 12 : 18} className="group-hover:translate-x-1 transition-transform flex-shrink-0" />
              </a>
              {hero_data.ctaSecondary && (
                <a
                  href="#contact"
                  className={`group inline-flex items-center justify-center text-white bg-white/10 border border-white/10 hover:bg-white/20 font-semibold backdrop-blur-md transition-all duration-300 ${isMobilePreview
                    ? 'px-3 py-2 text-[10px] flex-1 gap-1.5'
                    : 'px-8 py-3 xs:py-4 text-sm xs:text-base w-full sm:w-auto gap-2'
                    }`}
                  style={{ borderRadius: style_config.radius }}
                >
                  <span>{hero_data.ctaSecondary}</span>
                </a>
              )}
            </div>

            {/* Scroll Indicator - Hidden in mobile preview */}
            {!isMobilePreview && (
              <div className="hidden sm:block absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
                <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
                  <div className="w-1.5 h-3 bg-white/50 rounded-full mt-2"></div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* About Section - Layout conditionnel selon le style */}
      {styleType === 'playful-kinetic' ? (
        /* About Playful Kinetic - Layout horizontal avec sidebar */
        <section id="about" className={`${darkClass('bg-neutral-50', 'bg-neutral-900')} ${isMobilePreview ? 'py-4 px-3' : 'py-12 lg:py-20 px-4 xs:px-6 sm:px-8 lg:px-12'}`}>
          <div className="w-full max-w-7xl mx-auto">
            <div className={`grid ${isMobilePreview ? 'grid-cols-1 gap-8' : 'grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16'} items-start`}>
              <div className={`${isMobilePreview ? 'text-center' : 'lg:col-span-2'} ${isMobilePreview ? 'space-y-4' : 'space-y-6'}`}>
                <div className={`inline-block ${darkClass('bg-white', 'bg-neutral-800')} ${darkClass('text-neutral-600', 'text-neutral-400')} ${isMobilePreview ? 'px-4 py-2 text-xs rounded-full' : 'px-5 py-2.5 text-sm rounded-full'} font-medium`}>
                  {profile_data.role}
                </div>
                <h2 className={`font-bold ${darkClass('text-neutral-900', 'text-white')} ${isMobilePreview ? 'text-2xl' : 'text-4xl lg:text-5xl'}`} style={{ fontFamily: style_config.fontHead }}>
                  Bonjour, je suis {profile_data.name.split(' ')[0]}
                </h2>
                <p className={`${darkClass('text-neutral-600', 'text-neutral-400')} ${isMobilePreview ? 'text-base' : 'text-lg lg:text-xl'}`}>
                  {profile_data.bio}
                </p>
                {skills.length > 0 && (
                  <div className={`flex flex-wrap ${isMobilePreview ? 'gap-2' : 'gap-3'} pt-4`}>
                    {skills.slice(0, isMobilePreview ? 6 : 8).map((skill, i) => (
                      <span key={i} className={`${darkClass('bg-white', 'bg-neutral-800')} ${darkClass('border border-neutral-200', 'border-neutral-700')} ${isMobilePreview ? 'px-3 py-1.5 text-xs rounded-xl' : 'px-4 py-2 text-sm rounded-xl'} font-medium`}>
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              {!isMobilePreview && (
                <div className="lg:col-span-1">
                  <div className={`${darkClass('bg-white', 'bg-neutral-800')} ${darkClass('border border-neutral-200', 'border-neutral-700')} p-8 rounded-3xl`} style={{ borderRadius: style_config.radius }}>
                    <img src={profile_data.avatar} alt={profile_data.name} className="w-full aspect-square object-cover rounded-2xl mb-6" style={{ borderRadius: style_config.radius }} />
                    <div className="space-y-4">
                      <div>
                        <p className={`text-xs uppercase tracking-wider ${darkClass('text-neutral-500', 'text-neutral-400')} mb-1`}>Email</p>
                        <p className={`font-medium ${darkClass('text-neutral-900', 'text-white')}`}>{profile_data.email}</p>
                      </div>
                      <div>
                        <p className={`text-xs uppercase tracking-wider ${darkClass('text-neutral-500', 'text-neutral-400')} mb-1`}>Téléphone</p>
                        <p className={`font-medium ${darkClass('text-neutral-900', 'text-white')}`}>{profile_data.phone}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      ) : styleType === 'kinetic-typography' || styleType === 'big-typography' ? (
        /* About Typography - Layout centré avec typographie massive */
        <section id="about" className={`${darkClass('bg-white', 'bg-neutral-900')} ${isMobilePreview ? 'py-4 px-3' : 'py-16 lg:py-24 px-4 xs:px-6 sm:px-8 lg:px-12'}`}>
          <div className="w-full max-w-5xl mx-auto text-center">
            <img src={profile_data.avatar} alt={profile_data.name} className={`${isMobilePreview ? 'w-32 h-32 mb-8' : 'w-48 h-48 lg:w-64 lg:h-64 mb-12 lg:mb-16'} rounded-full mx-auto object-cover`} />
            <div className={`inline-block ${darkClass('bg-neutral-100', 'bg-neutral-800')} ${darkClass('text-neutral-600', 'text-neutral-400')} ${isMobilePreview ? 'px-5 py-2.5 text-sm rounded-full mb-6' : 'px-8 py-4 text-base rounded-full mb-8 lg:mb-12'} font-medium uppercase tracking-wide`}>
              {profile_data.role}
            </div>
            <h2 className={`font-black ${darkClass('text-neutral-900', 'text-white')} ${isMobilePreview ? 'text-4xl mb-6' : 'text-6xl lg:text-8xl mb-8 lg:mb-12'} uppercase tracking-tight`} style={{ fontFamily: style_config.fontHead, letterSpacing: '-0.05em' }}>
              {profile_data.name.split(' ')[0]}
            </h2>
            <p className={`${darkClass('text-neutral-600', 'text-neutral-400')} ${isMobilePreview ? 'text-lg' : 'text-2xl lg:text-3xl'} max-w-4xl mx-auto font-light mb-12 lg:mb-16`}>
              {profile_data.bio}
            </p>
            {skills.length > 0 && (
              <div className={`flex flex-wrap justify-center ${isMobilePreview ? 'gap-3' : 'gap-4 lg:gap-6'}`}>
                {skills.slice(0, isMobilePreview ? 6 : 10).map((skill, i) => (
                  <span key={i} className={`${darkClass('bg-neutral-100', 'bg-neutral-800')} ${darkClass('border-2 border-neutral-200', 'border-neutral-700')} ${isMobilePreview ? 'px-4 py-2 text-sm rounded-xl' : 'px-6 py-3 text-base rounded-2xl'} font-semibold`}>
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>
      ) : styleType === 'cyber-dark' ? (
        /* About Cyber Dark - Layout avec grille cyberpunk */
        <section id="about" className={`bg-black ${isMobilePreview ? 'py-4 px-3' : 'py-12 lg:py-20 px-4 xs:px-6 sm:px-8 lg:px-12'}`}>
          <div className="w-full max-w-7xl mx-auto">
            <div className="text-center mb-12 lg:mb-16">
              <div className="inline-block px-4 py-2 border-2 border-cyan-400 text-cyan-400 font-mono text-sm uppercase tracking-widest mb-4">
                ABOUT
              </div>
              <h2 className={`font-black text-cyan-400 font-mono text-4xl lg:text-6xl uppercase tracking-tight`} style={{ fontFamily: 'JetBrains Mono, monospace', textShadow: '0 0 20px rgba(0,255,255,0.5)' }}>
                PROFILE
              </h2>
            </div>
            <div className={`grid ${isMobilePreview ? 'grid-cols-1 gap-8' : 'grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16'} border-2 border-cyan-400/20 p-6 lg:p-8`}>
              <div className="text-center lg:text-left">
                <div className={`inline-block border-2 border-cyan-400/50 ${isMobilePreview ? 'w-32 h-32 mb-6' : 'w-48 h-48 lg:w-64 lg:h-64 mb-8 lg:mb-12'} rounded-full overflow-hidden mx-auto lg:mx-0`}>
                  <img src={profile_data.avatar} alt={profile_data.name} className="w-full h-full object-cover" />
                </div>
                <div className="text-cyan-400 font-mono text-xs uppercase tracking-widest mb-2">{profile_data.role}</div>
                <h2 className={`font-bold text-cyan-300 font-mono text-2xl lg:text-4xl uppercase mb-4`} style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                  {profile_data.name.toUpperCase()}
                </h2>
              </div>
              <div className="space-y-6">
                <div>
                  <div className="text-cyan-400 font-mono text-sm uppercase tracking-widest mb-2">BIO</div>
                  <p className={`text-cyan-300/80 font-mono ${isMobilePreview ? 'text-base' : 'text-lg lg:text-xl'}`}>
                    {profile_data.bio}
                  </p>
                </div>
                {skills.length > 0 && (
                  <div>
                    <div className="text-cyan-400 font-mono text-sm uppercase tracking-widest mb-4">SKILLS</div>
                    <div className="flex flex-wrap gap-3">
                      {skills.slice(0, isMobilePreview ? 6 : 10).map((skill, i) => (
                        <span key={i} className="border-2 border-cyan-400/50 bg-neutral-900/50 text-cyan-300 font-mono px-4 py-2 text-sm uppercase">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      ) : styleType === 'saas-modern-landing' || styleType === 'saas-modern' ? (
        /* About SaaS Modern - Layout horizontal avec grande image */
        <section id="about" className={`${darkClass('bg-white', 'bg-neutral-900')} ${isMobilePreview ? 'py-4 px-3' : 'py-12 lg:py-20 px-4 xs:px-6 sm:px-8 lg:px-12'}`}>
          <div className="w-full max-w-7xl mx-auto">
            <div className={`grid ${isMobilePreview ? 'grid-cols-1 gap-8' : 'grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16'} items-center`}>
              <div className={`${isMobilePreview ? 'text-center order-2' : 'order-1'} ${isMobilePreview ? 'space-y-4' : 'space-y-6'}`}>
                <div className={`inline-block ${darkClass('bg-neutral-100', 'bg-neutral-800')} ${darkClass('text-neutral-600', 'text-neutral-400')} ${isMobilePreview ? 'px-4 py-2 text-xs rounded-full' : 'px-5 py-2.5 text-sm rounded-full'} font-medium`}>
                  {profile_data.role}
                </div>
                <h2 className={`font-bold ${darkClass('text-neutral-900', 'text-white')} ${isMobilePreview ? 'text-3xl' : 'text-4xl lg:text-5xl'}`} style={{ fontFamily: style_config.fontHead }}>
                  Bonjour, je suis {profile_data.name.split(' ')[0]}
                </h2>
                <p className={`${darkClass('text-neutral-600', 'text-neutral-400')} ${isMobilePreview ? 'text-base' : 'text-lg lg:text-xl'} max-w-2xl ${isMobilePreview ? 'mx-auto' : ''}`}>
                  {profile_data.bio}
                </p>
                {skills.length > 0 && (
                  <div className={`flex flex-wrap ${isMobilePreview ? 'gap-2 justify-center' : 'gap-3'} pt-4`}>
                    {skills.slice(0, isMobilePreview ? 6 : 8).map((skill, i) => (
                      <span key={i} className={`${darkClass('bg-neutral-100', 'bg-neutral-800')} ${darkClass('border border-neutral-200', 'border-neutral-700')} ${isMobilePreview ? 'px-4 py-2 text-sm rounded-xl' : 'px-5 py-2.5 text-base rounded-xl'} font-medium`}>
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className={`${isMobilePreview ? 'order-1' : 'order-2'} ${isMobilePreview ? 'w-48 h-48 mx-auto' : 'w-full'}`}>
                <img src={profile_data.avatar} alt={profile_data.name} className={`${isMobilePreview ? 'w-full h-full' : 'w-full aspect-square'} object-cover rounded-3xl shadow-2xl`} style={{ borderRadius: style_config.radius }} />
              </div>
            </div>
          </div>
        </section>
      ) : (
        /* About Section - Layout par défaut */
        <section id="about" className={`${darkClass('bg-white', 'bg-neutral-900')} overflow-hidden ${isMobilePreview ? 'py-4 px-3' : 'py-6 xs:py-8 sm:py-12 md:py-16 lg:py-20 px-4 xs:px-6 sm:px-8 lg:px-12'
          }`}>
          <div className="w-full">
            <div className={`flex flex-col items-center ${isMobilePreview ? 'gap-3' : '@lg:grid @lg:grid-cols-2 gap-6 xs:gap-8 sm:gap-10 @md:gap-12 @lg:gap-16'}`}>
              <div className={`relative mx-auto ${isMobilePreview ? 'w-20 h-20' : 'w-full max-w-[250px] xs:max-w-[280px] sm:max-w-xs md:max-w-sm lg:max-w-md lg:mx-0 lg:order-1'}`}>
                {!isMobilePreview && (
                  <div
                    className="absolute inset-0 bg-gradient-to-br from-brand-500/20 to-accent-500/20 blur-xl sm:blur-2xl"
                    style={{ borderRadius: `calc(${style_config.radius} * 1.2)` }}
                  ></div>
                )}
                <img
                  src={profile_data.avatar}
                  alt={profile_data.name || 'Avatar'}
                  className={`relative w-full h-full shadow-large object-cover ${isMobilePreview ? 'rounded-full' : ''}`}
                  style={{ borderRadius: isMobilePreview ? '50%' : style_config.radius }}
                  loading="lazy"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              </div>
              <div className={`w-full max-w-full ${isMobilePreview ? 'space-y-2 text-center' : 'space-y-2.5 xs:space-y-3 sm:space-y-4 md:space-y-6 lg:order-2 px-2 xs:px-0'}`}>
                <div className={`inline-block rounded-full font-semibold ${isMobilePreview ? 'px-2 py-0.5 text-[9px]' : 'px-2.5 xs:px-3 sm:px-4 py-1 xs:py-1.5 sm:py-2 text-[10px] xs:text-xs sm:text-sm'
                  }`} style={{ backgroundColor: `${colors.primary}15`, color: colors.primary }}>
                  {profile_data.role}
                </div>
                <h2 className={`font-bold ${darkClass('text-neutral-900', 'text-white')} leading-tight ${isMobilePreview ? 'text-sm' : 'text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl'
                  }`} style={{ fontFamily: style_config.fontHead, wordBreak: 'break-word', overflowWrap: 'break-word' }}>
                  Bonjour, je suis {profile_data.name.split(' ')[0]}
                </h2>
                <p className={`${darkClass('text-neutral-600', 'text-neutral-400')} leading-relaxed ${isMobilePreview ? 'text-[10px]' : 'text-xs xs:text-sm sm:text-base md:text-lg'
                  }`} style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>
                  {profile_data.bio}
                </p>
                {skills.length > 0 && (
                  <div className={`flex flex-wrap ${isMobilePreview ? 'gap-1 pt-1 justify-center' : 'gap-1.5 xs:gap-2 sm:gap-3 pt-1 xs:pt-2 sm:pt-4'}`}>
                    {skills.slice(0, isMobilePreview ? 3 : 6).map((skill, i) => (
                      <span
                        key={i}
                        className={`rounded-xl font-semibold border-2 ${isMobilePreview ? 'px-2 py-0.5 text-[9px]' : 'px-2 xs:px-2.5 sm:px-3 py-1 xs:py-1.5 text-[10px] xs:text-xs sm:text-sm transition-all hover:scale-105 cursor-default'
                          }`}
                        style={{
                          borderColor: `${colors.primary}30`,
                          color: colors.primary,
                          backgroundColor: `${colors.primary}10`
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Services Section - Layout conditionnel selon le style */}

      {/* Services Section - Layout conditionnel selon le style */}
      {styleType === 'playful-kinetic' ? (
        /* Services Playful Kinetic - Layout horizontal avec cartes Notion-like */
        <section id="services" className={`${darkClass('bg-neutral-50', 'bg-neutral-900')} ${isMobilePreview ? 'py-4 px-3' : 'py-12 lg:py-20 px-4 xs:px-6 sm:px-8 lg:px-12'}`}>
          <div className="w-full max-w-7xl mx-auto">
            <h2 className={`font-bold ${darkClass('text-neutral-900', 'text-white')} ${isMobilePreview ? 'text-xl mb-6' : 'text-3xl lg:text-4xl mb-12'} text-left`} style={{ fontFamily: style_config.fontHead }}>
              Services
            </h2>
            <div className={`space-y-4 ${isMobilePreview ? '' : 'lg:space-y-6'}`}>
              {services.map((service, i) => (
                <div
                  key={i}
                  className={`group ${darkClass('bg-white', 'bg-neutral-800')} ${darkClass('border border-neutral-200', 'border-neutral-700')} ${isMobilePreview ? 'p-4 rounded-2xl' : 'p-6 lg:p-8 rounded-3xl'} hover:shadow-lg transition-all`}
                  style={{ borderRadius: style_config.radius }}
                >
                  <div className="flex items-start gap-4 lg:gap-6">
                    <div className={`flex-shrink-0 ${darkClass('bg-neutral-100', 'bg-neutral-700')} ${isMobilePreview ? 'w-12 h-12 rounded-xl' : 'w-16 h-16 rounded-2xl'} flex items-center justify-center`} style={{ backgroundColor: `${colors.primary}15`, color: colors.primary }}>
                      <DynamicIcon iconName={service.icon} size={isMobilePreview ? 24 : 32} />
                    </div>
                    <div className="flex-1">
                      <h3 className={`font-bold ${darkClass('text-neutral-900', 'text-white')} ${isMobilePreview ? 'text-base mb-1' : 'text-xl lg:text-2xl mb-2'}`}>{service.title}</h3>
                      <p className={`${darkClass('text-neutral-600', 'text-neutral-400')} ${isMobilePreview ? 'text-sm' : 'text-base lg:text-lg'}`}>{service.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : styleType === 'cyber-dark' ? (
        /* Services Cyber Dark - Layout avec grille cyberpunk */
        <section id="services" className={`bg-black ${isMobilePreview ? 'py-4 px-3' : 'py-12 lg:py-20 px-4 xs:px-6 sm:px-8 lg:px-12'}`}>
          <div className="w-full max-w-7xl mx-auto">
            <div className="text-center mb-12 lg:mb-16">
              <div className="inline-block px-4 py-2 border-2 border-cyan-400 text-cyan-400 font-mono text-sm uppercase tracking-widest mb-4">
                SERVICES
              </div>
              <h2 className={`font-black text-cyan-400 font-mono text-4xl lg:text-6xl uppercase tracking-tight`} style={{ fontFamily: 'JetBrains Mono, monospace', textShadow: '0 0 20px rgba(0,255,255,0.5)' }}>
                What I Do
              </h2>
            </div>
            <div className={`grid ${isMobilePreview ? 'grid-cols-1 gap-4' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'} border-2 border-cyan-400/20 p-4 lg:p-6`}>
              {services.map((service, i) => (
                <div
                  key={i}
                  className={`bg-neutral-900/50 border-2 border-cyan-400/30 ${isMobilePreview ? 'p-4' : 'p-6'} hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(0,255,255,0.3)] transition-all`}
                >
                  <div className="text-cyan-400 mb-4">
                    <DynamicIcon iconName={service.icon} size={32} />
                  </div>
                  <h3 className={`font-bold text-cyan-400 font-mono text-lg lg:text-xl mb-2 uppercase tracking-wide`}>{service.title}</h3>
                  <p className={`text-cyan-300/80 font-mono text-sm lg:text-base`}>{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : styleType === 'kinetic-typography' || styleType === 'big-typography' ? (
        /* Services Typography - Layout vertical avec typographie massive */
        <section id="services" className={`${darkClass('bg-white', 'bg-neutral-900')} ${isMobilePreview ? 'py-4 px-3' : 'py-16 lg:py-24 px-4 xs:px-6 sm:px-8 lg:px-12'}`}>
          <div className="w-full max-w-6xl mx-auto">
            <h2 className={`font-black ${darkClass('text-neutral-900', 'text-white')} ${isMobilePreview ? 'text-4xl mb-12' : 'text-7xl lg:text-9xl mb-16 lg:mb-24'} text-center`} style={{ fontFamily: style_config.fontHead, letterSpacing: '-0.05em' }}>
              SERVICES
            </h2>
            <div className={`space-y-16 ${isMobilePreview ? 'lg:space-y-20' : 'lg:space-y-24'}`}>
              {services.map((service, i) => (
                <div key={i} className="text-center">
                  <div className={`inline-flex items-center justify-center ${darkClass('bg-neutral-100', 'bg-neutral-800')} ${isMobilePreview ? 'w-16 h-16 rounded-full mb-6' : 'w-24 h-24 lg:w-32 lg:h-32 rounded-full mb-8 lg:mb-12'}`} style={{ backgroundColor: `${colors.primary}15` }}>
                    <div style={{ color: colors.primary }}>
                      <DynamicIcon iconName={service.icon} size={isMobilePreview ? 32 : 48} />
                    </div>
                  </div>
                  <h3 className={`font-black ${darkClass('text-neutral-900', 'text-white')} ${isMobilePreview ? 'text-3xl mb-4' : 'text-5xl lg:text-7xl mb-6'} uppercase tracking-tight`} style={{ fontFamily: style_config.fontHead }}>
                    {service.title}
                  </h3>
                  <p className={`${darkClass('text-neutral-600', 'text-neutral-400')} ${isMobilePreview ? 'text-lg' : 'text-2xl lg:text-3xl'} max-w-3xl mx-auto font-light`}>
                    {service.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : (
        /* Services Section Moderne - Layout par défaut */
        <section id="services" className={`bg-gradient-to-b ${darkClass('from-neutral-50 to-white', 'from-neutral-800 to-neutral-900')} ${isMobilePreview ? 'py-4 px-3' : 'py-6 xs:py-8 sm:py-12 md:py-16 lg:py-20 px-4 xs:px-6 sm:px-8 lg:px-12'
          }`}>
          <div className="w-full">
            <div className={`text-center ${isMobilePreview ? 'mb-4' : 'mb-6 xs:mb-8 sm:mb-10 md:mb-12 lg:mb-16'}`}>
              <h2 className={`font-bold ${darkClass('text-neutral-900', 'text-white')} ${isMobilePreview ? 'text-base mb-1' : 'text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-2 sm:mb-3 md:mb-4 px-2'
                }`} style={{ fontFamily: style_config.fontHead }}>
                Mes Services
              </h2>
              <p className={`${darkClass('text-neutral-600', 'text-neutral-400')} max-w-2xl mx-auto ${isMobilePreview ? 'text-[10px] px-2' : 'text-xs xs:text-sm sm:text-base md:text-lg px-3 xs:px-4'
                }`}>
                Des solutions sur-mesure pour répondre à vos besoins
              </p>
            </div>
            <div className={styleType === 'bento-grids'
              ? /* Grille Bento asymétrique - Structure vraiment différente */
              `grid ${isMobilePreview ? 'grid-cols-1 gap-4' : 'grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6'} auto-rows-fr`
              : styleType === 'saas-modern-landing' || styleType === 'saas-modern'
                ? /* Grille asymétrique SaaS - Structure vraiment différente */
                `grid ${isMobilePreview ? 'grid-cols-1 gap-4' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8'}`
                : /* Grille régulière classique */
                `grid grid-cols-1 ${isMobilePreview ? 'gap-2' : 'sm:grid-cols-2 @lg:grid-cols-3 gap-3 xs:gap-4 sm:gap-5 @md:gap-6'}`
            }>
              {services.map((service, i) => (
                <div
                  key={i}
                  className={`group relative ${styleClasses.card || darkClass('bg-white', 'bg-neutral-800')} ${styleClasses.shadow || 'shadow-medium'} ${styleClasses.border || darkClass('border border-neutral-200', 'border-neutral-700')} transition-all duration-500 overflow-hidden ${styleType === 'bento-grids'
                    ? /* Cartes Bento - Tailles différentes selon position */
                    `${isMobilePreview ? 'p-4' : 'p-6 lg:p-8'} ${i === 0 ? 'md:col-span-2 md:row-span-2' :
                      i === 1 ? 'md:col-span-1 md:row-span-1' :
                        i === 2 ? 'md:col-span-1 md:row-span-1' :
                          i === 3 ? 'md:col-span-1 md:row-span-2' :
                            i === 4 ? 'md:col-span-2 md:row-span-1' :
                              'md:col-span-1 md:row-span-1'
                    } hover:shadow-xl hover:scale-[1.02]`
                    : styleType === 'saas-modern-landing' || styleType === 'saas-modern'
                      ? /* Cartes SaaS - Plus grandes, plus espacées */
                      `${isMobilePreview ? 'p-4' : 'p-6 lg:p-8'} ${i === 0 ? 'lg:col-span-2 lg:row-span-2' : ''} hover:shadow-xl hover:-translate-y-2`
                      : /* Cartes classiques */
                      `${isMobilePreview ? 'p-3' : 'p-4 xs:p-5 sm:p-6 md:p-7 hover:shadow-large hover:-translate-y-1 sm:hover:-translate-y-2'}`
                    }`}
                  style={{ borderRadius: style_config.radius }}
                >
                  <div className="relative z-10">
                    <div
                      className={`group/icon relative flex items-center justify-center flex-shrink-0 ${isMobilePreview ? 'w-8 h-8 mb-2' : 'w-10 h-10 xs:w-12 xs:h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mb-3 xs:mb-4 sm:mb-5'
                        }`}
                      style={{ borderRadius: `calc(${style_config.radius} * 0.7)`, backgroundColor: `${colors.primary}15`, color: colors.primary }}
                      title={service.title}
                    >
                      <DynamicIcon iconName={service.icon} size={isMobilePreview ? 14 : 20} className={isMobilePreview ? '' : 'xs:w-6 xs:h-6 sm:w-7 sm:h-7 md:w-8 md:h-8'} title={service.title} />
                      {/* Tooltip pour l'icône */}
                      <span className={`absolute ${isMobilePreview ? 'top-full left-1/2 -translate-x-1/2 mt-1' : 'bottom-full left-1/2 -translate-x-1/2 mb-2'} bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-[10px] xs:text-xs px-2 py-1 rounded-lg opacity-0 group-hover/icon:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-50 shadow-xl border border-neutral-700 dark:border-neutral-300`}>
                        {service.title}
                      </span>
                    </div>
                    <h3 className={`font-bold ${darkClass('text-neutral-900', 'text-white')} ${isMobilePreview ? 'text-xs mb-1' : 'text-base xs:text-lg sm:text-xl md:text-2xl mb-1.5 xs:mb-2 sm:mb-3'
                      }`} style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>{service.title}</h3>
                    <p className={`${darkClass('text-neutral-600', 'text-neutral-400')} leading-relaxed ${isMobilePreview ? 'text-[10px]' : 'text-[11px] xs:text-xs sm:text-sm md:text-base'
                      }`} style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>{service.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Projects Section - Layout conditionnel selon le style */}
      {styleType === 'playful-kinetic' ? (
        <section id="projects" className={`${darkClass('bg-white', 'bg-neutral-900')} ${isMobilePreview ? 'py-4 px-3' : 'py-12 lg:py-20 px-4 xs:px-6 sm:px-8 lg:px-12'}`}>
          {/* Projects Playful Kinetic - Layout horizontal avec cartes empilées */}
          <div className="w-full max-w-7xl mx-auto">
            <h2 className={`font-bold ${darkClass('text-neutral-900', 'text-white')} ${isMobilePreview ? 'text-2xl mb-8' : 'text-4xl lg:text-5xl mb-12'} text-left`} style={{ fontFamily: style_config.fontHead }}>
              Portfolio
            </h2>
            <div className={`space-y-6 ${isMobilePreview ? '' : 'lg:space-y-8'}`}>
              {projects.map((project, i) => (
                <div key={i} className={`group ${darkClass('bg-neutral-50', 'bg-neutral-800')} ${darkClass('border border-neutral-200', 'border-neutral-700')} ${isMobilePreview ? 'p-4 rounded-2xl' : 'p-6 lg:p-8 rounded-3xl'} hover:shadow-xl transition-all`} style={{ borderRadius: style_config.radius }}>
                  <div className={`grid ${isMobilePreview ? 'grid-cols-1 gap-4' : 'grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8'} items-center`}>
                    <div className={`relative overflow-hidden ${isMobilePreview ? 'aspect-video' : 'aspect-[4/3] lg:aspect-square'} rounded-2xl`} style={{ borderRadius: style_config.radius }}>
                      <img src={project.img} alt={project.title} className="w-full h-full object-cover" loading="lazy" />
                    </div>
                    <div className={`${isMobilePreview ? '' : 'lg:col-span-2'} ${isMobilePreview ? 'space-y-2' : 'space-y-4'}`}>
                      <div className={`inline-block ${darkClass('bg-white', 'bg-neutral-700')} ${darkClass('text-neutral-600', 'text-neutral-400')} ${isMobilePreview ? 'px-3 py-1 text-xs rounded-full' : 'px-4 py-2 text-sm rounded-full'} font-medium`}>
                        {project.category}
                      </div>
                      <h3 className={`font-bold ${darkClass('text-neutral-900', 'text-white')} ${isMobilePreview ? 'text-xl' : 'text-2xl lg:text-3xl'}`}>{project.title}</h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : styleType === 'bento-grids' ? (
        /* Projects Bento Grids - Grille asymétrique type Bento */
        <section id="projects" className={`${darkClass('bg-white', 'bg-neutral-900')} ${isMobilePreview ? 'py-4 px-3' : 'py-12 lg:py-20 px-4 xs:px-6 sm:px-8 lg:px-12'}`}>
          <div className="w-full max-w-7xl mx-auto">
            <h2 className={`font-bold ${darkClass('text-neutral-900', 'text-white')} ${isMobilePreview ? 'text-2xl mb-8' : 'text-4xl lg:text-5xl mb-12'} text-center`} style={{ fontFamily: style_config.fontHead }}>
              Portfolio
            </h2>
            <div className={`grid ${isMobilePreview ? 'grid-cols-1 gap-4' : 'grid-cols-1 md:grid-cols-4 gap-4 lg:gap-6'} auto-rows-fr`}>
              {projects.map((project, i) => (
                <div
                  key={i}
                  className={`group relative overflow-hidden ${darkClass('bg-neutral-100', 'bg-neutral-800')} ${darkClass('border border-neutral-200', 'border-neutral-700')} ${isMobilePreview ? 'p-4 rounded-2xl' : 'p-6 rounded-3xl'} hover:shadow-2xl transition-all cursor-pointer ${i === 0 ? 'md:col-span-2 md:row-span-2' :
                    i === 1 ? 'md:col-span-2 md:row-span-1' :
                      i === 2 ? 'md:col-span-1 md:row-span-1' :
                        i === 3 ? 'md:col-span-1 md:row-span-1' :
                          i === 4 ? 'md:col-span-2 md:row-span-1' :
                            'md:col-span-1 md:row-span-1'
                    }`}
                  style={{ borderRadius: style_config.radius }}
                >
                  <div className={`relative ${i === 0 ? 'aspect-square' : 'aspect-[4/3]'} mb-4 rounded-xl overflow-hidden`}>
                    <img src={project.img} alt={project.title} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <h3 className={`font-bold ${darkClass('text-neutral-900', 'text-white')} ${isMobilePreview ? 'text-lg mb-1' : i === 0 ? 'text-2xl mb-2' : 'text-xl mb-1'}`}>{project.title}</h3>
                  <p className={`${darkClass('text-neutral-600', 'text-neutral-400')} ${isMobilePreview ? 'text-sm' : 'text-base'}`}>{project.category}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : styleType === 'kinetic-typography' || styleType === 'big-typography' ? (
        /* Projects Typography - Layout vertical avec typographie massive */
        <section id="projects" className={`${darkClass('bg-white', 'bg-neutral-900')} ${isMobilePreview ? 'py-4 px-3' : 'py-16 lg:py-24 px-4 xs:px-6 sm:px-8 lg:px-12'}`}>
          <div className="w-full max-w-6xl mx-auto">
            <h2 className={`font-black ${darkClass('text-neutral-900', 'text-white')} ${isMobilePreview ? 'text-5xl mb-16' : 'text-8xl lg:text-9xl mb-20 lg:mb-24'} text-center uppercase tracking-tight`} style={{ fontFamily: style_config.fontHead, letterSpacing: '-0.05em' }}>
              PROJECTS
            </h2>
            <div className={`space-y-24 ${isMobilePreview ? '' : 'lg:space-y-32'}`}>
              {projects.map((project, i) => (
                <div key={i} className="text-center">
                  <div className={`relative ${isMobilePreview ? 'h-64 mb-8' : 'h-96 lg:h-[500px] mb-12 lg:mb-16'} rounded-3xl overflow-hidden ${darkClass('bg-neutral-100', 'bg-neutral-800')}`}>
                    <img src={project.img} alt={project.title} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div className={`inline-block ${darkClass('bg-neutral-100', 'bg-neutral-800')} ${darkClass('text-neutral-600', 'text-neutral-400')} ${isMobilePreview ? 'px-4 py-2 text-sm rounded-full mb-4' : 'px-6 py-3 text-base rounded-full mb-6'} font-medium uppercase tracking-wide`}>
                    {project.category}
                  </div>
                  <h3 className={`font-black ${darkClass('text-neutral-900', 'text-white')} ${isMobilePreview ? 'text-4xl mb-4' : 'text-6xl lg:text-8xl mb-6'} uppercase tracking-tight`} style={{ fontFamily: style_config.fontHead }}>
                    {project.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : styleType === 'cyber-dark' ? (
        /* Projects Cyber Dark - Grille cyberpunk avec effets néon */
        <section id="projects" className={`bg-black ${isMobilePreview ? 'py-4 px-3' : 'py-12 lg:py-20 px-4 xs:px-6 sm:px-8 lg:px-12'}`}>
          <div className="w-full max-w-7xl mx-auto">
            <div className="text-center mb-12 lg:mb-16">
              <div className="inline-block px-4 py-2 border-2 border-cyan-400 text-cyan-400 font-mono text-sm uppercase tracking-widest mb-4">
                PORTFOLIO
              </div>
              <h2 className={`font-black text-cyan-400 font-mono text-4xl lg:text-6xl uppercase tracking-tight`} style={{ fontFamily: 'JetBrains Mono, monospace', textShadow: '0 0 20px rgba(0,255,255,0.5)' }}>
                PROJECTS
              </h2>
            </div>
            <div className={`grid ${isMobilePreview ? 'grid-cols-1 gap-6' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8'} border-2 border-cyan-400/20 p-4 lg:p-6`}>
              {projects.map((project, i) => (
                <div
                  key={i}
                  className={`group relative overflow-hidden bg-neutral-900/50 border-2 border-cyan-400/30 ${isMobilePreview ? 'p-4' : 'p-6'} hover:border-cyan-400 hover:shadow-[0_0_40px_rgba(0,255,255,0.4)] transition-all cursor-pointer`}
                >
                  <div className={`relative ${isMobilePreview ? 'aspect-video mb-4' : 'aspect-[4/3] mb-4'} overflow-hidden`}>
                    <img src={project.img} alt={project.title} className="w-full h-full object-cover" loading="lazy" />
                    <div className="absolute inset-0 bg-cyan-400/0 group-hover:bg-cyan-400/10 transition-all"></div>
                  </div>
                  <div className="text-cyan-400 font-mono text-xs uppercase tracking-widest mb-2">{project.category}</div>
                  <h3 className={`font-bold text-cyan-300 font-mono text-lg lg:text-xl`}>{project.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : styleType === 'saas-modern-landing' || styleType === 'saas-modern' ? (
        /* Projects SaaS Modern - Layout horizontal avec grandes cartes */
        <section id="projects" className={`${darkClass('bg-white', 'bg-neutral-900')} ${isMobilePreview ? 'py-4 px-3' : 'py-12 lg:py-20 px-4 xs:px-6 sm:px-8 lg:px-12'}`}>
          <div className="w-full max-w-7xl mx-auto">
            <div className={`flex ${isMobilePreview ? 'flex-col gap-4 mb-8' : 'flex-row justify-between items-end mb-12 lg:mb-16'}`}>
              <div>
                <h2 className={`font-bold ${darkClass('text-neutral-900', 'text-white')} ${isMobilePreview ? 'text-3xl' : 'text-4xl lg:text-5xl'}`} style={{ fontFamily: style_config.fontHead }}>
                  Portfolio
                </h2>
                <p className={`${darkClass('text-neutral-600', 'text-neutral-400')} ${isMobilePreview ? 'text-base mt-2' : 'text-lg lg:text-xl mt-3'}`}>Découvrez mes réalisations</p>
              </div>
              {!isMobilePreview && (
                <a href="#projects" className={`px-6 py-3 rounded-xl font-semibold text-white`} style={{ backgroundColor: colors.primary, borderRadius: style_config.radius }}>
                  Voir tout →
                </a>
              )}
            </div>
            <div className={`space-y-8 ${isMobilePreview ? '' : 'lg:space-y-12'}`}>
              {projects.map((project, i) => (
                <div
                  key={i}
                  className={`grid ${isMobilePreview ? 'grid-cols-1 gap-6' : 'grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12'} items-center ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
                >
                  <div className={`relative ${isMobilePreview ? 'aspect-video' : 'aspect-[4/3] lg:h-full'} rounded-2xl overflow-hidden ${darkClass('bg-neutral-100', 'bg-neutral-800')} shadow-2xl`}>
                    <img src={project.img} alt={project.title} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div className={`${isMobilePreview ? 'space-y-4' : 'space-y-6'}`}>
                    <div className={`inline-block ${darkClass('bg-neutral-100', 'bg-neutral-800')} ${darkClass('text-neutral-600', 'text-neutral-400')} ${isMobilePreview ? 'px-4 py-2 text-sm rounded-full' : 'px-5 py-2.5 text-base rounded-full'} font-medium`}>
                      {project.category}
                    </div>
                    <h3 className={`font-bold ${darkClass('text-neutral-900', 'text-white')} ${isMobilePreview ? 'text-2xl' : 'text-3xl lg:text-4xl'}`} style={{ fontFamily: style_config.fontHead }}>
                      {project.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : (
        /* Projects Section Élégante - Layout par défaut */
        <section id="projects" className={`${darkClass('bg-white', 'bg-neutral-900')} ${isMobilePreview ? 'py-4 px-3' : 'py-6 xs:py-8 sm:py-12 md:py-16 lg:py-20 px-4 xs:px-6 sm:px-8 lg:px-12'
          }`}>
          <div className="w-full">
            <div className={`flex flex-col justify-between items-start ${isMobilePreview ? 'mb-3 gap-2' : '@md:flex-row @md:items-end mb-6 xs:mb-8 sm:mb-10 @md:mb-12 gap-3 xs:gap-4'}`}>
              <div className={isMobilePreview ? '' : 'px-2 xs:px-0'}>
                <h2 className={`font-bold ${darkClass('text-neutral-900', 'text-white')} ${isMobilePreview ? 'text-base mb-1' : 'text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-1.5 xs:mb-2 sm:mb-3'
                  }`} style={{ fontFamily: style_config.fontHead }}>
                  Portfolio
                </h2>
                <p className={`${darkClass('text-neutral-600', 'text-neutral-400')} ${isMobilePreview ? 'text-[10px]' : 'text-xs xs:text-sm sm:text-base md:text-lg'}`}>Découvrez mes dernières réalisations</p>
              </div>
              {!isMobilePreview && (
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-3 xs:px-4 sm:px-5 py-1.5 xs:py-2 sm:py-2.5 rounded-lg xs:rounded-xl text-xs xs:text-sm sm:text-base font-semibold hover:gap-4 transition-all flex-shrink-0"
                  style={{ color: colors.primary }}
                >
                  Voir tout
                  <ArrowRight size={16} className="xs:w-5 xs:h-5" />
                </a>
              )}
            </div>
            <div className={`grid grid-cols-1 ${isMobilePreview ? 'gap-2' : 'sm:grid-cols-2 @lg:grid-cols-3 gap-3 xs:gap-4 sm:gap-5 @md:gap-6'}`}>
              {projects.map((project, i) => (
                <div key={i} className="group cursor-pointer">
                  <div
                    className={`relative overflow-hidden aspect-[4/3] bg-gradient-to-br ${darkClass('from-neutral-100 to-neutral-200', 'from-neutral-800 to-neutral-700')} shadow-xl ${isMobilePreview ? 'mb-2' : 'mb-3 xs:mb-4 sm:mb-5'
                      }`}
                    style={{ borderRadius: style_config.radius }}
                  >
                    <img
                      src={project.img}
                      alt={project.title || `Projet ${i + 1}`}
                      className="object-cover w-full h-full"
                      loading="lazy"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex flex-col justify-end ${isMobilePreview ? 'opacity-100 p-2' : 'opacity-0 group-hover:opacity-100 transition duration-500 p-3 xs:p-4 sm:p-5 md:p-6'
                      }`}>
                      <h3 className={`font-bold text-white ${isMobilePreview ? 'text-xs mb-0.5' : 'text-base xs:text-lg sm:text-xl md:text-2xl mb-1 xs:mb-1.5 sm:mb-2'
                        }`} style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>
                        {project.title}
                      </h3>
                      <p className={`text-white/80 uppercase tracking-wide font-semibold ${isMobilePreview ? 'text-[9px]' : 'text-[10px] xs:text-xs sm:text-sm'
                        }`} style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>
                        {project.category}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* About Section */}

      {/* Experience Section - Layout conditionnel selon le style */}
      {experience.length > 0 && (
        <>
          {styleType === 'playful-kinetic' ? (
            /* Experience Playful Kinetic - Layout horizontal avec cartes */
            <section id="experience" className={`${darkClass('bg-white', 'bg-neutral-900')} ${isMobilePreview ? 'py-4 px-3' : 'py-12 lg:py-20 px-4 xs:px-6 sm:px-8 lg:px-12'}`}>
              <div className="w-full max-w-7xl mx-auto">
                <h2 className={`font-bold ${darkClass('text-neutral-900', 'text-white')} ${isMobilePreview ? 'text-2xl mb-8' : 'text-4xl lg:text-5xl mb-12'} text-left`} style={{ fontFamily: style_config.fontHead }}>
                  Expérience
                </h2>
                <div className={`space-y-4 ${isMobilePreview ? '' : 'lg:space-y-6'}`}>
                  {experience.map((exp, i) => (
                    <div
                      key={i}
                      className={`${darkClass('bg-neutral-50', 'bg-neutral-800')} ${darkClass('border border-neutral-200', 'border-neutral-700')} ${isMobilePreview ? 'p-4 rounded-2xl' : 'p-6 lg:p-8 rounded-3xl'} hover:shadow-lg transition-all`}
                      style={{ borderRadius: style_config.radius }}
                    >
                      <div className={`flex ${isMobilePreview ? 'flex-col gap-3' : 'flex-row justify-between items-start gap-6'}`}>
                        <div className="flex-1">
                          <h3 className={`font-bold ${darkClass('text-neutral-900', 'text-white')} ${isMobilePreview ? 'text-lg mb-1' : 'text-2xl mb-2'}`}>{exp.role}</h3>
                          <p className={`font-semibold ${darkClass('text-neutral-600', 'text-neutral-400')} ${isMobilePreview ? 'text-base mb-2' : 'text-lg mb-3'}`}>{exp.company}</p>
                          <p className={`${darkClass('text-neutral-600', 'text-neutral-400')} ${isMobilePreview ? 'text-sm' : 'text-base'}`}>{exp.desc}</p>
                        </div>
                        <div className={`${darkClass('bg-white', 'bg-neutral-700')} ${darkClass('text-neutral-700', 'text-neutral-300')} ${isMobilePreview ? 'px-4 py-2 text-sm rounded-xl' : 'px-6 py-3 text-base rounded-2xl'} font-medium whitespace-nowrap`}>
                          {exp.date}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          ) : styleType === 'cyber-dark' ? (
            /* Experience Cyber Dark - Layout avec grille cyberpunk */
            <section id="experience" className={`bg-black ${isMobilePreview ? 'py-4 px-3' : 'py-12 lg:py-20 px-4 xs:px-6 sm:px-8 lg:px-12'}`}>
              <div className="w-full max-w-7xl mx-auto">
                <div className="text-center mb-12 lg:mb-16">
                  <div className="inline-block px-4 py-2 border-2 border-cyan-400 text-cyan-400 font-mono text-sm uppercase tracking-widest mb-4">
                    EXPERIENCE
                  </div>
                  <h2 className={`font-black text-cyan-400 font-mono text-4xl lg:text-6xl uppercase tracking-tight`} style={{ fontFamily: 'JetBrains Mono, monospace', textShadow: '0 0 20px rgba(0,255,255,0.5)' }}>
                    TIMELINE
                  </h2>
                </div>
                <div className={`grid ${isMobilePreview ? 'grid-cols-1 gap-6' : 'grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8'} border-2 border-cyan-400/20 p-4 lg:p-6`}>
                  {experience.map((exp, i) => (
                    <div
                      key={i}
                      className={`bg-neutral-900/50 border-2 border-cyan-400/30 ${isMobilePreview ? 'p-4' : 'p-6'} hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(0,255,255,0.3)] transition-all`}
                    >
                      <div className="text-cyan-400 font-mono text-xs uppercase tracking-widest mb-3">{exp.date}</div>
                      <h3 className={`font-bold text-cyan-300 font-mono text-xl lg:text-2xl mb-2 uppercase`}>{exp.role}</h3>
                      <p className={`text-cyan-400 font-mono text-base mb-3`}>{exp.company}</p>
                      <p className={`text-cyan-300/80 font-mono text-sm`}>{exp.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          ) : styleType === 'kinetic-typography' || styleType === 'big-typography' ? (
            /* Experience Typography - Layout vertical avec typographie massive */
            <section id="experience" className={`${darkClass('bg-white', 'bg-neutral-900')} ${isMobilePreview ? 'py-4 px-3' : 'py-16 lg:py-24 px-4 xs:px-6 sm:px-8 lg:px-12'}`}>
              <div className="w-full max-w-6xl mx-auto">
                <h2 className={`font-black ${darkClass('text-neutral-900', 'text-white')} ${isMobilePreview ? 'text-5xl mb-16' : 'text-8xl lg:text-9xl mb-20 lg:mb-24'} text-center uppercase tracking-tight`} style={{ fontFamily: style_config.fontHead, letterSpacing: '-0.05em' }}>
                  EXPERIENCE
                </h2>
                <div className={`space-y-20 ${isMobilePreview ? '' : 'lg:space-y-28'}`}>
                  {experience.map((exp, i) => (
                    <div key={i} className="text-center">
                      <div className={`inline-block ${darkClass('bg-neutral-100', 'bg-neutral-800')} ${darkClass('text-neutral-600', 'text-neutral-400')} ${isMobilePreview ? 'px-6 py-3 text-base rounded-full mb-6' : 'px-10 py-4 text-lg rounded-full mb-8 lg:mb-12'} font-medium uppercase tracking-wider`}>
                        {exp.date}
                      </div>
                      <h3 className={`font-black ${darkClass('text-neutral-900', 'text-white')} ${isMobilePreview ? 'text-4xl mb-4' : 'text-6xl lg:text-8xl mb-6'} uppercase tracking-tight`} style={{ fontFamily: style_config.fontHead }}>
                        {exp.role}
                      </h3>
                      <p className={`font-semibold ${darkClass('text-neutral-600', 'text-neutral-400')} ${isMobilePreview ? 'text-2xl mb-4' : 'text-3xl lg:text-4xl mb-6'}`}>
                        {exp.company}
                      </p>
                      <p className={`${darkClass('text-neutral-600', 'text-neutral-400')} ${isMobilePreview ? 'text-lg' : 'text-2xl lg:text-3xl'} max-w-4xl mx-auto font-light`}>
                        {exp.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          ) : styleType === 'saas-modern-landing' || styleType === 'saas-modern' ? (
            /* Experience SaaS Modern - Layout avec grandes cartes horizontales */
            <section id="experience" className={`${darkClass('bg-neutral-50', 'bg-neutral-900')} ${isMobilePreview ? 'py-4 px-3' : 'py-12 lg:py-20 px-4 xs:px-6 sm:px-8 lg:px-12'}`}>
              <div className="w-full max-w-7xl mx-auto">
                <h2 className={`font-bold ${darkClass('text-neutral-900', 'text-white')} ${isMobilePreview ? 'text-3xl mb-8' : 'text-4xl lg:text-5xl mb-12'}`} style={{ fontFamily: style_config.fontHead }}>
                  Expérience
                </h2>
                <div className={`space-y-6 ${isMobilePreview ? '' : 'lg:space-y-8'}`}>
                  {experience.map((exp, i) => (
                    <div
                      key={i}
                      className={`${darkClass('bg-white', 'bg-neutral-800')} ${darkClass('border border-neutral-200', 'border-neutral-700')} ${isMobilePreview ? 'p-6 rounded-2xl' : 'p-8 lg:p-10 rounded-3xl'} hover:shadow-xl transition-all`}
                      style={{ borderRadius: style_config.radius }}
                    >
                      <div className={`flex ${isMobilePreview ? 'flex-col gap-4' : 'flex-row justify-between items-start gap-8'}`}>
                        <div className="flex-1">
                          <div className={`inline-block ${darkClass('bg-neutral-100', 'bg-neutral-700')} ${darkClass('text-neutral-600', 'text-neutral-400')} ${isMobilePreview ? 'px-4 py-2 text-sm rounded-full mb-4' : 'px-5 py-2.5 text-base rounded-full mb-6'} font-medium`}>
                            {exp.date}
                          </div>
                          <h3 className={`font-bold ${darkClass('text-neutral-900', 'text-white')} ${isMobilePreview ? 'text-2xl mb-2' : 'text-3xl lg:text-4xl mb-3'}`}>{exp.role}</h3>
                          <p className={`font-semibold ${darkClass('text-neutral-600', 'text-neutral-400')} ${isMobilePreview ? 'text-lg mb-3' : 'text-xl lg:text-2xl mb-4'}`}>{exp.company}</p>
                          <p className={`${darkClass('text-neutral-600', 'text-neutral-400')} ${isMobilePreview ? 'text-base' : 'text-lg lg:text-xl'}`}>{exp.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          ) : (
            /* Experience Timeline Moderne - Layout par défaut */
            <section id="experience" className={`bg-gradient-to-b ${darkClass('from-neutral-50 to-white', 'from-neutral-800 to-neutral-900')} ${isMobilePreview ? 'py-4 px-3' : 'py-6 xs:py-8 sm:py-12 md:py-16 lg:py-20 px-4 xs:px-6 sm:px-8 lg:px-12'
              }`}>
              <div className="w-full lg:max-w-5xl lg:mx-auto">
                <h2 className={`font-bold ${darkClass('text-neutral-900', 'text-white')} text-center ${isMobilePreview ? 'text-base mb-4' : 'text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-6 xs:mb-8 sm:mb-10 md:mb-12 px-2'
                  }`} style={{ fontFamily: style_config.fontHead }}>
                  Mon Parcours
                </h2>
                <div className={isMobilePreview ? 'space-y-2' : 'space-y-4 xs:space-y-5 sm:space-y-6'}>
                  {experience.map((exp, i) => (
                    <div
                      key={i}
                      className={`relative border-l-2 ${isMobilePreview ? 'pl-3' : 'pl-5 xs:pl-6 sm:pl-10'}`}
                      style={{ borderColor: `${colors.primary}30` }}
                    >
                      <div
                        className={`absolute rounded-full border-2 ${darkClass('border-white', 'border-neutral-900')} ${isMobilePreview ? '-left-1 w-2 h-2' : '-left-1.5 xs:-left-2 sm:-left-2.5 w-3 h-3 xs:w-4 xs:h-4 sm:w-5 sm:h-5'
                          }`}
                        style={{ backgroundColor: colors.primary }}
                      ></div>
                      <div
                        className={`${darkClass('bg-white', 'bg-neutral-800')} shadow-medium border ${darkClass('border-neutral-200', 'border-neutral-700')} ${isMobilePreview ? 'p-2' : 'p-3 xs:p-4 sm:p-5 md:p-6 hover:shadow-large transition-all duration-300'
                          }`}
                        style={{ borderRadius: style_config.radius }}
                      >
                        <div className={`flex flex-col ${isMobilePreview ? 'gap-1 mb-1' : 'sm:flex-row sm:items-center sm:justify-between gap-1.5 xs:gap-2 mb-1.5 xs:mb-2 sm:mb-3'}`}>
                          <h3 className={`font-bold ${darkClass('text-neutral-900', 'text-white')} ${isMobilePreview ? 'text-[10px]' : 'text-sm xs:text-base sm:text-lg md:text-xl'}`} style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>{exp.role}</h3>
                          <span
                            className={`inline-block rounded-xl font-semibold self-start flex-shrink-0 ${isMobilePreview ? 'px-1.5 py-0.5 text-[9px]' : 'px-2 xs:px-2.5 sm:px-3 py-0.5 xs:py-1 text-[10px] xs:text-xs sm:text-sm sm:self-auto'
                              }`}
                            style={{ color: colors.primary, backgroundColor: `${colors.primary}15` }}
                          >
                            {exp.date}
                          </span>
                        </div>
                        <p className={`font-semibold ${darkClass('text-neutral-700', 'text-neutral-300')} ${isMobilePreview ? 'text-[10px] mb-0.5' : 'text-xs xs:text-sm sm:text-base md:text-lg mb-1 xs:mb-1.5 sm:mb-2'
                          }`} style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>{exp.company}</p>
                        <p className={`${darkClass('text-neutral-600', 'text-neutral-400')} ${isMobilePreview ? 'text-[10px]' : 'text-[11px] xs:text-xs sm:text-sm md:text-base'}`} style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>{exp.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      )}

      {/* Testimonials Section Élégante */}
      {testimonials.length > 0 && (
        <section className={`bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white relative overflow-hidden ${isMobilePreview ? 'py-4 px-3' : 'py-6 xs:py-8 sm:py-12 md:py-16 lg:py-20 px-4 xs:px-6 sm:px-8 lg:px-12'
          }`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(120,119,198,0.1)_0%,transparent_50%)]"></div>
          <div className="w-full relative z-10">
            <h2 className={`font-bold text-center ${isMobilePreview
              ? 'text-base mb-4'
              : 'text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-6 xs:mb-8 sm:mb-10 md:mb-12 px-2'
              }`} style={{ fontFamily: style_config.fontHead }}>
              Témoignages
            </h2>
            <div className={`grid grid-cols-1 ${isMobilePreview ? 'gap-2' : '@md:grid-cols-2 gap-3 xs:gap-4 sm:gap-5 @md:gap-6'}`}>
              {testimonials.map((testimonial, i) => (
                <div
                  key={i}
                  className={`bg-white/5 backdrop-blur-xl border border-white/10 relative group hover:bg-white/10 transition-all duration-300 ${isMobilePreview ? 'p-3' : 'p-4 xs:p-5 sm:p-6 md:p-8'
                    }`}
                  style={{ borderRadius: style_config.radius }}
                >
                  <Quote size={isMobilePreview ? 16 : 32} className={`text-white/10 absolute flex-shrink-0 ${isMobilePreview ? 'top-2 right-2 w-4 h-4' : 'top-3 xs:top-4 sm:top-5 md:top-6 right-3 xs:right-4 sm:right-5 md:right-6 w-6 h-6 xs:w-8 xs:h-8 sm:w-10 sm:h-10 md:w-12 md:h-12'
                    }`} />
                  <p className={`text-neutral-200 italic relative z-10 leading-relaxed ${isMobilePreview ? 'text-[10px] mb-2 pr-5' : 'text-xs xs:text-sm sm:text-base md:text-lg mb-4 xs:mb-5 sm:mb-6 md:mb-7 pr-8 xs:pr-10 sm:pr-12'
                    }`} style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>"{testimonial.text}"</p>
                  <div className={`flex items-center ${isMobilePreview ? 'gap-2' : 'gap-2.5 xs:gap-3 sm:gap-4'}`}>
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name || `Avatar ${i + 1}`}
                      className={`rounded-full border-2 border-white/20 flex-shrink-0 ${isMobilePreview ? 'w-6 h-6' : 'w-10 h-10 xs:w-12 xs:h-12 sm:w-14 sm:h-14 md:w-16 md:h-16'
                        }`}
                      loading="lazy"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                    <div className="min-w-0 flex-1">
                      <h4 className={`font-bold text-white truncate ${isMobilePreview ? 'text-[10px]' : 'text-xs xs:text-sm sm:text-base md:text-lg'}`}>{testimonial.name}</h4>
                      <p className={`text-neutral-400 truncate ${isMobilePreview ? 'text-[9px]' : 'text-[10px] xs:text-xs sm:text-sm md:text-base'}`}>{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Blog Section */}
      {blog_posts.length > 0 && (
        <section className={`${darkClass('bg-white', 'bg-neutral-900')} ${isMobilePreview ? 'py-4 px-3' : 'py-6 xs:py-8 sm:py-12 md:py-16 lg:py-20 px-4 xs:px-6 sm:px-8 lg:px-12'
          }`}>
          <div className="w-full">
            <h2 className={`font-bold ${darkClass('text-neutral-900', 'text-white')} text-center ${isMobilePreview ? 'text-base mb-4' : 'text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-6 xs:mb-8 sm:mb-10 md:mb-12 px-2'
              }`} style={{ fontFamily: style_config.fontHead }}>
              Articles Récents
            </h2>
            <div className={`grid grid-cols-1 ${isMobilePreview ? 'gap-2' : '@md:grid-cols-2 gap-3 xs:gap-4 sm:gap-5 @md:gap-6'}`}>
              {blog_posts.map((post, i) => (
                <article
                  key={i}
                  className={`group ${darkClass('bg-white', 'bg-neutral-800')} border-2 ${darkClass('border-neutral-200', 'border-neutral-700')} cursor-pointer ${isMobilePreview ? 'p-2' : `p-4 xs:p-5 sm:p-6 md:p-7 hover:${darkClass('border-neutral-300', 'border-neutral-600')} hover:shadow-large transition-all duration-300`
                    }`}
                  style={{ borderRadius: style_config.radius }}
                >
                  <span
                    className={`inline-block rounded-xl font-bold uppercase tracking-wider ${isMobilePreview ? 'px-1.5 py-0.5 text-[9px] mb-1.5' : 'px-2 xs:px-2.5 sm:px-3 py-0.5 xs:py-1 text-[10px] xs:text-xs sm:text-sm mb-2.5 xs:mb-3 sm:mb-4'
                      }`}
                    style={{ color: colors.primary, backgroundColor: `${colors.primary}15` }}
                  >
                    {post.date}
                  </span>
                  <h3 className={`font-bold ${darkClass('text-neutral-900', 'text-white')} ${isMobilePreview ? 'text-xs mb-1' : 'text-base xs:text-lg sm:text-xl md:text-2xl mb-2 xs:mb-2.5 sm:mb-3 group-hover:opacity-80 transition'
                    }`} style={{ fontFamily: style_config.fontHead, wordBreak: 'break-word', overflowWrap: 'break-word' }}>
                    {post.title}
                  </h3>
                  <p className={`${darkClass('text-neutral-600', 'text-neutral-400')} line-clamp-2 ${isMobilePreview ? 'text-[10px] mb-1.5' : 'text-xs xs:text-sm sm:text-base mb-2.5 xs:mb-3 sm:mb-4'
                    }`} style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>{post.excerpt}</p>
                  {!isMobilePreview && (
                    <a
                      href="#"
                      className="inline-flex items-center gap-1.5 xs:gap-2 font-semibold group-hover:gap-3 xs:group-hover:gap-4 transition-all text-xs xs:text-sm sm:text-base"
                      style={{ color: colors.primary }}
                    >
                      Lire l'article
                      <ArrowRight size={14} className="xs:w-4 xs:h-4 sm:w-5 sm:h-5" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact Section Moderne */}
      <footer id="contact" className={`bg-gradient-to-br ${darkClass('from-neutral-50 to-white', 'from-neutral-800 to-neutral-900')} border-t ${darkClass('border-neutral-200', 'border-neutral-700')} ${isMobilePreview ? 'py-4 px-3' : 'py-6 xs:py-8 sm:py-12 md:py-16 lg:py-20 px-4 xs:px-6 sm:px-8 lg:px-12'
        }`}>
        <div className="w-full">
          <div className={`grid grid-cols-1 ${isMobilePreview ? 'gap-4' : '@lg:grid-cols-2 gap-6 xs:gap-8 sm:gap-10 @md:gap-12 @lg:gap-14'}`}>
            <div className={isMobilePreview ? 'space-y-3' : 'space-y-4 xs:space-y-5 sm:space-y-6 md:space-y-8'}>
              <div>
                <h2 className={`font-bold ${darkClass('text-neutral-900', 'text-white')} ${isMobilePreview ? 'text-base mb-1.5' : 'text-xl xs:text-2xl sm:text-3xl md:text-4xl mb-2.5 xs:mb-3 sm:mb-4 md:mb-6'
                  }`} style={{ fontFamily: style_config.fontHead, wordBreak: 'break-word', overflowWrap: 'break-word' }}>
                  Travaillons ensemble
                </h2>
                <p className={`${darkClass('text-neutral-600', 'text-neutral-400')} leading-relaxed ${isMobilePreview ? 'text-[10px]' : 'text-xs xs:text-sm sm:text-base md:text-lg'
                  }`} style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>
                  Vous avez un projet en tête ? Discutons-en et créons quelque chose d'exceptionnel ensemble.
                </p>
              </div>
              <div className={isMobilePreview ? 'space-y-2' : 'space-y-2.5 xs:space-y-3 sm:space-y-4'}>
                <a
                  href={`mailto:${profile_data.email}`}
                  className={`flex items-center rounded-xl ${darkClass('bg-white', 'bg-neutral-800')} border ${darkClass('border-neutral-200', 'border-neutral-700')} transition-all group ${isMobilePreview ? 'gap-2 p-2' : `gap-2.5 xs:gap-3 sm:gap-4 p-2.5 xs:p-3 sm:p-4 hover:${darkClass('border-neutral-300', 'border-neutral-600')} hover:shadow-medium`
                    }`}
                >
                  <div className={`rounded-lg flex items-center justify-center flex-shrink-0 ${isMobilePreview ? 'w-6 h-6' : 'w-9 h-9 xs:w-10 xs:h-10 sm:w-12 sm:h-12 xs:rounded-xl'
                    }`} style={{ backgroundColor: `${colors.primary}15`, color: colors.primary }}>
                    <Mail size={isMobilePreview ? 12 : 18} className={isMobilePreview ? '' : 'xs:w-5 xs:h-5 sm:w-6 sm:h-6'} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className={`${darkClass('text-neutral-500', 'text-neutral-400')} ${isMobilePreview ? 'text-[9px]' : 'text-[10px] xs:text-xs sm:text-sm'}`}>Email</p>
                    <p className={`font-semibold ${darkClass('text-neutral-900', 'text-white')} truncate ${isMobilePreview ? 'text-[10px]' : 'text-xs xs:text-sm sm:text-base'}`}>{profile_data.email}</p>
                  </div>
                </a>
                <a
                  href={`tel:${profile_data.phone}`}
                  className={`flex items-center rounded-xl ${darkClass('bg-white', 'bg-neutral-800')} border ${darkClass('border-neutral-200', 'border-neutral-700')} transition-all group ${isMobilePreview ? 'gap-2 p-2' : `gap-2.5 xs:gap-3 sm:gap-4 p-2.5 xs:p-3 sm:p-4 hover:${darkClass('border-neutral-300', 'border-neutral-600')} hover:shadow-medium`
                    }`}
                >
                  <div className={`rounded-lg flex items-center justify-center flex-shrink-0 ${isMobilePreview ? 'w-6 h-6' : 'w-9 h-9 xs:w-10 xs:h-10 sm:w-12 sm:h-12 xs:rounded-xl'
                    }`} style={{ backgroundColor: `${colors.primary}15`, color: colors.primary }}>
                    <Phone size={isMobilePreview ? 12 : 18} className={isMobilePreview ? '' : 'xs:w-5 xs:h-5 sm:w-6 sm:h-6'} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className={`${darkClass('text-neutral-500', 'text-neutral-400')} ${isMobilePreview ? 'text-[9px]' : 'text-[10px] xs:text-xs sm:text-sm'}`}>Téléphone</p>
                    <p className={`font-semibold ${darkClass('text-neutral-900', 'text-white')} truncate ${isMobilePreview ? 'text-[10px]' : 'text-xs xs:text-sm sm:text-base'}`}>{profile_data.phone}</p>
                  </div>
                </a>
              </div>
            </div>
            <div className={`flex ${isMobilePreview ? 'gap-1.5 pt-2' : 'gap-2 xs:gap-2.5 sm:gap-3 md:gap-4 pt-2 xs:pt-3 sm:pt-4'}`}>
              {profile_data.socials.linkedin && profile_data.socials.linkedin !== '#' && (
                <a
                  href={profile_data.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative rounded-xl ${darkClass('bg-white', 'bg-neutral-800')} border ${darkClass('border-neutral-200', 'border-neutral-700')} flex items-center justify-center flex-shrink-0 ${isMobilePreview ? 'w-6 h-6' : `w-9 h-9 xs:w-10 xs:h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 hover:${darkClass('border-neutral-300', 'border-neutral-600')} hover:shadow-medium transition-all hover:${darkClass('bg-neutral-100', 'bg-neutral-700')}`
                    }`}
                  title="LinkedIn"
                >
                  <Linkedin size={isMobilePreview ? 12 : 18} className={`${darkClass('text-neutral-600', 'text-neutral-400')} ${isMobilePreview ? '' : `xs:w-5 xs:h-5 sm:w-6 sm:h-6 group-hover:${darkClass('text-neutral-900', 'text-white')} transition-colors`}`} />
                  {!isMobilePreview && (
                    <span className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2.5 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-[10001] shadow-xl border border-neutral-700 dark:border-neutral-300">
                      LinkedIn
                    </span>
                  )}
                </a>
              )}
              {profile_data.socials.twitter && profile_data.socials.twitter !== '#' && (
                <a
                  href={profile_data.socials.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative rounded-xl ${darkClass('bg-white', 'bg-neutral-800')} border ${darkClass('border-neutral-200', 'border-neutral-700')} flex items-center justify-center flex-shrink-0 ${isMobilePreview ? 'w-6 h-6' : `w-9 h-9 xs:w-10 xs:h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 hover:${darkClass('border-neutral-300', 'border-neutral-600')} hover:shadow-medium transition-all hover:${darkClass('bg-neutral-100', 'bg-neutral-700')}`
                    }`}
                  title="Twitter / X"
                >
                  <Twitter size={isMobilePreview ? 12 : 18} className={`${darkClass('text-neutral-600', 'text-neutral-400')} ${isMobilePreview ? '' : `xs:w-5 xs:h-5 sm:w-6 sm:h-6 group-hover:${darkClass('text-neutral-900', 'text-white')} transition-colors`}`} />
                  {!isMobilePreview && (
                    <span className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2.5 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-[10001] shadow-xl border border-neutral-700 dark:border-neutral-300">
                      Twitter / X
                    </span>
                  )}
                </a>
              )}
              {profile_data.socials.instagram && profile_data.socials.instagram !== '#' && (
                <a
                  href={profile_data.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative rounded-xl ${darkClass('bg-white', 'bg-neutral-800')} border ${darkClass('border-neutral-200', 'border-neutral-700')} flex items-center justify-center flex-shrink-0 ${isMobilePreview ? 'w-6 h-6' : `w-9 h-9 xs:w-10 xs:h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 hover:${darkClass('border-neutral-300', 'border-neutral-600')} hover:shadow-medium transition-all hover:${darkClass('bg-neutral-100', 'bg-neutral-700')}`
                    }`}
                  title="Instagram"
                >
                  <Instagram size={isMobilePreview ? 12 : 18} className={`${darkClass('text-neutral-600', 'text-neutral-400')} ${isMobilePreview ? '' : `xs:w-5 xs:h-5 sm:w-6 sm:h-6 group-hover:${darkClass('text-neutral-900', 'text-white')} transition-colors`}`} />
                  {!isMobilePreview && (
                    <span className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2.5 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-[10001] shadow-xl border border-neutral-700 dark:border-neutral-300">
                      Instagram
                    </span>
                  )}
                </a>
              )}
              {profile_data.socials.facebook && profile_data.socials.facebook !== '#' && (
                <a
                  href={profile_data.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative rounded-xl ${darkClass('bg-white', 'bg-neutral-800')} border ${darkClass('border-neutral-200', 'border-neutral-700')} flex items-center justify-center flex-shrink-0 ${isMobilePreview ? 'w-6 h-6' : `w-9 h-9 xs:w-10 xs:h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 hover:${darkClass('border-neutral-300', 'border-neutral-600')} hover:shadow-medium transition-all hover:${darkClass('bg-neutral-100', 'bg-neutral-700')}`
                    }`}
                  title="Facebook"
                >
                  <img
                    src="/icons/facebook-icon.svg"
                    alt="Facebook"
                    className={`${isMobilePreview ? 'w-3 h-3' : 'w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6'}`}
                    onError={(e) => {
                      // Fallback si l'image ne charge pas
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  {!isMobilePreview && (
                    <span className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2.5 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-[10001] shadow-xl border border-neutral-700 dark:border-neutral-300">
                      Facebook
                    </span>
                  )}
                </a>
              )}
              {profile_data.socials.gmail && profile_data.socials.gmail !== '#' && (
                <a
                  href={`mailto:${profile_data.socials.gmail}`}
                  className={`group relative rounded-xl ${darkClass('bg-white', 'bg-neutral-800')} border ${darkClass('border-neutral-200', 'border-neutral-700')} flex items-center justify-center flex-shrink-0 ${isMobilePreview ? 'w-6 h-6' : `w-9 h-9 xs:w-10 xs:h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 hover:${darkClass('border-neutral-300', 'border-neutral-600')} hover:shadow-medium transition-all hover:${darkClass('bg-neutral-100', 'bg-neutral-700')}`
                    }`}
                  title="Gmail"
                >
                  <img
                    src="/icons/gmail.svg"
                    alt="Gmail"
                    className={`${isMobilePreview ? 'w-3 h-3' : 'w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6'}`}
                    onError={(e) => {
                      // Fallback si l'image ne charge pas
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  {!isMobilePreview && (
                    <span className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2.5 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-[10001] shadow-xl border border-neutral-700 dark:border-neutral-300">
                      Gmail
                    </span>
                  )}
                </a>
              )}
            </div>
          </div>
          <div className={`border-t ${darkClass('border-neutral-200', 'border-neutral-700')} text-center ${darkClass('text-neutral-500', 'text-neutral-400')} ${isMobilePreview ? 'mt-3 pt-3 space-y-1' : 'mt-6 xs:mt-8 sm:mt-10 md:mt-12 lg:mt-16 pt-4 xs:pt-5 sm:pt-6 md:pt-8 px-2 space-y-2'
            }`}>
            <p className={isMobilePreview ? 'text-[8px]' : 'text-xs xs:text-sm sm:text-base'}>&copy; {new Date().getFullYear()} {profile_data.name}. Tous droits réservés.</p>
            <p className={`${isMobilePreview ? 'text-[7px]' : 'text-[10px] xs:text-xs sm:text-sm'} ${darkClass('text-neutral-400', 'text-neutral-500')}`}>
              Portfolio créé avec <span className="font-semibold">SnapFolioo</span> &copy; {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Mémorisation du composant pour éviter les re-rendus inutiles
export const PortfolioPreview = memo(PortfolioPreviewComponent);
