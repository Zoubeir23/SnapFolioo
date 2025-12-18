import { memo, useState, useEffect } from 'react';
import { Portfolio } from '../lib/supabase';
import {
  Briefcase,
  Quote,
  Mail,
  Phone,
  Linkedin,
  Twitter,
  Instagram,
  Menu,
  X,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { DynamicIcon } from './DynamicIcon';

interface PortfolioPreviewProps {
  portfolio: Portfolio;
  forceDarkMode?: boolean;
}

function PortfolioPreviewComponent({ portfolio, forceDarkMode = false }: PortfolioPreviewProps) {
  const { hero_data, profile_data, services, skills, projects, experience, testimonials, blog_posts, style_config } =
    portfolio;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#about', label: 'À propos' },
    { href: '#services', label: 'Services' },
    { href: '#projects', label: 'Portfolio' },
    { href: '#experience', label: 'Expérience' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <div className={`w-full max-w-full min-h-full bg-white relative overflow-x-hidden ${forceDarkMode ? 'dark' : ''}`}>
      {/* Navigation Élégante */}
      <nav className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl shadow-lg border-b border-slate-200/50 dark:border-slate-700/50'
          : 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md'
      }`}>
        <div className="w-full px-3 xs:px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-12 xs:h-14 sm:h-16 lg:h-20">
            {/* Logo */}
            <a href="#" className="flex items-center gap-1.5 xs:gap-2 sm:gap-3 group flex-shrink-0 min-w-0">
              <div
                className="w-8 h-8 xs:w-10 xs:h-10 rounded-lg xs:rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 shadow-lg flex-shrink-0"
                style={{ backgroundColor: style_config.primary }}
              >
                <span className="text-white font-bold text-sm xs:text-base sm:text-lg">{profile_data.name.charAt(0).toUpperCase()}</span>
              </div>
              <span className={`font-bold text-sm xs:text-base sm:text-lg md:text-xl transition-colors truncate ${scrolled ? 'text-slate-900 dark:text-white' : 'text-white'}`} style={{ fontFamily: style_config.fontHead }}>
                {profile_data.name.split(' ')[0]}
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-3 lg:gap-6 xl:gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`text-xs lg:text-sm font-medium transition-colors relative group whitespace-nowrap ${
                    scrolled
                      ? 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className="absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full"
                    style={{ backgroundColor: scrolled ? style_config.primary : 'white' }}
                  ></span>
                </a>
              ))}
              <a
                href="#contact"
                className={`px-3 xs:px-4 sm:px-5 lg:px-6 py-2 xs:py-2.5 rounded-xl font-semibold text-xs lg:text-sm shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap ${
                  scrolled
                    ? 'text-white'
                    : 'text-white bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20'
                }`}
                style={scrolled ? {
                  backgroundColor: style_config.primary,
                  borderRadius: style_config.radius
                } : {
                  borderRadius: style_config.radius
                }}
              >
                <span className="hidden lg:inline">Travaillons ensemble</span>
                <span className="lg:hidden">Contact</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2 transition-colors flex-shrink-0 ${scrolled ? 'text-slate-700 dark:text-slate-300' : 'text-white'}`}
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {mobileMenuOpen ? <X size={20} className="xs:w-6 xs:h-6" /> : <Menu size={20} className="xs:w-6 xs:h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div id="mobile-menu" className={`lg:hidden pb-6 pt-4 space-y-4 animate-fade-in ${scrolled ? 'bg-white dark:bg-slate-900' : 'bg-slate-900/95 backdrop-blur-xl'}`}>
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block py-2 text-base font-medium transition-colors ${
                    scrolled 
                      ? 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white' 
                      : 'text-white hover:text-white/80'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full px-6 py-3 rounded-xl font-semibold text-center shadow-lg text-white"
                style={{ backgroundColor: style_config.primary, borderRadius: style_config.radius }}
              >
                Travaillons ensemble
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section Moderne */}
      <section className="relative min-h-[70vh] xs:min-h-[80vh] flex items-center justify-center px-4 xs:px-6 sm:px-8 lg:px-12 overflow-hidden">
        {/* Background avec effets */}
        {hero_data.bgImage && (
          <>
            <div
              className="absolute inset-0 opacity-20 dark:opacity-10 bg-cover bg-center scale-105"
              style={{ backgroundImage: `url('${hero_data.bgImage}')` }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900/95 via-slate-800/90 to-slate-900/95"></div>
          </>
        )}
        {!hero_data.bgImage && (
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>
        )}
        
        {/* Effets de particules animées */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div 
            className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full blur-3xl opacity-30 animate-pulse-slow"
            style={{ backgroundColor: style_config.primary }}
          ></div>
          <div 
            className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-20 animate-pulse-slow"
            style={{ 
              backgroundColor: style_config.primary,
            }}
          ></div>
        </div>

        {/* Contenu Hero */}
        <div className="relative z-10 w-full text-center space-y-6 xs:space-y-8 sm:space-y-10 px-4 xs:px-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-md shadow-lg text-xs xs:text-sm">
            <Sparkles size={16} className="text-yellow-400 flex-shrink-0" fill="currentColor" />
            <span className="font-medium text-gray-200">Bienvenue sur mon portfolio</span>
          </div>

          <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white drop-shadow-lg px-2 break-words" style={{ fontFamily: style_config.fontHead }}>
            {hero_data.title}
          </h1>

          <p className="text-base xs:text-lg sm:text-l md:text-xl lg:text-2xl text-gray-300 font-normal max-w-lg xs:max-w-xl sm:max-w-3xl mx-auto px-4 leading-relaxed">
            {hero_data.subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4 max-w-lg mx-auto w-full px-4">
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3 xs:py-4 text-white font-semibold text-sm xs:text-base shadow-lg shadow-blue-900/50 hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300"
              style={{ borderRadius: style_config.radius, backgroundColor: style_config.primary }}
            >
              <span>{hero_data.ctaPrimary}</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform flex-shrink-0" />
            </a>
            {hero_data.ctaSecondary && (
               <a
               href="#contact"
               className="group inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3 xs:py-4 text-white bg-white/10 border border-white/10 hover:bg-white/20 font-semibold text-sm xs:text-base backdrop-blur-md transition-all duration-300"
              style={{ borderRadius: style_config.radius }}
             >
               <span>{hero_data.ctaSecondary}</span>
             </a>
            )}
          </div>

          {/* Scroll Indicator */}
          <div className="hidden sm:block absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
              <div className="w-1.5 h-3 bg-white/50 rounded-full mt-2"></div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-6 xs:py-8 sm:py-12 md:py-16 lg:py-20 px-4 xs:px-6 sm:px-8 lg:px-12 bg-white dark:bg-slate-900 overflow-hidden">
        <div className="w-full">
          <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6 xs:gap-8 sm:gap-10 md:gap-12 lg:gap-16 items-center">
            <div className="relative w-full max-w-[250px] xs:max-w-[280px] sm:max-w-xs md:max-w-sm lg:max-w-md mx-auto lg:mx-0 lg:order-1">
              <div
                className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 blur-xl sm:blur-2xl"
                style={{ borderRadius: `calc(${style_config.radius} * 1.2)` }}
              ></div>
              <img
                src={profile_data.avatar}
                alt={profile_data.name}
                className="relative w-full h-auto shadow-2xl object-cover"
                style={{ borderRadius: style_config.radius }}
              />
            </div>
            <div className="space-y-2.5 xs:space-y-3 sm:space-y-4 md:space-y-6 w-full max-w-full lg:order-2 px-2 xs:px-0">
              <div className="inline-block px-2.5 xs:px-3 sm:px-4 py-1 xs:py-1.5 sm:py-2 rounded-full text-[10px] xs:text-xs sm:text-sm font-semibold" style={{ backgroundColor: `${style_config.primary}15`, color: style_config.primary }}>
                {profile_data.role}
              </div>
              <h2 className="text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white leading-tight break-words overflow-wrap-anywhere" style={{ fontFamily: style_config.fontHead }}>
                Bonjour, je suis {profile_data.name.split(' ')[0]}
              </h2>
              <p className="text-xs xs:text-sm sm:text-base md:text-lg text-slate-600 dark:text-slate-400 leading-relaxed break-words overflow-wrap-anywhere">
                {profile_data.bio}
              </p>
              {skills.length > 0 && (
                <div className="flex flex-wrap gap-1.5 xs:gap-2 sm:gap-3 pt-1 xs:pt-2 sm:pt-4">
                  {skills.slice(0, 6).map((skill, i) => (
                    <span
                      key={i}
                      className="px-2 xs:px-2.5 sm:px-3 py-1 xs:py-1.5 rounded-md xs:rounded-lg text-[10px] xs:text-xs sm:text-sm font-semibold border-2 transition-all hover:scale-105 cursor-default break-words"
                      style={{
                        borderColor: `${style_config.primary}30`,
                        color: style_config.primary,
                        backgroundColor: `${style_config.primary}10`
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

      {/* Services Section Moderne */}
      <section id="services" className="py-6 xs:py-8 sm:py-12 md:py-16 lg:py-20 px-4 xs:px-6 sm:px-8 lg:px-12 bg-gradient-to-b from-slate-50 to-white dark:from-slate-800 dark:to-slate-900">
        <div className="w-full">
          <div className="text-center mb-6 xs:mb-8 sm:mb-10 md:mb-12 lg:mb-16">
            <h2 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-2 sm:mb-3 md:mb-4 px-2 break-words" style={{ fontFamily: style_config.fontHead }}>
              Mes Services
            </h2>
            <p className="text-xs xs:text-sm sm:text-base md:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto px-3 xs:px-4 break-words">
              Des solutions sur-mesure pour répondre à vos besoins
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 xs:gap-4 sm:gap-5 md:gap-6">
            {services.map((service, i) => (
              <div
                key={i}
                className="group relative bg-white dark:bg-slate-800 p-4 xs:p-5 sm:p-6 md:p-7 shadow-lg dark:shadow-xl border border-slate-200 dark:border-slate-700 hover:shadow-2xl dark:hover:shadow-2xl hover:-translate-y-1 sm:hover:-translate-y-2 transition-all duration-500 overflow-hidden"
                style={{ borderRadius: style_config.radius }}
              >
                {/* Gradient Background on Hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(135deg, ${style_config.primary}15 0%, transparent 100%)` }}
                ></div>

                <div className="relative z-10">
                  <div
                    className="w-10 h-10 xs:w-12 xs:h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 flex items-center justify-center mb-3 xs:mb-4 sm:mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 flex-shrink-0"
                    style={{ borderRadius: `calc(${style_config.radius} * 0.7)`, backgroundColor: `${style_config.primary}15`, color: style_config.primary }}
                  >
                    <DynamicIcon iconName={service.icon} size={20} className="xs:w-6 xs:h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" />
                  </div>
                  <h3 className="text-base xs:text-lg sm:text-xl md:text-2xl font-bold mb-1.5 xs:mb-2 sm:mb-3 text-slate-900 dark:text-white break-words">{service.title}</h3>
                  <p className="text-[11px] xs:text-xs sm:text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed break-words">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section Élégante */}
      <section id="projects" className="py-6 xs:py-8 sm:py-12 md:py-16 lg:py-20 px-4 xs:px-6 sm:px-8 lg:px-12 bg-white dark:bg-slate-900">
        <div className="w-full">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 xs:mb-8 sm:mb-10 md:mb-12 gap-3 xs:gap-4">
            <div className="px-2 xs:px-0">
              <h2 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-1.5 xs:mb-2 sm:mb-3 break-words" style={{ fontFamily: style_config.fontHead }}>
                Portfolio
              </h2>
              <p className="text-xs xs:text-sm sm:text-base md:text-lg text-slate-600 dark:text-slate-400 break-words">Découvrez mes dernières réalisations</p>
            </div>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-3 xs:px-4 sm:px-5 py-1.5 xs:py-2 sm:py-2.5 rounded-lg xs:rounded-xl text-xs xs:text-sm sm:text-base font-semibold hover:gap-4 transition-all flex-shrink-0"
              style={{ color: style_config.primary }}
            >
              Voir tout
              <ArrowRight size={16} className="xs:w-5 xs:h-5" />
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 xs:gap-4 sm:gap-5 md:gap-6">
            {projects.map((project, i) => (
              <div key={i} className="group cursor-pointer">
                <div
                  className="relative overflow-hidden aspect-[4/3] mb-3 xs:mb-4 sm:mb-5 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 shadow-xl"
                  style={{ borderRadius: style_config.radius }}
                >
                  <img
                    src={project.img}
                    alt={project.title}
                    className="object-cover w-full h-full transform group-hover:scale-110 transition duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 flex flex-col justify-end p-3 xs:p-4 sm:p-5 md:p-6">
                    <h3 className="text-base xs:text-lg sm:text-xl md:text-2xl font-bold text-white mb-1 xs:mb-1.5 sm:mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 break-words">
                      {project.title}
                    </h3>
                    <p className="text-[10px] xs:text-xs sm:text-sm text-white/80 uppercase tracking-wide font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75 break-words">
                      {project.category}
                    </p>
                    <div className="mt-2 xs:mt-3 sm:mt-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                      <span className="inline-flex items-center gap-1.5 xs:gap-2 px-2.5 xs:px-3 sm:px-4 py-1 xs:py-1.5 sm:py-2 bg-white text-slate-900 font-bold rounded-md xs:rounded-lg text-[10px] xs:text-xs sm:text-sm">
                        Voir le projet
                        <ArrowRight size={12} className="xs:w-3.5 xs:h-3.5 sm:w-4 sm:h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline Moderne */}
      {experience.length > 0 && (
        <section id="experience" className="py-6 xs:py-8 sm:py-12 md:py-16 lg:py-20 px-4 xs:px-6 sm:px-8 lg:px-12 bg-gradient-to-b from-slate-50 to-white dark:from-slate-800 dark:to-slate-900">
          <div className="w-full lg:max-w-5xl lg:mx-auto">
            <h2 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6 xs:mb-8 sm:mb-10 md:mb-12 text-center px-2 break-words" style={{ fontFamily: style_config.fontHead }}>
              Mon Parcours
            </h2>
            <div className="space-y-4 xs:space-y-5 sm:space-y-6">
              {experience.map((exp, i) => (
                <div
                  key={i}
                  className="relative pl-5 xs:pl-6 sm:pl-10 border-l-2"
                  style={{ borderColor: `${style_config.primary}30` }}
                >
                  <div
                    className="absolute -left-1.5 xs:-left-2 sm:-left-2.5 w-3 h-3 xs:w-4 xs:h-4 sm:w-5 sm:h-5 rounded-full border-2 xs:border-3 border-white dark:border-slate-900"
                    style={{ backgroundColor: style_config.primary }}
                  ></div>
                  <div
                    className="bg-white dark:bg-slate-800 p-3 xs:p-4 sm:p-5 md:p-6 shadow-lg border border-slate-200 dark:border-slate-700 hover:shadow-xl transition-all duration-300"
                    style={{ borderRadius: style_config.radius }}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 xs:gap-2 mb-1.5 xs:mb-2 sm:mb-3">
                      <h3 className="text-sm xs:text-base sm:text-lg md:text-xl font-bold text-slate-900 dark:text-white break-words">{exp.role}</h3>
                      <span
                        className="inline-block px-2 xs:px-2.5 sm:px-3 py-0.5 xs:py-1 rounded-md xs:rounded-lg text-[10px] xs:text-xs sm:text-sm font-semibold self-start sm:self-auto flex-shrink-0"
                        style={{ color: style_config.primary, backgroundColor: `${style_config.primary}15` }}
                      >
                        {exp.date}
                      </span>
                    </div>
                    <p className="text-xs xs:text-sm sm:text-base md:text-lg font-semibold text-slate-700 dark:text-slate-300 mb-1 xs:mb-1.5 sm:mb-2 break-words">{exp.company}</p>
                    <p className="text-[11px] xs:text-xs sm:text-sm md:text-base text-slate-600 dark:text-slate-400 break-words">{exp.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials Section Élégante */}
      {testimonials.length > 0 && (
        <section className="py-6 xs:py-8 sm:py-12 md:py-16 lg:py-20 px-4 xs:px-6 sm:px-8 lg:px-12 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(120,119,198,0.1)_0%,transparent_50%)]"></div>
          <div className="w-full relative z-10">
            <h2 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 xs:mb-8 sm:mb-10 md:mb-12 text-center px-2 break-words" style={{ fontFamily: style_config.fontHead }}>
              Témoignages
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 xs:gap-4 sm:gap-5 md:gap-6">
              {testimonials.map((testimonial, i) => (
                <div
                  key={i}
                  className="bg-white/5 dark:bg-white/5 p-4 xs:p-5 sm:p-6 md:p-8 backdrop-blur-xl border border-white/10 relative group hover:bg-white/10 hover:border-white/20 hover:shadow-2xl hover:shadow-white/5 transition-all duration-300"
                  style={{ borderRadius: style_config.radius }}
                >
                  <Quote size={32} className="text-white/10 absolute top-3 xs:top-4 sm:top-5 md:top-6 right-3 xs:right-4 sm:right-5 md:right-6 w-6 h-6 xs:w-8 xs:h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 flex-shrink-0" />
                  <p className="text-xs xs:text-sm sm:text-base md:text-lg text-slate-200 italic mb-4 xs:mb-5 sm:mb-6 md:mb-7 relative z-10 leading-relaxed break-words pr-8 xs:pr-10 sm:pr-12">"{testimonial.text}"</p>
                  <div className="flex items-center gap-2.5 xs:gap-3 sm:gap-4">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-10 h-10 xs:w-12 xs:h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full border-2 border-white/20 group-hover:border-white/40 transition-colors duration-300 flex-shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <h4 className="font-bold text-white text-xs xs:text-sm sm:text-base md:text-lg truncate">{testimonial.name}</h4>
                      <p className="text-slate-400 text-[10px] xs:text-xs sm:text-sm md:text-base truncate">{testimonial.role}</p>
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
        <section className="py-6 xs:py-8 sm:py-12 md:py-16 lg:py-20 px-4 xs:px-6 sm:px-8 lg:px-12 bg-white dark:bg-slate-900">
          <div className="w-full">
            <h2 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6 xs:mb-8 sm:mb-10 md:mb-12 text-center px-2 break-words" style={{ fontFamily: style_config.fontHead }}>
              Articles Récents
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 xs:gap-4 sm:gap-5 md:gap-6">
              {blog_posts.map((post, i) => (
                <article
                  key={i}
                  className="group bg-white dark:bg-slate-800 p-4 xs:p-5 sm:p-6 md:p-7 border-2 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-xl transition-all duration-300 cursor-pointer"
                  style={{ borderRadius: style_config.radius }}
                >
                  <span
                    className="inline-block px-2 xs:px-2.5 sm:px-3 py-0.5 xs:py-1 rounded-md xs:rounded-lg text-[10px] xs:text-xs sm:text-sm font-bold uppercase tracking-wider mb-2.5 xs:mb-3 sm:mb-4"
                    style={{ color: style_config.primary, backgroundColor: `${style_config.primary}15` }}
                  >
                    {post.date}
                  </span>
                  <h3 className="text-base xs:text-lg sm:text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-2 xs:mb-2.5 sm:mb-3 group-hover:opacity-80 transition break-words" style={{ fontFamily: style_config.fontHead }}>
                    {post.title}
                  </h3>
                  <p className="text-xs xs:text-sm sm:text-base text-slate-600 dark:text-slate-400 mb-2.5 xs:mb-3 sm:mb-4 line-clamp-2 break-words">{post.excerpt}</p>
                  <a
                    href="#"
                    className="inline-flex items-center gap-1.5 xs:gap-2 font-semibold group-hover:gap-3 xs:group-hover:gap-4 transition-all text-xs xs:text-sm sm:text-base"
                    style={{ color: style_config.primary }}
                  >
                    Lire l'article
                    <ArrowRight size={14} className="xs:w-4 xs:h-4 sm:w-5 sm:h-5" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact Section Moderne */}
      <footer id="contact" className="py-6 xs:py-8 sm:py-12 md:py-16 lg:py-20 px-4 xs:px-6 sm:px-8 lg:px-12 bg-gradient-to-br from-slate-50 to-white dark:from-slate-800 dark:to-slate-900 border-t border-slate-200 dark:border-slate-700">
        <div className="w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 xs:gap-8 sm:gap-10 md:gap-12 lg:gap-14">
            <div className="space-y-4 xs:space-y-5 sm:space-y-6 md:space-y-8">
              <div>
                <h2 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2.5 xs:mb-3 sm:mb-4 md:mb-6 break-words" style={{ fontFamily: style_config.fontHead }}>
                  Travaillons ensemble
                </h2>
                <p className="text-xs xs:text-sm sm:text-base md:text-lg text-slate-600 dark:text-slate-400 leading-relaxed break-words">
                  Vous avez un projet en tête ? Discutons-en et créons quelque chose d'exceptionnel ensemble.
                </p>
              </div>
              <div className="space-y-2.5 xs:space-y-3 sm:space-y-4">
                <a
                  href={`mailto:${profile_data.email}`}
                  className="flex items-center gap-2.5 xs:gap-3 sm:gap-4 p-2.5 xs:p-3 sm:p-4 rounded-lg xs:rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-lg transition-all group"
                >
                  <div className="w-9 h-9 xs:w-10 xs:h-10 sm:w-12 sm:h-12 rounded-lg xs:rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${style_config.primary}15`, color: style_config.primary }}>
                    <Mail size={18} className="xs:w-5 xs:h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] xs:text-xs sm:text-sm text-slate-500 dark:text-slate-400">Email</p>
                    <p className="font-semibold text-slate-900 dark:text-white text-xs xs:text-sm sm:text-base truncate">{profile_data.email}</p>
                  </div>
                </a>
                <a
                  href={`tel:${profile_data.phone}`}
                  className="flex items-center gap-2.5 xs:gap-3 sm:gap-4 p-2.5 xs:p-3 sm:p-4 rounded-lg xs:rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-lg transition-all group"
                >
                  <div className="w-9 h-9 xs:w-10 xs:h-10 sm:w-12 sm:h-12 rounded-lg xs:rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${style_config.primary}15`, color: style_config.primary }}>
                    <Phone size={18} className="xs:w-5 xs:h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] xs:text-xs sm:text-sm text-slate-500 dark:text-slate-400">Téléphone</p>
                    <p className="font-semibold text-slate-900 dark:text-white text-xs xs:text-sm sm:text-base truncate">{profile_data.phone}</p>
                  </div>
                </a>
              </div>
              <div className="flex gap-2 xs:gap-2.5 sm:gap-3 md:gap-4 pt-2 xs:pt-3 sm:pt-4">
                {profile_data.socials.linkedin !== '#' && (
                  <a
                    href={profile_data.socials.linkedin}
                    className="w-9 h-9 xs:w-10 xs:h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-lg xs:rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-lg transition-all group hover:bg-slate-100 dark:hover:bg-slate-700 flex-shrink-0"
                    style={{
                      '--hover-bg': style_config.primary,
                    } as React.CSSProperties & { '--hover-bg'?: string }}
                  >
                    <Linkedin size={18} className="xs:w-5 xs:h-5 sm:w-6 sm:h-6 text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors" />
                  </a>
                )}
                {profile_data.socials.twitter !== '#' && (
                  <a
                    href={profile_data.socials.twitter}
                    className="w-9 h-9 xs:w-10 xs:h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-lg xs:rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-lg transition-all group hover:bg-slate-100 dark:hover:bg-slate-700 flex-shrink-0"
                  >
                    <Twitter size={18} className="xs:w-5 xs:h-5 sm:w-6 sm:h-6 text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors" />
                  </a>
                )}
                {profile_data.socials.instagram !== '#' && (
                  <a
                    href={profile_data.socials.instagram}
                    className="w-9 h-9 xs:w-10 xs:h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-lg xs:rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-lg transition-all group hover:bg-slate-100 dark:hover:bg-slate-700 flex-shrink-0"
                  >
                    <Instagram size={18} className="xs:w-5 xs:h-5 sm:w-6 sm:h-6 text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors" />
                  </a>
                )}
              </div>
            </div>
            <form
              className="bg-white dark:bg-slate-800 p-4 xs:p-5 sm:p-6 md:p-8 lg:p-10 shadow-xl border border-slate-200 dark:border-slate-700"
              style={{ borderRadius: style_config.radius }}
              onSubmit={(e) => {
                e.preventDefault();
                alert('Message envoyé (Simulation)!');
              }}
            >
              <h3 className="text-base xs:text-lg sm:text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-3 xs:mb-4 sm:mb-5 md:mb-6 break-words">Envoyez un message</h3>
              <div className="space-y-2.5 xs:space-y-3 sm:space-y-4">
                <div className="grid grid-cols-2 gap-2 xs:gap-2.5 sm:gap-3 md:gap-4">
                  <input
                    type="text"
                    placeholder="Prénom"
                    className="w-full bg-slate-50 dark:bg-slate-800/50 border-2 border-slate-200 dark:border-slate-600 rounded-lg xs:rounded-xl px-2.5 xs:px-3 sm:px-4 py-2 xs:py-2.5 sm:py-3 outline-none focus:border-blue-500 transition-colors text-xs xs:text-sm sm:text-base text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                  />
                  <input
                    type="text"
                    placeholder="Nom"
                    className="w-full bg-slate-50 dark:bg-slate-800/50 border-2 border-slate-200 dark:border-slate-600 rounded-lg xs:rounded-xl px-2.5 xs:px-3 sm:px-4 py-2 xs:py-2.5 sm:py-3 outline-none focus:border-blue-500 transition-colors text-xs xs:text-sm sm:text-base text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full bg-slate-50 dark:bg-slate-800/50 border-2 border-slate-200 dark:border-slate-600 rounded-lg xs:rounded-xl px-2.5 xs:px-3 sm:px-4 py-2 xs:py-2.5 sm:py-3 outline-none focus:border-blue-500 transition-colors text-xs xs:text-sm sm:text-base text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                />
                <textarea
                  rows={4}
                  placeholder="Votre message..."
                  className="w-full bg-slate-50 dark:bg-slate-800/50 border-2 border-slate-200 dark:border-slate-600 rounded-lg xs:rounded-xl px-2.5 xs:px-3 sm:px-4 py-2 xs:py-2.5 sm:py-3 outline-none focus:border-blue-500 transition-colors resize-none text-xs xs:text-sm sm:text-base text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                ></textarea>
                <button
                  type="submit"
                  className="w-full py-2.5 xs:py-3 sm:py-3.5 md:py-4 rounded-lg xs:rounded-xl text-white font-bold text-sm xs:text-base sm:text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                  style={{ backgroundColor: style_config.primary, borderRadius: style_config.radius }}
                >
                  Envoyer le message
                </button>
              </div>
            </form>
          </div>
          <div className="mt-6 xs:mt-8 sm:mt-10 md:mt-12 lg:mt-16 pt-4 xs:pt-5 sm:pt-6 md:pt-8 border-t border-slate-200 dark:border-slate-700 text-center text-slate-500 dark:text-slate-400 px-2">
            <p className="text-xs xs:text-sm sm:text-base break-words">&copy; {new Date().getFullYear()} {profile_data.name}. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Mémorisation du composant pour éviter les re-rendus inutiles
export const PortfolioPreview = memo(PortfolioPreviewComponent);
