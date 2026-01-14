import React, { useState } from 'react';
import { SEO } from '../common/SEO';
import { useDarkMode } from '../../hooks/useDarkMode';
import { useLanguage } from '../../contexts/LanguageContext';
import { getLogoPath } from '../../utils/logo';
import {
  Briefcase,
  FileText,
  Image,
  ArrowRight,
  Check,
  Sparkles,
  Globe,
  Zap,
  Shield,
  Moon,
  Sun,
  ChevronDown
} from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const { isDark, toggleDarkMode } = useDarkMode();
  const { t, language, setLanguage } = useLanguage();
  const [showLangMenu, setShowLangMenu] = useState(false);

  const features = [
    {
      icon: Briefcase,
      title: 'Portfolios Professionnels',
      description: 'Créez des portfolios modernes et élégants qui mettent en valeur vos projets et compétences.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: FileText,
      title: 'CVs Personnalisés',
      description: 'Générez des CVs professionnels avec plusieurs templates et exportez-les en PDF.',
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      icon: Image,
      title: 'Bannières LinkedIn',
      description: 'Créez des bannières LinkedIn percutantes pour vous démarquer sur le réseau professionnel.',
      color: 'from-purple-500 to-purple-600'
    }
  ];

  const benefits = [
    { icon: Zap, text: 'Création rapide et intuitive' },
    { icon: Globe, text: 'Partagez votre portfolio en un clic' },
    { icon: Shield, text: 'Vos données sécurisées' },
    { icon: Sparkles, text: 'Templates modernes et professionnels' }
  ];

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 transition-colors">
      <SEO
        title="SnapFolioo — Créez votre Portfolio, CV et Bannière LinkedIn"
        description="SnapFolioo vous permet de créer facilement des portfolios professionnels, des CVs personnalisés et des bannières LinkedIn percutantes. Démarquez-vous avec des designs modernes."
        url="https://snapfolioo.com"
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-lg border-b border-neutral-200 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <img
                src={getLogoPath(isDark)}
                alt="SnapFolioo"
                className="w-8 h-8 object-contain"
              />
              <span className="text-xl font-bold text-neutral-900 dark:text-white">
                SnapFolioo
              </span>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              {/* Language Selector */}
              <div className="relative">
                <button
                  onClick={() => setShowLangMenu(!showLangMenu)}
                  className="flex items-center gap-1 px-3 py-2 text-sm text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors"
                >
                  <Globe className="w-4 h-4" />
                  <span className="hidden sm:inline">{language === 'fr' ? 'FR' : 'EN'}</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
                {showLangMenu && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowLangMenu(false)} />
                    <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-neutral-800 rounded-lg shadow-xl border border-neutral-200 dark:border-neutral-700 z-50 py-1">
                      <button
                        onClick={() => { setLanguage('fr'); setShowLangMenu(false); }}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-neutral-100 dark:hover:bg-neutral-700 ${language === 'fr' ? 'text-blue-600 dark:text-blue-400 font-medium' : 'text-neutral-700 dark:text-neutral-300'}`}
                      >
                        Français
                      </button>
                      <button
                        onClick={() => { setLanguage('en'); setShowLangMenu(false); }}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-neutral-100 dark:hover:bg-neutral-700 ${language === 'en' ? 'text-blue-600 dark:text-blue-400 font-medium' : 'text-neutral-700 dark:text-neutral-300'}`}
                      >
                        English
                      </button>
                    </div>
                  </>
                )}
              </div>

              {/* Dark Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                className="p-2 text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
                aria-label="Toggle dark mode"
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              {/* CTA Button */}
              <button
                onClick={onGetStarted}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors text-sm"
              >
                Commencer
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 dark:bg-purple-500/5 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Créez votre présence professionnelle en ligne</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 dark:text-white mb-6 leading-tight">
            Votre <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Portfolio</span>, <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-500">CV</span> et <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">Bannière</span> en quelques clics
          </h1>

          <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 mb-10 max-w-3xl mx-auto">
            SnapFolioo vous permet de créer facilement des portfolios professionnels, des CVs personnalisés et des bannières LinkedIn percutantes pour vous démarquer.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onGetStarted}
              className="group w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 flex items-center justify-center gap-2"
            >
              Créer gratuitement
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href="#features"
              className="w-full sm:w-auto px-8 py-4 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-900 dark:text-white font-semibold rounded-xl transition-colors text-center"
            >
              En savoir plus
            </a>
          </div>

          {/* Trust badges */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-neutral-500 dark:text-neutral-400">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-2">
                <benefit.icon className="w-4 h-4 text-blue-500" />
                <span>{benefit.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-neutral-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
              Tout ce dont vous avez besoin
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              Des outils puissants et faciles à utiliser pour créer votre présence professionnelle en ligne.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group bg-neutral-50 dark:bg-neutral-800/50 rounded-2xl p-8 border border-neutral-200 dark:border-neutral-700 hover:border-blue-500/50 dark:hover:border-blue-500/50 transition-all hover:shadow-xl"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
              Comment ça marche ?
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400">
              Trois étapes simples pour créer votre présence en ligne
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '1', title: 'Inscrivez-vous', description: 'Créez votre compte gratuitement avec Google en quelques secondes.' },
              { step: '2', title: 'Personnalisez', description: 'Choisissez parmi nos templates et ajoutez vos informations.' },
              { step: '3', title: 'Partagez', description: 'Publiez et partagez votre portfolio, CV ou bannière avec le monde.' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-purple-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-30"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Prêt à créer votre présence professionnelle ?
          </h2>
          <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto">
            Rejoignez des milliers de professionnels qui utilisent SnapFolioo pour se démarquer.
          </p>
          <button
            onClick={onGetStarted}
            className="group px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl flex items-center gap-2 mx-auto hover:bg-neutral-100"
          >
            Commencer gratuitement
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-neutral-100 dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <img
                src={getLogoPath(isDark)}
                alt="SnapFolioo"
                className="w-8 h-8 object-contain"
              />
              <span className="text-lg font-bold text-neutral-900 dark:text-white">
                SnapFolioo
              </span>
            </div>

            <p className="text-neutral-500 dark:text-neutral-400 text-sm">
              © {new Date().getFullYear()} SnapFolioo. Tous droits réservés.
            </p>

            <div className="flex items-center gap-4 text-sm text-neutral-500 dark:text-neutral-400">
              <a href="#" className="hover:text-neutral-900 dark:hover:text-white transition-colors">
                Confidentialité
              </a>
              <a href="#" className="hover:text-neutral-900 dark:hover:text-white transition-colors">
                Conditions
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
