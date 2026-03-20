import { useState, useEffect, useRef } from 'react';
import { SEO } from '../common/SEO';
import { useDarkMode } from '../../hooks/useDarkMode';
import { useLanguage } from '../../contexts/LanguageContext';
import { features, benefits } from '../../data/landingPageData';
import {
  ArrowRight,
  Sparkles,
  Globe,
  Moon,
  Sun,
  ChevronDown,
  FileText,
  Briefcase,
  Image,
  Check,
  Zap,
  Shield,
  Star,
} from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const { isDark, toggle } = useDarkMode();
  const { language, setLanguage } = useLanguage();
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { clearTimeout(t); window.removeEventListener('scroll', onScroll); };
  }, []);

  // Spotlight card effect
  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>('.spotlight-card');
    const onMove = (e: MouseEvent) => {
      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <div className="min-h-screen bg-[#07071a] text-white overflow-x-hidden">
      <SEO
        title="SnapFolioo — Créez votre Portfolio, CV et Bannière LinkedIn"
        description="SnapFolioo vous permet de créer facilement des portfolios professionnels, des CVs personnalisés et des bannières LinkedIn percutantes. Démarquez-vous avec des designs modernes."
        url="https://snapfolioo.com"
      />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');

        .sf-font { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }

        /* Animated gradient orbs */
        @keyframes orb1 {
          0%,100% { transform: translate(0,0) scale(1); }
          33% { transform: translate(60px,-40px) scale(1.15); }
          66% { transform: translate(-30px,50px) scale(0.9); }
        }
        @keyframes orb2 {
          0%,100% { transform: translate(0,0) scale(1); }
          33% { transform: translate(-80px,30px) scale(1.2); }
          66% { transform: translate(50px,-60px) scale(0.85); }
        }
        @keyframes orb3 {
          0%,100% { transform: translate(0,0) scale(1); }
          50% { transform: translate(40px,40px) scale(1.1); }
        }
        .orb1 { animation: orb1 12s ease-in-out infinite; }
        .orb2 { animation: orb2 15s ease-in-out infinite; }
        .orb3 { animation: orb3 10s ease-in-out infinite; }

        /* Gradient text */
        .grad-text {
          background: linear-gradient(135deg, #a78bfa 0%, #60a5fa 45%, #34d399 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: grad-shift 5s ease-in-out infinite;
        }
        @keyframes grad-shift {
          0%,100% { background-position: 0% center; }
          50% { background-position: 100% center; }
        }

        /* Spotlight card */
        .spotlight-card::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background: radial-gradient(350px circle at var(--mx,50%) var(--my,50%), rgba(139,92,246,0.12), transparent 60%);
          opacity: 0;
          transition: opacity 0.3s;
          pointer-events: none;
        }
        .spotlight-card:hover::before { opacity: 1; }

        /* Glow button */
        .btn-glow {
          background: linear-gradient(135deg, #7c3aed 0%, #4f46e5 50%, #2563eb 100%);
          box-shadow: 0 0 0 1px rgba(139,92,246,0.3), 0 4px 20px rgba(79,70,229,0.5), inset 0 1px 0 rgba(255,255,255,0.1);
          transition: all 0.25s;
        }
        .btn-glow:hover {
          box-shadow: 0 0 0 1px rgba(139,92,246,0.5), 0 8px 32px rgba(79,70,229,0.65), 0 0 60px rgba(124,58,237,0.25), inset 0 1px 0 rgba(255,255,255,0.15);
          transform: translateY(-2px);
        }

        /* Grid lines */
        .grid-bg {
          background-image:
            linear-gradient(rgba(139,92,246,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(139,92,246,0.05) 1px, transparent 1px);
          background-size: 80px 80px;
        }

        /* Border gradient card */
        .border-grad {
          background: linear-gradient(#0d0d24, #0d0d24) padding-box,
                      linear-gradient(135deg, rgba(139,92,246,0.4) 0%, rgba(59,130,246,0.2) 50%, rgba(52,211,153,0.2) 100%) border-box;
          border: 1px solid transparent;
        }
        .border-grad:hover {
          background: linear-gradient(#121228, #121228) padding-box,
                      linear-gradient(135deg, rgba(139,92,246,0.7) 0%, rgba(59,130,246,0.5) 50%, rgba(52,211,153,0.4) 100%) border-box;
        }

        /* Fade-in-up */
        .fade-up {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1);
        }
        .fade-up.show { opacity: 1; transform: translateY(0); }

        /* Nav pill */
        .nav-scrolled {
          background: rgba(7,7,26,0.85);
          backdrop-filter: blur(24px) saturate(180%);
          border-bottom: 1px solid rgba(139,92,246,0.15);
        }

        /* Step connector */
        .step-line::after {
          content: '';
          position: absolute;
          top: 28px;
          left: calc(100% + 16px);
          width: calc(100% - 32px);
          height: 1px;
          background: linear-gradient(90deg, rgba(139,92,246,0.5), transparent);
        }

        /* Badge */
        .badge {
          background: rgba(139,92,246,0.12);
          border: 1px solid rgba(139,92,246,0.25);
          backdrop-filter: blur(8px);
        }

        /* Scroll reveal */
        .reveal { opacity: 0; transform: translateY(24px); transition: all 0.7s cubic-bezier(0.16,1,0.3,1); }
        .reveal.visible { opacity: 1; transform: translateY(0); }

        /* Star shimmer */
        @keyframes star-pulse { 0%,100% { opacity: 0.4; transform: scale(1); } 50% { opacity: 1; transform: scale(1.3); } }
        .star-1 { animation: star-pulse 3s ease-in-out infinite; }
        .star-2 { animation: star-pulse 4s ease-in-out infinite 1s; }
        .star-3 { animation: star-pulse 2.5s ease-in-out infinite 0.5s; }
      `}</style>

      {/* NAV */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'nav-scrolled' : ''}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="sf-font flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-[0_0_12px_rgba(139,92,246,0.5)]">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white">SnapFolioo</span>
            </div>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-8">
              {['Portfolio', 'CV', 'Bannière', 'À propos'].map(link => (
                <a key={link} href="#features" className="text-sm text-white/60 hover:text-white transition-colors duration-200">{link}</a>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              {/* Lang */}
              <div className="relative">
                <button onClick={() => setShowLangMenu(!showLangMenu)} className="flex items-center gap-1 px-2.5 py-1.5 text-sm text-white/60 hover:text-white transition-colors rounded-lg hover:bg-white/5">
                  <Globe className="w-4 h-4" />
                  <span className="hidden sm:inline">{language === 'fr' ? 'FR' : 'EN'}</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
                {showLangMenu && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowLangMenu(false)} />
                    <div className="absolute right-0 mt-2 w-32 bg-[#0d0d24] rounded-xl shadow-2xl border border-white/10 z-50 py-1 overflow-hidden">
                      {['fr', 'en'].map(lang => (
                        <button key={lang} onClick={() => { setLanguage(lang as 'fr' | 'en'); setShowLangMenu(false); }}
                          className={`w-full text-left px-4 py-2.5 text-sm hover:bg-white/5 transition-colors ${language === lang ? 'text-violet-400 font-medium' : 'text-white/70'}`}>
                          {lang === 'fr' ? 'Français' : 'English'}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Dark mode */}
              <button onClick={toggle} className="p-2 text-white/60 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* Auth */}
              <button onClick={onGetStarted} className="hidden sm:block px-3 py-1.5 text-sm text-white/70 hover:text-white transition-colors">
                Connexion
              </button>
              <button onClick={onGetStarted} className="sf-font btn-glow px-4 py-2 text-sm font-semibold text-white rounded-xl">
                Commencer
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg pt-16">

        {/* Animated orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="orb1 absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-violet-600/20 blur-[120px]" />
          <div className="orb2 absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-blue-600/15 blur-[100px]" />
          <div className="orb3 absolute top-2/3 left-1/2 w-[300px] h-[300px] rounded-full bg-emerald-500/10 blur-[80px]" />
        </div>

        {/* Decorative stars */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="star-1 absolute top-1/5 left-1/6 w-1 h-1 bg-violet-300 rounded-full" />
          <div className="star-2 absolute top-1/3 right-1/5 w-1.5 h-1.5 bg-blue-300 rounded-full" />
          <div className="star-3 absolute bottom-1/3 left-1/3 w-1 h-1 bg-emerald-300 rounded-full" />
          <div className="star-1 absolute top-2/3 right-1/3 w-1 h-1 bg-pink-300 rounded-full" />
          <div className="star-2 absolute bottom-1/4 left-1/5 w-1.5 h-1.5 bg-violet-200 rounded-full" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">

          {/* Badge */}
          <div className={`sf-font inline-flex items-center gap-2 badge px-4 py-2 rounded-full text-sm font-medium text-violet-300 mb-8 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
            <Sparkles className="w-3.5 h-3.5" />
            <span>Portfolio · CV · Bannière LinkedIn</span>
          </div>

          {/* Headline */}
          <h1 className={`sf-font text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] mb-6 transition-all duration-700 delay-100 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className="text-white">Ta présence pro</span>
            <br />
            <span className="grad-text">en quelques clics.</span>
          </h1>

          {/* Sub */}
          <p className={`sf-font text-lg sm:text-xl text-white/55 max-w-2xl mx-auto mb-10 leading-relaxed transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Crée ton portfolio, CV et bannière LinkedIn avec des templates pro.
            Pas de code. Résultat immédiat.
          </p>

          {/* CTAs */}
          <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 transition-all duration-700 delay-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <button onClick={onGetStarted} className="sf-font btn-glow group w-full sm:w-auto px-7 py-3.5 rounded-xl font-semibold text-white flex items-center justify-center gap-2.5 text-base">
              <span>Créer gratuitement</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <a href="#features" className="sf-font w-full sm:w-auto px-7 py-3.5 rounded-xl font-medium text-white/70 hover:text-white border border-white/10 hover:border-white/25 transition-all text-center text-base hover:bg-white/5">
              Voir les fonctionnalités
            </a>
          </div>

          {/* Trust */}
          <div className={`flex flex-wrap items-center justify-center gap-6 text-sm text-white/40 transition-all duration-700 delay-500 ${visible ? 'opacity-100' : 'opacity-0'}`}>
            {[
              { icon: Zap, label: '100% Gratuit' },
              { icon: Shield, label: 'Sans carte bancaire' },
              { icon: Star, label: '+15 Templates' },
              { icon: Check, label: 'Export PDF' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-1.5">
                <Icon className="w-3.5 h-3.5 text-violet-400" />
                <span className="sf-font">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#07071a] to-transparent pointer-events-none" />
      </section>

      {/* FEATURES */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-16 reveal" data-reveal>
            <div className="sf-font inline-block badge px-3 py-1 rounded-full text-xs font-semibold text-violet-400 uppercase tracking-widest mb-4">
              Fonctionnalités
            </div>
            <h2 className="sf-font text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight">
              Tout ce dont tu as besoin
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">
              Trois outils, une seule plateforme. Crée en minutes ce qui prend normalement des heures.
            </p>
          </div>

          {/* Big 3 cards */}
          <div className="grid md:grid-cols-3 gap-5 mb-5">
            {[
              {
                icon: Briefcase, color: 'from-violet-500 to-purple-600', glow: 'rgba(139,92,246,0.3)',
                label: 'Portfolio', tag: 'Le plus populaire',
                desc: 'Présente tes projets avec des designs époustouflants. Partage ton URL unique.',
                items: ['15+ templates', 'URL personnalisée', 'Galerie projets'],
              },
              {
                icon: FileText, color: 'from-blue-500 to-cyan-500', glow: 'rgba(59,130,246,0.3)',
                label: 'CV', tag: 'Export PDF',
                desc: 'Génère un CV professionnel en minutes. Format ATS-friendly.',
                items: ['Templates modernes', 'Export PDF haute qualité', 'Multi-langue'],
              },
              {
                icon: Image, color: 'from-emerald-500 to-teal-500', glow: 'rgba(52,211,153,0.3)',
                label: 'Bannière LinkedIn', tag: 'Stand out',
                desc: 'Crée une bannière LinkedIn qui attire les recruteurs et les clients.',
                items: ['Dimensions parfaites', 'Texte personnalisé', 'Export PNG'],
              },
            ].map((f, i) => (
              <div
                key={f.label}
                className="spotlight-card border-grad rounded-2xl p-6 relative overflow-hidden cursor-default transition-all duration-300 hover:-translate-y-1 reveal"
                data-reveal
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                {/* Top line accent */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />

                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-5 shadow-[0_4px_16px_${f.glow}]`}>
                  <f.icon className="w-5 h-5 text-white" />
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <h3 className="sf-font text-lg font-bold text-white">{f.label}</h3>
                  <span className="text-[10px] font-semibold px-2 py-0.5 bg-white/8 border border-white/10 rounded-full text-white/60">{f.tag}</span>
                </div>

                <p className="text-sm text-white/50 mb-5 leading-relaxed">{f.desc}</p>

                <ul className="space-y-2">
                  {f.items.map(item => (
                    <li key={item} className="flex items-center gap-2 text-sm text-white/60">
                      <div className={`w-4 h-4 rounded-full bg-gradient-to-br ${f.color} flex items-center justify-center flex-shrink-0`}>
                        <Check className="w-2.5 h-2.5 text-white" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-violet-700/8 rounded-full blur-[100px]" />
        </div>
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center mb-16 reveal" data-reveal>
            <div className="sf-font inline-block badge px-3 py-1 rounded-full text-xs font-semibold text-violet-400 uppercase tracking-widest mb-4">
              Comment ça marche
            </div>
            <h2 className="sf-font text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Prêt en 3 étapes
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {[
              { n: '01', title: 'Inscris-toi', desc: 'Crée ton compte avec Google en 10 secondes. Zéro formulaire.' },
              { n: '02', title: 'Personnalise', desc: 'Choisis un template, ajoute tes infos. Notre éditeur est intuitif.' },
              { n: '03', title: 'Publie & Partage', desc: 'Un clic pour publier. Un lien à partager partout.' },
            ].map((step, i) => (
              <div key={step.n} className="reveal text-center relative" data-reveal style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="relative inline-flex items-center justify-center mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600/20 to-indigo-600/20 border border-violet-500/25 flex items-center justify-center">
                    <span className="sf-font text-lg font-black text-violet-400">{step.n}</span>
                  </div>
                  {i < 2 && (
                    <div className="hidden md:block absolute left-full top-1/2 -translate-y-1/2 ml-4 w-[calc(100%+1rem)] h-px bg-gradient-to-r from-violet-500/40 to-transparent" style={{ width: 'calc(100vw / 3 - 56px - 2rem)' }} />
                  )}
                </div>
                <h3 className="sf-font text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed max-w-xs mx-auto">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-violet-600/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-blue-600/15 rounded-full blur-[100px]" />
        </div>
        <div className="max-w-3xl mx-auto text-center relative z-10 reveal" data-reveal>
          <div className="border-grad rounded-3xl p-12 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-400/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-400/20 to-transparent" />

            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center mx-auto mb-6 shadow-[0_0_24px_rgba(139,92,246,0.5)]">
              <Sparkles className="w-7 h-7 text-white" />
            </div>

            <h2 className="sf-font text-3xl sm:text-4xl font-black text-white mb-4 tracking-tight">
              Prêt à te démarquer ?
            </h2>
            <p className="text-white/50 mb-8 max-w-lg mx-auto">
              Rejoins les professionnels qui utilisent SnapFolioo pour impressionner recruteurs et clients.
            </p>

            <button onClick={onGetStarted} className="sf-font btn-glow group inline-flex items-center gap-2.5 px-8 py-4 rounded-xl font-semibold text-white text-base">
              <span>Créer mon profil gratuitement</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <p className="mt-4 text-sm text-white/30">Sans carte bancaire · Gratuit pour toujours</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/8 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="sf-font flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white">SnapFolioo</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6">
              {['Portfolio', 'CV', 'Bannière', 'À propos', 'Contact'].map(link => (
                <a key={link} href="#features" className="text-sm text-white/40 hover:text-white transition-colors">{link}</a>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <a href="/privacy" className="text-xs text-white/30 hover:text-white/60 transition-colors">Confidentialité</a>
              <a href="/terms" className="text-xs text-white/30 hover:text-white/60 transition-colors">CGU</a>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-white/5 text-center">
            <p className="text-xs text-white/25">© {new Date().getFullYear()} SnapFolioo. Tous droits réservés.</p>
          </div>
        </div>
      </footer>

      {/* Scroll reveal init */}
      <script dangerouslySetInnerHTML={{ __html: `
        (function() {
          const obs = new IntersectionObserver(entries => {
            entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
          }, { threshold: 0.1 });
          document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
        })();
      `}} />
    </div>
  );
}
