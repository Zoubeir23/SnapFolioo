import React, { useState, useEffect, useRef } from 'react';
import {
  FileText, Zap, Download, Star, Check, X, ChevronDown,
  ArrowRight, Sparkles, Award, TrendingUp, Users, Shield,
  Palette, Globe, Lock, BarChart2, Linkedin, Layout
} from 'lucide-react';

// ─── Intersection Observer Hook ───────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ─── Animated Counter ─────────────────────────────────────────────────────────
function Counter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView();
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(start);
    }, 20);
    return () => clearInterval(timer);
  }, [inView, target]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

// ─── FAQ Item ─────────────────────────────────────────────────────────────────
function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-white/10 rounded-2xl overflow-hidden bg-white/5 backdrop-blur-sm transition-all duration-300">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
      >
        <span className="font-semibold text-white text-sm sm:text-base">{q}</span>
        <ChevronDown className={`w-5 h-5 text-indigo-400 flex-shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-48' : 'max-h-0'}`}>
        <p className="px-6 pb-5 text-gray-400 text-sm leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

// ─── Animated Section Wrapper ─────────────────────────────────────────────────
function FadeIn({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// ─── CV Mock Preview ──────────────────────────────────────────────────────────
function CVMockModern({ accent = '#6366f1' }: { accent?: string }) {
  return (
    <div className="bg-white rounded-xl shadow-2xl overflow-hidden text-xs w-full">
      {/* Header */}
      <div style={{ background: `linear-gradient(135deg, ${accent}, #06b6d4)` }} className="p-4 text-white">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/30 flex items-center justify-center font-bold text-sm">AM</div>
          <div>
            <div className="font-bold text-sm">Aminata Mbaye</div>
            <div className="text-white/80 text-xs">Product Designer Senior</div>
          </div>
        </div>
        <div className="flex gap-3 mt-2 text-white/70 text-xs">
          <span>Dakar, Sénégal</span>
          <span>•</span>
          <span>aminata@email.com</span>
        </div>
      </div>
      {/* Body */}
      <div className="p-3 space-y-2">
        <div>
          <div className="text-xs font-bold text-gray-700 uppercase tracking-wide mb-1">Expérience</div>
          <div className="space-y-1">
            <div><span className="font-semibold text-gray-800 text-xs">Lead Designer</span> <span className="text-gray-400">· OrangeDTSI</span></div>
            <div className="text-gray-400 text-xs">2022 – présent</div>
          </div>
        </div>
        <div>
          <div className="text-xs font-bold text-gray-700 uppercase tracking-wide mb-1">Compétences</div>
          <div className="flex flex-wrap gap-1">
            {['Figma','UX Research','Prototyping'].map(s => (
              <span key={s} style={{ background: `${accent}22`, color: accent }} className="px-2 py-0.5 rounded-full text-xs font-medium">{s}</span>
            ))}
          </div>
        </div>
        <div>
          <div className="text-xs font-bold text-gray-700 uppercase tracking-wide mb-1">Formation</div>
          <div className="text-gray-700 text-xs">Master Design, ESMT Dakar · 2020</div>
        </div>
      </div>
    </div>
  );
}

function CVMockBoring() {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden text-xs w-full border border-gray-200">
      <div className="p-4 border-b border-gray-200">
        <div className="font-bold text-gray-900 text-sm">Prénom Nom</div>
        <div className="text-gray-500 text-xs">email@email.com | 77 000 00 00</div>
      </div>
      <div className="p-3 space-y-2">
        <div className="font-bold text-gray-700 text-xs underline">EXPERIENCE PROFESSIONNELLE</div>
        <div className="text-gray-600 text-xs">• Poste - Entreprise (2020-2023)</div>
        <div className="text-gray-600 text-xs">• Mission 1 bla bla bla bla</div>
        <div className="text-gray-600 text-xs">• Mission 2 bla bla bla bla</div>
        <div className="font-bold text-gray-700 text-xs underline mt-2">FORMATION</div>
        <div className="text-gray-600 text-xs">Diplôme - Université (2018-2020)</div>
        <div className="font-bold text-gray-700 text-xs underline mt-2">COMPÉTENCES</div>
        <div className="text-gray-600 text-xs">Word, Excel, PowerPoint, Communication</div>
      </div>
    </div>
  );
}

// ─── Template Card ────────────────────────────────────────────────────────────
const TEMPLATES = [
  { name: 'Minimal', color: '#6366f1', badge: 'Populaire', desc: 'Épuré & professionnel' },
  { name: 'Modern', color: '#8b5cf6', badge: 'Tendance', desc: 'Contemporain & créatif' },
  { name: 'Executive', color: '#0891b2', badge: 'Premium', desc: 'Senior & leadership' },
  { name: 'Creative', color: '#ec4899', badge: 'Créatif', desc: 'Unique & mémorable' },
  { name: 'Classic', color: '#059669', badge: '', desc: 'Intemporel & sobre' },
  { name: 'Elegant', color: '#d97706', badge: 'Nouveau', desc: 'Raffiné & distingué' },
];

function TemplateCard({ t, i }: { t: typeof TEMPLATES[0]; i: number }) {
  const [hovered, setHovered] = useState(false);
  return (
    <FadeIn delay={i * 80}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="group relative cursor-pointer rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
        style={{ boxShadow: hovered ? `0 20px 60px ${t.color}40` : '0 4px 20px rgba(0,0,0,0.3)' }}
      >
        {/* Template preview */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-4 aspect-[3/4] flex flex-col gap-2">
          {/* Top bar */}
          <div className="h-6 rounded-md" style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}88)` }} />
          {/* Lines */}
          <div className="flex gap-2">
            <div className="w-8 h-8 rounded-full flex-shrink-0" style={{ background: `${t.color}44` }} />
            <div className="flex-1 space-y-1">
              <div className="h-2 rounded bg-white/20 w-3/4" />
              <div className="h-1.5 rounded bg-white/10 w-1/2" />
            </div>
          </div>
          {[90, 70, 80, 60].map((w, j) => (
            <div key={j} className="h-1.5 rounded" style={{ background: `${t.color}${j % 2 === 0 ? '33' : '22'}`, width: `${w}%` }} />
          ))}
          <div className="flex gap-1 mt-1">
            {['●●●●', '●●●○', '●●○○'].map((d, j) => (
              <div key={j} className="flex-1 h-4 rounded" style={{ background: `${t.color}${j === 0 ? '44' : '22'}` }} />
            ))}
          </div>
          {[75, 55, 65].map((w, j) => (
            <div key={j} className="h-1.5 rounded bg-white/10" style={{ width: `${w}%` }} />
          ))}
        </div>
        {/* Overlay on hover */}
        <div className={`absolute inset-0 flex flex-col items-center justify-center gap-3 transition-all duration-300 ${hovered ? 'opacity-100' : 'opacity-0'}`}
          style={{ background: `linear-gradient(135deg, ${t.color}ee, ${t.color}cc)` }}>
          <span className="text-white font-bold text-lg">{t.name}</span>
          <span className="text-white/80 text-xs">{t.desc}</span>
          <span className="bg-white text-xs font-bold px-4 py-2 rounded-full mt-1" style={{ color: t.color }}>
            Utiliser ce template →
          </span>
        </div>
        {/* Badge */}
        {t.badge && (
          <div className="absolute top-3 right-3 text-xs font-bold px-2.5 py-1 rounded-full text-white"
            style={{ background: t.color }}>
            {t.badge}
          </div>
        )}
        {/* Name */}
        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
          <span className="text-white font-semibold text-sm">{t.name}</span>
        </div>
      </div>
    </FadeIn>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function CVBrandingLandingPage() {
  const [activeTab, setActiveTab] = useState<'cv' | 'branding'>('cv');

  const stats = [
    { icon: Users, value: 10000, suffix: '+', label: 'CVs créés' },
    { icon: TrendingUp, value: 95, suffix: '%', label: 'Taux d\'entretiens' },
    { icon: Layout, value: 7, suffix: '', label: 'Templates pro' },
    { icon: Zap, value: 1, suffix: ' clic', label: 'Export PDF' },
  ];

  const features = [
    {
      icon: FileText,
      color: '#6366f1',
      title: 'CV Builder Pro',
      desc: '7 templates ATS-optimisés conçus par des recruteurs. Tes infos, notre mise en page — résultat garanti.',
      items: ['7 templates professionnels', 'Compatible ATS (logiciels RH)', 'Sections personnalisables', 'Export PDF haute définition'],
    },
    {
      icon: Sparkles,
      color: '#8b5cf6',
      title: 'Personal Branding',
      desc: 'Construis une identité professionnelle cohérente sur tous tes canaux : LinkedIn, portfolio, email.',
      items: ['Bannière LinkedIn sur-mesure', 'Photo de profil optimisée', 'Palette de couleurs personnelle', 'Kit identité complète'],
    },
    {
      icon: Download,
      color: '#06b6d4',
      title: 'Export & Partage',
      desc: 'Un lien, une commande — ton CV est en ligne et prêt à être partagé en quelques secondes.',
      items: ['PDF HD téléchargeable', 'Lien de partage unique', 'Vue en ligne responsive', 'Suivi des consultations'],
    },
  ];

  const comparison = [
    { feature: 'Templates pro design', us: true, word: false, canva: true },
    { feature: 'Optimisation ATS', us: true, word: false, canva: false },
    { feature: 'Export PDF 1 clic', us: true, word: true, canva: true },
    { feature: 'Bannière LinkedIn', us: true, word: false, canva: true },
    { feature: 'Lien de partage live', us: true, word: false, canva: false },
    { feature: 'Suivi des vues', us: true, word: false, canva: false },
    { feature: 'CV + Portfolio intégrés', us: true, word: false, canva: false },
    { feature: 'Gratuit', us: true, word: true, canva: false },
  ];

  const testimonials = [
    {
      name: 'Ousmane Diallo',
      role: 'Développeur Full-Stack',
      company: 'Dakar Tech Hub',
      avatar: 'OD',
      color: '#6366f1',
      quote: 'En 20 minutes, j\'avais un CV qui en imposait vraiment. J\'ai décroché un entretien chez Orange dans la semaine. SnapFolioo, c\'est de la magie.',
      stars: 5,
    },
    {
      name: 'Fatou Sène',
      role: 'Responsable Marketing',
      company: 'Wave Africa',
      avatar: 'FS',
      color: '#8b5cf6',
      quote: 'Le personal branding a tout changé. Ma bannière LinkedIn + mon CV assorti — les recruteurs remarquent immédiatement la cohérence professionnelle.',
      stars: 5,
    },
    {
      name: 'Ibrahima Kouyaté',
      role: 'Architecte Data',
      company: 'Sonatel Digital',
      avatar: 'IK',
      color: '#06b6d4',
      quote: 'J\'utilisais Word depuis 10 ans. Le passage à SnapFolioo a pris 30 minutes et mon nouveau CV est 10x mieux. Je me demande pourquoi j\'ai attendu.',
      stars: 5,
    },
  ];

  const faqs = [
    {
      q: 'Est-ce vraiment gratuit ?',
      a: 'Oui, SnapFolioo est 100% gratuit. Tu crées ton CV, tu l\'exporte en PDF et tu le partages sans payer un centime. Aucune carte bancaire requise.',
    },
    {
      q: 'Qu\'est-ce qu\'un CV optimisé ATS ?',
      a: 'L\'ATS (Applicant Tracking System) est le logiciel utilisé par 75% des recruteurs pour filtrer les CVs avant lecture humaine. Nos templates sont structurés pour passer ce filtre et atteindre le bureau du recruteur.',
    },
    {
      q: 'Puis-je modifier mon CV après l\'avoir créé ?',
      a: 'Absolument. Ton CV est sauvegardé dans ton compte. Tu peux le modifier à tout moment, changer de template, mettre à jour tes expériences et re-exporter en PDF.',
    },
    {
      q: 'Combien de temps ça prend ?',
      a: 'La plupart des utilisateurs créent leur premier CV en moins de 15 minutes. Tu remplis tes informations, tu choisis un template, et tu exportes. C\'est tout.',
    },
    {
      q: 'Mon CV sera-t-il unique ou comme les autres ?',
      a: '7 templates distincts, 6 palettes de couleurs, et des sections personnalisables : ton CV sera unique. Et si tu veux vraiment te démarquer, active le personal branding pour une identité visuelle complète.',
    },
  ];

  const steps = [
    { n: '01', icon: FileText, title: 'Remplis tes infos', desc: 'Saisis ton expérience, ta formation, tes compétences. Notre éditeur intelligent te guide étape par étape.', color: '#6366f1' },
    { n: '02', icon: Palette, title: 'Choisis ton template', desc: '7 templates conçus par des pros. Trouve celui qui correspond à ton secteur et à ta personnalité.', color: '#8b5cf6' },
    { n: '03', icon: Download, title: 'Exporte et partage', desc: 'PDF haute définition en 1 clic. Ou partage un lien live que les recruteurs peuvent consulter directement.', color: '#06b6d4' },
  ];

  return (
    <div className="min-h-screen bg-[#080B14] text-white overflow-x-hidden" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* ── Global gradient orbs (background atmosphere) ── */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden>
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl" style={{ background: 'radial-gradient(circle, #6366f1, transparent)' }} />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full opacity-15 blur-3xl" style={{ background: 'radial-gradient(circle, #8b5cf6, transparent)' }} />
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 rounded-full opacity-10 blur-3xl" style={{ background: 'radial-gradient(circle, #06b6d4, transparent)' }} />
      </div>

      {/* ════════════════════════════════════════════════════════ HERO ═══ */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-20 pb-16">
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.04]" aria-hidden
          style={{ backgroundImage: 'linear-gradient(#6366f1 1px, transparent 1px), linear-gradient(90deg, #6366f1 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          {/* Pill badge */}
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/30 rounded-full px-4 py-2 mb-8 text-indigo-300 text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            CV Builder & Personal Branding
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black leading-tight tracking-tight mb-6">
            <span className="block text-white">Ton CV est ignoré</span>
            <span className="block" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              en 6 secondes.
            </span>
            <span className="block text-white text-3xl sm:text-4xl md:text-5xl font-bold mt-2">On va changer ça.</span>
          </h1>

          <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Des CVs professionnels qui passent les filtres ATS, frappent les recruteurs, et racontent ton histoire — en moins de 15 minutes.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a href="/dashboard" className="group flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold text-white text-base transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 8px 32px #6366f140' }}>
              Créer mon CV gratuitement
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#templates" className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold border border-white/20 text-white text-base transition-all duration-300 hover:bg-white/5 hover:border-white/40">
              Voir les templates
              <Layout className="w-5 h-5" />
            </a>
          </div>

          {/* CV preview split */}
          <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto">
            <div className="space-y-2">
              <div className="flex items-center gap-2 justify-center">
                <X className="w-4 h-4 text-red-400" />
                <span className="text-xs text-red-400 font-semibold">Avant SnapFolioo</span>
              </div>
              <div className="opacity-70 scale-95 transition-transform hover:scale-100">
                <CVMockBoring />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 justify-center">
                <Check className="w-4 h-4 text-emerald-400" />
                <span className="text-xs text-emerald-400 font-semibold">Avec SnapFolioo</span>
              </div>
              <div className="transition-transform hover:scale-105" style={{ filter: 'drop-shadow(0 8px 24px #6366f150)' }}>
                <CVMockModern />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 text-xs animate-bounce">
          <span>Découvrir</span>
          <ChevronDown className="w-4 h-4" />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════ STATS BAR ═══ */}
      <section className="border-y border-white/10 bg-white/[0.02] backdrop-blur-sm py-12 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(({ icon: Icon, value, suffix, label }, i) => (
            <FadeIn key={i} delay={i * 100}>
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #6366f120, #8b5cf620)' }}>
                    <Icon className="w-5 h-5 text-indigo-400" />
                  </div>
                </div>
                <div className="text-3xl font-black text-white mb-1">
                  <Counter target={value} suffix={suffix} />
                </div>
                <div className="text-gray-400 text-sm">{label}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════ FEATURES ═══ */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1.5 text-indigo-300 text-sm font-medium mb-4">
                <Award className="w-4 h-4" /> Fonctionnalités clés
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-white mb-4">Tout ce dont tu as besoin,</h2>
              <p className="text-gray-400 text-xl">rien de ce dont tu n'as pas besoin.</p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <FadeIn key={i} delay={i * 120}>
                <div className="group relative rounded-3xl p-6 border border-white/10 bg-white/[0.03] hover:bg-white/[0.07] transition-all duration-300 hover:-translate-y-1 h-full"
                  style={{ boxShadow: `0 0 0 1px ${f.color}00`, transition: 'all 0.3s' }}
                  onMouseEnter={e => (e.currentTarget.style.boxShadow = `0 20px 60px ${f.color}25`)}
                  onMouseLeave={e => (e.currentTarget.style.boxShadow = '0 0 0 0 transparent')}>
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4" style={{ background: `${f.color}20` }}>
                    <f.icon className="w-6 h-6" style={{ color: f.color }} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{f.title}</h3>
                  <p className="text-gray-400 text-sm mb-4 leading-relaxed">{f.desc}</p>
                  <ul className="space-y-2">
                    {f.items.map((item, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-gray-300">
                        <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: `${f.color}25` }}>
                          <Check className="w-3 h-3" style={{ color: f.color }} />
                        </div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════ TEMPLATES ═══ */}
      <section id="templates" className="py-24 px-4 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 rounded-full px-4 py-1.5 text-purple-300 text-sm font-medium mb-4">
                <Palette className="w-4 h-4" /> 7 Templates disponibles
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-white mb-4">Choisis ton style,</h2>
              <p className="text-gray-400 text-xl">laisse le contenu parler pour toi.</p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
            {TEMPLATES.map((t, i) => <TemplateCard key={t.name} t={t} i={i} />)}
          </div>
          <FadeIn delay={200}>
            <div className="text-center mt-10">
              <a href="/dashboard" className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-white transition-all duration-300 hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 8px 32px #6366f140' }}>
                Explorer tous les templates <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══════════════════════════════════════════ HOW IT WORKS ═══ */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-4 py-1.5 text-cyan-300 text-sm font-medium mb-4">
                <Zap className="w-4 h-4" /> Simple & rapide
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-white mb-4">Prêt en 3 étapes.</h2>
              <p className="text-gray-400 text-xl">Sans formation, sans aide — juste toi et tes ambitions.</p>
            </div>
          </FadeIn>

          <div className="relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-16 left-1/6 right-1/6 h-px" style={{ background: 'linear-gradient(90deg, #6366f1, #8b5cf6, #06b6d4)' }} />
            <div className="grid md:grid-cols-3 gap-8">
              {steps.map((step, i) => (
                <FadeIn key={i} delay={i * 150}>
                  <div className="text-center group">
                    <div className="relative inline-flex mb-6">
                      <div className="w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                        style={{ background: `linear-gradient(135deg, ${step.color}30, ${step.color}15)`, border: `2px solid ${step.color}50` }}>
                        <step.icon className="w-7 h-7" style={{ color: step.color }} />
                      </div>
                      <div className="absolute -top-3 -right-3 w-7 h-7 rounded-full flex items-center justify-center text-xs font-black text-white"
                        style={{ background: step.color }}>
                        {i + 1}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">{step.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════ COMPARISON TABLE ═══ */}
      <section className="py-24 px-4 bg-white/[0.02]">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-1.5 text-emerald-300 text-sm font-medium mb-4">
                <BarChart2 className="w-4 h-4" /> Comparaison
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-white mb-4">Pourquoi SnapFolioo ?</h2>
              <p className="text-gray-400 text-xl">La réponse est dans les détails.</p>
            </div>
          </FadeIn>
          <FadeIn delay={100}>
            <div className="rounded-3xl overflow-hidden border border-white/10 bg-white/[0.03]">
              {/* Header */}
              <div className="grid grid-cols-4 border-b border-white/10">
                <div className="p-4 text-gray-400 text-sm font-medium">Fonctionnalité</div>
                {[
                  { name: 'SnapFolioo', highlight: true },
                  { name: 'Word/G.Docs', highlight: false },
                  { name: 'Canva', highlight: false },
                ].map(({ name, highlight }) => (
                  <div key={name} className={`p-4 text-center text-sm font-bold ${highlight ? 'text-indigo-400' : 'text-gray-400'}`}>
                    {name}
                    {highlight && <div className="text-xs font-medium text-emerald-400 mt-0.5">✦ Recommandé</div>}
                  </div>
                ))}
              </div>
              {/* Rows */}
              {comparison.map(({ feature, us, word, canva }, i) => (
                <div key={i} className={`grid grid-cols-4 border-b border-white/5 ${i % 2 === 0 ? '' : 'bg-white/[0.02]'}`}>
                  <div className="p-4 text-gray-300 text-sm">{feature}</div>
                  {[us, word, canva].map((val, j) => (
                    <div key={j} className={`p-4 flex justify-center ${j === 0 ? 'bg-indigo-500/5' : ''}`}>
                      {val
                        ? <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: j === 0 ? '#6366f120' : '#22c55e20' }}>
                            <Check className="w-3.5 h-3.5" style={{ color: j === 0 ? '#6366f1' : '#22c55e' }} />
                          </div>
                        : <div className="w-6 h-6 rounded-full flex items-center justify-center bg-white/5">
                            <X className="w-3.5 h-3.5 text-gray-600" />
                          </div>
                      }
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══════════════════════════════════════════ TESTIMONIALS ═══ */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/20 rounded-full px-4 py-1.5 text-yellow-300 text-sm font-medium mb-4">
                <Star className="w-4 h-4 fill-current" /> Témoignages
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-white mb-4">Ils ont sauté le pas.</h2>
              <p className="text-gray-400 text-xl">Et ils ne reviennent pas en arrière.</p>
            </div>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <FadeIn key={i} delay={i * 120}>
                <div className="rounded-3xl p-6 border border-white/10 bg-white/[0.03] h-full flex flex-col hover:bg-white/[0.06] transition-all duration-300 hover:-translate-y-1">
                  <div className="flex gap-1 mb-4">
                    {Array(t.stars).fill(0).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-current text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed flex-1 italic mb-6">"{t.quote}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                      style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}99)` }}>
                      {t.avatar}
                    </div>
                    <div>
                      <div className="font-semibold text-white text-sm">{t.name}</div>
                      <div className="text-gray-400 text-xs">{t.role} · {t.company}</div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════ FAQ ═══ */}
      <section className="py-24 px-4 bg-white/[0.02]">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1.5 text-indigo-300 text-sm font-medium mb-4">
                <Shield className="w-4 h-4" /> Questions fréquentes
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">On a les réponses.</h2>
            </div>
          </FadeIn>
          <FadeIn delay={100}>
            <div className="space-y-3">
              {faqs.map((f, i) => <FAQItem key={i} q={f.q} a={f.a} />)}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════ FINAL CTA ═══ */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="relative rounded-3xl overflow-hidden p-10 sm:p-16 text-center"
              style={{ background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #06b6d4 100%)' }}>
              {/* Decorative orb */}
              <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2"
                style={{ background: 'white' }} aria-hidden />
              <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full blur-3xl opacity-20 translate-y-1/2 -translate-x-1/2"
                style={{ background: 'white' }} aria-hidden />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1.5 text-white text-sm font-medium mb-6">
                  <Zap className="w-4 h-4" /> Gratuit · Sans carte bancaire
                </div>
                <h2 className="text-3xl sm:text-5xl font-black text-white mb-4 leading-tight">
                  Ton prochain emploi<br />commence par un CV.
                </h2>
                <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto">
                  15 minutes. 7 templates. 0 excuse. Lance-toi maintenant — c'est gratuit.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="/dashboard"
                    className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-2xl font-bold text-indigo-600 text-base bg-white hover:bg-gray-50 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                    Créer mon CV maintenant
                    <ArrowRight className="w-5 h-5" />
                  </a>
                  <a href="#templates"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold text-white text-base border-2 border-white/40 hover:bg-white/10 transition-all duration-300">
                    Voir les templates
                  </a>
                </div>
                <p className="text-white/60 text-sm mt-6">
                  Rejoint les +10 000 professionnels qui ont déjà fait le switch.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════ FOOTER ═══ */}
      <footer className="border-t border-white/10 py-8 px-4 text-center">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-gray-500 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-gray-300">SnapFolioo</span>
          </div>
          <span>© {new Date().getFullYear()} SnapFolioo · CV Builder & Personal Branding</span>
          <div className="flex items-center gap-4">
            <a href="/privacy" className="hover:text-white transition-colors">Confidentialité</a>
            <a href="/terms" className="hover:text-white transition-colors">CGU</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
