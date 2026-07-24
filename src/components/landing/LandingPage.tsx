import { useState, useEffect } from 'react';
import { SEO } from '../common/SEO';
import { useLanguage } from '../../contexts/LanguageContext';
import { useDarkMode } from '../../hooks/useDarkMode';
import { Logo } from '../ui/Logo';
import {
  ArrowRight,
  Globe,
  ChevronDown,
  FileText,
  Briefcase,
  Image,
  Check,
  Zap,
  Shield,
  Star,
  Sun,
  Moon,
} from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

const copy = {
  fr: {
    badge: 'Portfolio · CV · Bannière LinkedIn',
    headline1: 'Ta présence pro',
    headline2: 'en quelques clics.',
    sub: 'Crée ton portfolio, CV et bannière LinkedIn avec des templates pro. Pas de code. Résultat immédiat.',
    cta1: 'Créer gratuitement',
    cta2: 'Voir les fonctionnalités',
    trust: ['100% Gratuit', 'Sans carte bancaire', '+15 Templates', 'Export PDF'],
    featuresTitle: 'Fonctionnalités',
    featuresHeadline: 'Tout ce dont tu as besoin',
    featuresSub: 'Trois outils, une seule plateforme. Crée en minutes ce qui prend normalement des heures.',
    howTitle: 'Comment ça marche',
    howHeadline: 'Prêt en 3 étapes',
    steps: [
      { n: '01', title: 'Inscris-toi', desc: 'Crée ton compte avec Google en 10 secondes. Zéro formulaire.' },
      { n: '02', title: 'Personnalise', desc: 'Choisis un template, ajoute tes infos. Notre éditeur est intuitif.' },
      { n: '03', title: 'Publie & Partage', desc: 'Un clic pour publier. Un lien à partager partout.' },
    ],
    cards: [
      { label: 'Portfolio', tag: 'Le plus populaire', desc: 'Présente tes projets avec des designs époustouflants. Partage ton URL unique.', items: ['15+ templates', 'URL personnalisée', 'Galerie projets'] },
      { label: 'CV', tag: 'Export PDF', desc: 'Génère un CV professionnel en minutes. Format ATS-friendly.', items: ['Templates modernes', 'Export PDF haute qualité', 'Multi-langue'] },
      { label: 'Bannière LinkedIn', tag: 'Stand out', desc: 'Crée une bannière LinkedIn qui attire les recruteurs et les clients.', items: ['Dimensions parfaites', 'Texte personnalisé', 'Export PNG'] },
    ],
    ctaHeadline: 'Prêt à te démarquer ?',
    ctaSub: 'Rejoins les professionnels qui utilisent SnapFolioo pour impressionner recruteurs et clients.',
    ctaBtn: 'Créer mon profil gratuitement',
    ctaNote: 'Sans carte bancaire · Gratuit pour toujours',
    login: 'Connexion',
    start: 'Commencer',
    privacy: 'Confidentialité',
    terms: 'CGU',
    footerLinks: ['Portfolio', 'CV', 'Bannière', 'À propos', 'Contact'],
  },
  en: {
    badge: 'Portfolio · Resume · LinkedIn Banner',
    headline1: 'Your professional presence',
    headline2: 'in just a few clicks.',
    sub: 'Build your portfolio, resume and LinkedIn banner with pro templates. No code. Instant results.',
    cta1: 'Create for free',
    cta2: 'See features',
    trust: ['100% Free', 'No credit card', '+15 Templates', 'PDF Export'],
    featuresTitle: 'Features',
    featuresHeadline: 'Everything you need',
    featuresSub: 'Three tools, one platform. Build in minutes what normally takes hours.',
    howTitle: 'How it works',
    howHeadline: 'Ready in 3 steps',
    steps: [
      { n: '01', title: 'Sign up', desc: 'Create your account with Google in 10 seconds. Zero forms.' },
      { n: '02', title: 'Customize', desc: 'Pick a template, add your info. Our editor is intuitive.' },
      { n: '03', title: 'Publish & Share', desc: 'One click to publish. One link to share everywhere.' },
    ],
    cards: [
      { label: 'Portfolio', tag: 'Most popular', desc: 'Showcase your projects with stunning designs. Share your unique URL.', items: ['15+ templates', 'Custom URL', 'Project gallery'] },
      { label: 'Resume', tag: 'PDF Export', desc: 'Generate a professional resume in minutes. ATS-friendly format.', items: ['Modern templates', 'High-quality PDF export', 'Multi-language'] },
      { label: 'LinkedIn Banner', tag: 'Stand out', desc: 'Create a LinkedIn banner that attracts recruiters and clients.', items: ['Perfect dimensions', 'Custom text', 'PNG export'] },
    ],
    ctaHeadline: 'Ready to stand out?',
    ctaSub: 'Join professionals using SnapFolioo to impress recruiters and clients.',
    ctaBtn: 'Create my free profile',
    ctaNote: 'No credit card · Free forever',
    login: 'Login',
    start: 'Get started',
    privacy: 'Privacy',
    terms: 'Terms',
    footerLinks: ['Portfolio', 'Resume', 'Banner', 'About', 'Contact'],
  },
} as const;

const cardIcons = [Briefcase, FileText, Image];

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const { language, setLanguage } = useLanguage();
  const { isDark, toggle } = useDarkMode();
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [visible, setVisible] = useState(false);

  const T = copy[language];

  // dark/light CSS vars injected at root so all inline styles respond
  const d = isDark;

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); obs.unobserve(e.target); }
      }),
      { threshold: 0.08 }
    );
    document.querySelectorAll('[data-reveal]').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // Palette tokens — swapped based on isDark
  const bg       = d ? '#030a18' : '#f0f7ff';
  const bgCard   = d ? '#070e1f' : '#ffffff';
  const bgNav    = d ? 'rgba(3,10,24,0.92)' : 'rgba(240,247,255,0.92)';
  const textMain = d ? '#ffffff' : '#0c1a3a';
  const textMute = d ? 'rgba(255,255,255,0.45)' : 'rgba(12,26,58,0.50)';
  const textDim  = d ? 'rgba(255,255,255,0.28)' : 'rgba(12,26,58,0.30)';
  const gradText = d
    ? 'linear-gradient(120deg,#ffffff 0%,#93c5fd 40%,#3b82f6 100%)'
    : 'linear-gradient(120deg,#1d4ed8 0%,#2563eb 50%,#3b82f6 100%)';
  const borderNav= d ? '1px solid rgba(59,130,246,0.10)' : '1px solid rgba(29,78,216,0.10)';
  const cardBorder = d
    ? 'linear-gradient(#070e1f,#070e1f) padding-box, linear-gradient(135deg,rgba(59,130,246,0.35) 0%,rgba(29,78,216,0.15) 100%) border-box'
    : 'linear-gradient(#fff,#fff) padding-box, linear-gradient(135deg,rgba(59,130,246,0.30) 0%,rgba(29,78,216,0.12) 100%) border-box';
  const badgeBg  = d ? 'rgba(37,99,235,0.10)' : 'rgba(37,99,235,0.07)';
  const badgeBdr = d ? '1px solid rgba(59,130,246,0.20)' : '1px solid rgba(37,99,235,0.18)';
  const meshBg   = d
    ? 'radial-gradient(ellipse 80% 50% at 20% 10%,rgba(29,78,216,0.12) 0%,transparent 60%), radial-gradient(ellipse 60% 40% at 80% 80%,rgba(37,99,235,0.08) 0%,transparent 60%)'
    : 'radial-gradient(ellipse 80% 50% at 20% 10%,rgba(37,99,235,0.06) 0%,transparent 60%), radial-gradient(ellipse 60% 40% at 80% 80%,rgba(59,130,246,0.04) 0%,transparent 60%)';
  const gridBg   = d
    ? 'linear-gradient(rgba(59,130,246,0.035) 1px,transparent 1px), linear-gradient(90deg,rgba(59,130,246,0.035) 1px,transparent 1px)'
    : 'linear-gradient(rgba(37,99,235,0.06) 1px,transparent 1px), linear-gradient(90deg,rgba(37,99,235,0.06) 1px,transparent 1px)';
  const btnSecBg  = d ? 'rgba(255,255,255,0.03)' : 'rgba(12,26,58,0.04)';
  const btnSecBdr = d ? '1px solid rgba(255,255,255,0.10)' : '1px solid rgba(12,26,58,0.10)';
  const stepBg    = d ? 'rgba(29,78,216,0.12)' : 'rgba(37,99,235,0.07)';
  const stepBdr   = d ? '1px solid rgba(59,130,246,0.18)' : '1px solid rgba(37,99,235,0.15)';
  const dividerBg = d
    ? 'linear-gradient(90deg,transparent,rgba(59,130,246,0.18),transparent)'
    : 'linear-gradient(90deg,transparent,rgba(37,99,235,0.18),transparent)';
  const shadowHover = d
    ? '0 16px 48px rgba(0,0,0,0.40),0 4px 16px rgba(37,99,235,0.12)'
    : '0 16px 48px rgba(12,26,58,0.10),0 4px 16px rgba(37,99,235,0.10)';

  return (
    <div style={{ backgroundColor: bg, color: textMain, fontFamily: "'Inter', system-ui, sans-serif" }} className="min-h-screen overflow-x-hidden transition-colors duration-300">
      <SEO
        title="SnapFolioo — Créez votre Portfolio, CV et Bannière LinkedIn"
        description="SnapFolioo vous permet de créer facilement des portfolios professionnels, des CVs personnalisés et des bannières LinkedIn percutantes."
        url="https://snapfolioo.com"
      />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Inter:wght@400;500;600&display=swap');
        .sf-display { font-family:'Syne',system-ui,sans-serif; }

        .sf-btn-primary {
          background:linear-gradient(135deg,#1d4ed8 0%,#2563eb 60%,#3b82f6 100%);
          box-shadow:0 0 0 1px rgba(59,130,246,0.25),0 4px 24px rgba(37,99,235,0.40),inset 0 1px 0 rgba(255,255,255,0.10);
          transition:box-shadow 0.2s,transform 0.2s;
          color:#fff;
        }
        .sf-btn-primary:hover {
          box-shadow:0 0 0 1px rgba(59,130,246,0.45),0 8px 36px rgba(37,99,235,0.55),inset 0 1px 0 rgba(255,255,255,0.15);
          transform:translateY(-1px);
        }

        .sf-card { transition:transform 0.25s,box-shadow 0.25s; }
        .sf-card:hover { transform:translateY(-3px); }

        .sf-card-line::before {
          content:'';position:absolute;top:0;left:0;right:0;height:1px;
          background:linear-gradient(90deg,transparent,rgba(59,130,246,0.5),transparent);
        }

        [data-reveal] {
          opacity:0;transform:translateY(18px);
          transition:opacity 0.6s cubic-bezier(0.16,1,0.3,1),transform 0.6s cubic-bezier(0.16,1,0.3,1);
        }
        [data-reveal].is-visible { opacity:1;transform:translateY(0); }

        .sf-entry {
          opacity:0;transform:translateY(18px);
          transition:opacity 0.6s cubic-bezier(0.16,1,0.3,1),transform 0.6s cubic-bezier(0.16,1,0.3,1);
        }
        .sf-entry.show { opacity:1;transform:translateY(0); }

        .sf-connector { background:linear-gradient(90deg,rgba(59,130,246,0.35),transparent); }

        .sf-cta-glow {
          box-shadow:0 0 24px rgba(37,99,235,0.45);
        }
      `}</style>

      {/* ── MINIMAL HEADER (pas de nav bar complète) ────────── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{ borderBottom: borderNav, backdropFilter: 'blur(20px) saturate(180%)', backgroundColor: bgNav }}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between h-14">

            {/* Logo seul */}
            <div className="flex items-center gap-2">
              <Logo size={28} withBackground />
              <span className="sf-display text-sm font-bold" style={{ color: textMain }}>SnapFolioo</span>
            </div>

            {/* Actions droite seulement */}
            <div className="flex items-center gap-1.5">

              {/* Dark mode toggle */}
              <button
                onClick={toggle}
                className="p-2 rounded-lg transition-colors"
                style={{ color: textMute }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = d ? 'rgba(255,255,255,0.06)' : 'rgba(12,26,58,0.06)')}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
                aria-label="Toggle dark mode"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* Language switcher */}
              <div className="relative">
                <button
                  onClick={() => setShowLangMenu(!showLangMenu)}
                  className="flex items-center gap-1 px-2.5 py-1.5 text-xs rounded-lg transition-colors"
                  style={{ color: textMute }}
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = d ? 'rgba(255,255,255,0.06)' : 'rgba(12,26,58,0.06)')}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>{language.toUpperCase()}</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
                {showLangMenu && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowLangMenu(false)} />
                    <div
                      className="absolute right-0 mt-1.5 w-28 rounded-xl shadow-2xl z-50 py-1 overflow-hidden"
                      style={{ backgroundColor: bgCard, border: badgeBdr }}
                    >
                      {(['fr', 'en'] as const).map(lang => (
                        <button
                          key={lang}
                          onClick={() => { setLanguage(lang); setShowLangMenu(false); }}
                          className="w-full text-left px-4 py-2 text-xs transition-colors"
                          style={{ color: language === lang ? '#3b82f6' : textMute, fontWeight: language === lang ? '600' : '400' }}
                          onMouseEnter={e => (e.currentTarget.style.backgroundColor = d ? 'rgba(255,255,255,0.05)' : 'rgba(12,26,58,0.05)')}
                          onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
                        >
                          {lang === 'fr' ? 'Français' : 'English'}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              <button
                onClick={onGetStarted}
                className="hidden sm:block text-xs px-3 py-1.5 rounded-lg transition-colors"
                style={{ color: textMute }}
                onMouseEnter={e => (e.currentTarget.style.color = textMain)}
                onMouseLeave={e => (e.currentTarget.style.color = textMute)}
              >
                {T.login}
              </button>

              <button onClick={onGetStarted} className="sf-display sf-btn-primary px-4 py-1.5 text-xs font-semibold rounded-xl">
                {T.start}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── HERO ────────────────────────────────────────────── */}
      <section
        className="relative min-h-[88vh] flex items-center justify-center pt-14 pb-10 px-5 sm:px-8"
        style={{
          background: `${meshBg}, ${bg}`,
          backgroundImage: `${meshBg}, ${gridBg}`,
          backgroundSize: 'auto, 64px 64px',
        }}
      >
        <div className="relative z-10 max-w-4xl mx-auto text-center">

          {/* Badge */}
          <div
            className={`sf-entry ${visible ? 'show' : ''} inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium mb-6`}
            style={{ background: badgeBg, border: badgeBdr, color: '#3b82f6', transitionDelay: '0ms' }}
          >
            {T.badge}
          </div>

          {/* Headline */}
          <h1
            className={`sf-display sf-entry ${visible ? 'show' : ''} text-5xl sm:text-6xl lg:text-[70px] font-extrabold tracking-tight leading-[1.06] mb-5`}
            style={{ transitionDelay: '80ms', color: textMain }}
          >
            {T.headline1}
            <br />
            <span style={{ backgroundImage: gradText, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              {T.headline2}
            </span>
          </h1>

          {/* Subline */}
          <p
            className={`sf-entry ${visible ? 'show' : ''} text-base sm:text-lg max-w-xl mx-auto mb-8 leading-relaxed`}
            style={{ color: textMute, transitionDelay: '160ms' }}
          >
            {T.sub}
          </p>

          {/* CTAs */}
          <div className={`sf-entry ${visible ? 'show' : ''} flex flex-col sm:flex-row items-center justify-center gap-3 mb-10`} style={{ transitionDelay: '240ms' }}>
            <button onClick={onGetStarted} className="sf-display sf-btn-primary group w-full sm:w-auto px-7 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 text-sm">
              {T.cta1}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <a
              href="#features"
              className="w-full sm:w-auto px-7 py-3 rounded-xl font-medium text-center text-sm transition-colors"
              style={{ background: btnSecBg, border: btnSecBdr, color: textMute }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = textMain; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = textMute; }}
            >
              {T.cta2}
            </a>
          </div>

          {/* Trust */}
          <div
            className={`sf-entry ${visible ? 'show' : ''} flex flex-wrap items-center justify-center gap-5 text-xs`}
            style={{ color: textDim, transitionDelay: '320ms' }}
          >
            {[
              { Icon: Zap,    label: T.trust[0] },
              { Icon: Shield, label: T.trust[1] },
              { Icon: Star,   label: T.trust[2] },
              { Icon: Check,  label: T.trust[3] },
            ].map(({ Icon, label }) => (
              <span key={label} className="flex items-center gap-1.5">
                <Icon className="w-3.5 h-3.5" style={{ color: '#3b82f6' }} />
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
          style={{ background: `linear-gradient(to top, ${bg}, transparent)` }}
        />
      </section>

      {/* ── FEATURES ────────────────────────────────────────── */}
      <section id="features" className="py-14 px-5 sm:px-8">
        <div className="max-w-5xl mx-auto">

          <div className="text-center mb-10" data-reveal>
            <div
              className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest mb-3"
              style={{ background: badgeBg, border: badgeBdr, color: '#3b82f6' }}
            >
              {T.featuresTitle}
            </div>
            <h2 className="sf-display text-3xl sm:text-4xl font-bold mb-3 tracking-tight" style={{ color: textMain }}>
              {T.featuresHeadline}
            </h2>
            <p className="text-sm max-w-md mx-auto leading-relaxed" style={{ color: textMute }}>
              {T.featuresSub}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {T.cards.map((card, i) => {
              const Icon = cardIcons[i];
              const gradients = ['from-blue-700 to-blue-500', 'from-blue-500 to-blue-400', 'from-blue-800 to-blue-600'];
              const glows = ['rgba(37,99,235,0.35)', 'rgba(59,130,246,0.30)', 'rgba(29,78,216,0.35)'];
              return (
                <div
                  key={card.label}
                  className="sf-card sf-card-line relative rounded-2xl p-6 overflow-hidden"
                  data-reveal
                  style={{
                    background: cardBorder,
                    border: '1px solid transparent',
                    transitionDelay: `${i * 70}ms`,
                    '--sf-hover-shadow': shadowHover,
                  } as React.CSSProperties}
                  onMouseEnter={e => (e.currentTarget.style.boxShadow = shadowHover)}
                  onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
                >
                  <div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradients[i]} flex items-center justify-center mb-4`}
                    style={{ boxShadow: `0 4px 14px ${glows[i]}` }}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>

                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="sf-display text-base font-bold" style={{ color: textMain }}>{card.label}</h3>
                    <span
                      className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                      style={{ background: badgeBg, border: badgeBdr, color: textMute }}
                    >{card.tag}</span>
                  </div>

                  <p className="text-sm mb-4 leading-relaxed" style={{ color: textMute }}>{card.desc}</p>

                  <ul className="space-y-1.5">
                    {card.items.map(item => (
                      <li key={item} className="flex items-center gap-2 text-xs" style={{ color: textMute }}>
                        <div className={`w-3.5 h-3.5 rounded-full bg-gradient-to-br ${gradients[i]} flex items-center justify-center flex-shrink-0`}>
                          <Check className="w-2 h-2 text-white" />
                        </div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ────────────────────────────────────── */}
      <section className="py-14 px-5 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10" data-reveal>
            <div
              className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest mb-3"
              style={{ background: badgeBg, border: badgeBdr, color: '#3b82f6' }}
            >
              {T.howTitle}
            </div>
            <h2 className="sf-display text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: textMain }}>
              {T.howHeadline}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {T.steps.map((step, i) => (
              <div key={step.n} className="text-center relative" data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="relative inline-flex items-center justify-center mb-5">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{ background: stepBg, border: stepBdr }}
                  >
                    <span className="sf-display text-base font-extrabold" style={{ color: '#3b82f6' }}>{step.n}</span>
                  </div>
                  {i < 2 && (
                    <div className="hidden md:block absolute left-full top-1/2 -translate-y-1/2 ml-3 h-px sf-connector" style={{ width: 'calc(100vw / 3 - 48px - 1.5rem)' }} />
                  )}
                </div>
                <h3 className="sf-display text-base font-bold mb-1.5" style={{ color: textMain }}>{step.title}</h3>
                <p className="text-sm leading-relaxed max-w-[220px] mx-auto" style={{ color: textMute }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ───────────────────────────────────────── */}
      <section className="py-14 px-5 sm:px-8">
        <div className="max-w-xl mx-auto text-center" data-reveal>
          <div
            className="sf-card-line relative rounded-3xl p-10 overflow-hidden"
            style={{ background: cardBorder, border: '1px solid transparent' }}
          >
            <div
              className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center mx-auto mb-5 sf-cta-glow"
            >
              <Logo size={22} />
            </div>

            <h2 className="sf-display text-3xl font-extrabold mb-3 tracking-tight" style={{ color: textMain }}>
              {T.ctaHeadline}
            </h2>
            <p className="text-sm mb-7 max-w-sm mx-auto leading-relaxed" style={{ color: textMute }}>
              {T.ctaSub}
            </p>

            <button onClick={onGetStarted} className="sf-display sf-btn-primary group inline-flex items-center gap-2 px-7 py-3 rounded-xl font-semibold text-sm">
              {T.ctaBtn}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>

            <p className="mt-4 text-xs" style={{ color: textDim }}>{T.ctaNote}</p>
          </div>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────── */}
      <footer className="px-5 sm:px-8 pb-8 pt-2">
        <div className="h-px mb-8" style={{ background: dividerBg }} />
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-5">

            <div className="flex items-center gap-2">
              <Logo size={24} withBackground />
              <span className="sf-display text-sm font-bold" style={{ color: textMain }}>SnapFolioo</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-5">
              {T.footerLinks.map(link => (
                <a
                  key={link}
                  href="#features"
                  className="text-xs transition-colors"
                  style={{ color: textDim }}
                  onMouseEnter={e => (e.currentTarget.style.color = textMute)}
                  onMouseLeave={e => (e.currentTarget.style.color = textDim)}
                >
                  {link}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <a href="/privacy" className="text-xs transition-colors" style={{ color: textDim }}>{T.privacy}</a>
              <a href="/terms" className="text-xs transition-colors" style={{ color: textDim }}>{T.terms}</a>
            </div>
          </div>

          <p className="text-center text-[11px] mt-5" style={{ color: textDim }}>
            © {new Date().getFullYear()} SnapFolioo. Tous droits réservés.
          </p>
        </div>
      </footer>
    </div>
  );
}
