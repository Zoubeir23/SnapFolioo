import React from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../../components/common/SEO';
import { ArrowRight, Layout, FileText, Image as ImageIcon, CheckCircle } from 'lucide-react';

export function Home() {
  return (
    <>
      <SEO
        title="Créateur de Portfolio & CV en Ligne Gratuit"
        description="Créez votre identité professionnelle avec SnapFolioo. Portfolios, CVs et bannières LinkedIn modernes et personnalisables. Sans code, rapide et gratuit."
        keywords="portfolio builder, cv maker, bannière linkedin, créateur portfolio gratuit, portfolio développeur, template cv"
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-24 lg:pt-32 lg:pb-40">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none opacity-40 dark:opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen animate-blob"></div>
          <div className="absolute top-20 right-10 w-72 h-72 bg-purple-500 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-500 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 text-sm font-medium mb-8 animate-fade-in-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Nouveaux templates 2025 disponibles
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-neutral-900 dark:text-white tracking-tight mb-6 animate-fade-in-up animation-delay-100">
            Votre carrière mérite <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
              une vitrine exceptionnelle
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-neutral-600 dark:text-neutral-300 mb-10 leading-relaxed animate-fade-in-up animation-delay-200">
            Créez des Portfolios, CVs et Bannières LinkedIn professionnels en quelques minutes.
            Sans compétence technique requise. Démarquez-vous dès aujourd'hui.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animation-delay-300">
            <Link
              to="/auth"
              className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all flex items-center justify-center gap-2"
            >
              Créer mon portfolio gratuit
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/resumes"
              className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white border border-neutral-200 dark:border-neutral-700 font-bold rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-all flex items-center justify-center gap-2"
            >
              Découvrir les modèles
            </Link>
          </div>

          <div className="mt-12 flex items-center justify-center gap-8 text-neutral-500 dark:text-neutral-400 text-sm animate-fade-in-up animation-delay-400">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>Pas de carte requise</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>Hébergement gratuit</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>Export PDF & JSON</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-neutral-50 dark:bg-neutral-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">Tout ce dont vous avez besoin</h2>
            <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              Une suite complète d'outils pour construire votre marque personnelle et booster votre employabilité.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1: Portfolio */}
            <div className="bg-white dark:bg-neutral-900 rounded-2xl p-8 border border-neutral-200 dark:border-neutral-800 hover:border-blue-500/50 transition-all group">
              <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Layout className="w-7 h-7 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-3">Portfolio Builder</h3>
              <p className="text-neutral-600 dark:text-neutral-400 mb-6">
                Créez un site web portfolio responsive pour présenter vos projets. Templates optimisés pour les développeurs et créatifs.
              </p>
              <Link to="/portfolio/create" className="text-blue-600 dark:text-blue-400 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                En savoir plus <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Feature 2: CV */}
            <div className="bg-white dark:bg-neutral-900 rounded-2xl p-8 border border-neutral-200 dark:border-neutral-800 hover:border-purple-500/50 transition-all group">
              <div className="w-14 h-14 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <FileText className="w-7 h-7 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-3">CV Professionnel</h3>
              <p className="text-neutral-600 dark:text-neutral-400 mb-6">
                Générez des CVs modernes au format PDF. Remplissez vos informations une fois, changez de design à l'infini.
              </p>
              <Link to="/resumes" className="text-purple-600 dark:text-purple-400 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                Créer un CV <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Feature 3: Banners */}
            <div className="bg-white dark:bg-neutral-900 rounded-2xl p-8 border border-neutral-200 dark:border-neutral-800 hover:border-pink-500/50 transition-all group">
              <div className="w-14 h-14 bg-pink-100 dark:bg-pink-900/30 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <ImageIcon className="w-7 h-7 text-pink-600 dark:text-pink-400" />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-3">Bannières LinkedIn</h3>
              <p className="text-neutral-600 dark:text-neutral-400 mb-6">
                Designez des bannières LinkedIn parfaites pour votre profil. Dimensions exactes, styles professionnels et export HD.
              </p>
              <Link to="/banners" className="text-pink-600 dark:text-pink-400 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                Designer une bannière <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-neutral-900 dark:bg-black">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Prêt à lancer votre carrière ?</h2>
          <p className="text-lg text-neutral-300 mb-10 max-w-2xl mx-auto">
            Rejoignez des milliers de professionnels qui utilisent SnapFolioo pour construire leur présence en ligne.
            C'est gratuit, sans engagement et ultra rapide.
          </p>
          <Link
            to="/auth"
            className="inline-flex px-8 py-4 bg-white text-neutral-900 font-bold rounded-xl shadow-lg hover:bg-neutral-100 hover:scale-105 transition-all text-lg"
          >
            Commencer maintenant
          </Link>
        </div>
      </section>
    </>
  );
}
