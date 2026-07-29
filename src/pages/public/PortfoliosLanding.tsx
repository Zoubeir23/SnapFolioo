import React from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../../components/common/SEO';
import { Globe, Layout, Code, Smartphone } from 'lucide-react';

export function PortfoliosLanding() {
  return (
    <>
      <SEO
        title="Créer un Portfolio en Ligne Gratuit - Sans Code"
        description="Construisez votre site portfolio professionnel gratuitement. Idéal pour développeurs, designers et photographes. Templates responsive, hébergement inclus."
        keywords="portfolio gratuit, créer portfolio en ligne, portfolio développeur, site personnel, portfolio builder, portfolio no-code"
        url="https://snapfolioo.com/portfolio/create"
      />

      <div className="bg-neutral-50 dark:bg-neutral-900 min-h-screen">
        <section className="pt-20 pb-16 px-4 text-center max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 text-sm font-medium mb-6">
            <Globe className="w-4 h-4" />
            Votre site web en 5 minutes
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-neutral-900 dark:text-white mb-6 leading-tight">
            Montrez votre travail <br />
            <span className="text-teal-600 dark:text-teal-500">au monde entier</span>
          </h1>
          <p className="text-xl text-neutral-600 dark:text-neutral-300 mb-10 max-w-2xl mx-auto">
            Un portfolio en ligne est indispensable pour freelances et créatifs. Créez le vôtre sans écrire une seule ligne de code.
          </p>
          <Link
            to="/auth"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-teal-600 rounded-xl hover:bg-teal-700 transition-all shadow-lg hover:shadow-teal-500/30 transform hover:scale-105"
          >
            Commencer mon portfolio
          </Link>
        </section>

        {/* Feature Grid */}
        <section className="py-20 px-4 bg-white dark:bg-black">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center flex-shrink-0 text-teal-600">
                  <Layout className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 dark:text-white">Templates Modernes</h3>
                  <p className="text-neutral-600 dark:text-neutral-400">Des designs épurés qui mettent en valeur vos projets avant tout.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center flex-shrink-0 text-purple-600">
                  <Smartphone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 dark:text-white">100% Responsive</h3>
                  <p className="text-neutral-600 dark:text-neutral-400">Votre portfolio est parfait sur mobile, tablette et desktop.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0 text-blue-600">
                  <Code className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 dark:text-white">Export JSON</h3>
                  <p className="text-neutral-600 dark:text-neutral-400">Récupérez vos données à tout moment. Vous restez propriétaire de votre contenu.</p>
                </div>
              </div>
            </div>

            {/* Mockup */}
            <div className="relative">
                <div className="absolute inset-0 bg-teal-500 blur-[100px] opacity-20 rounded-full"></div>
                <div className="relative bg-neutral-100 dark:bg-neutral-800 rounded-2xl border border-neutral-200 dark:border-neutral-700 shadow-2xl overflow-hidden aspect-[4/3] group">
                    <div className="absolute top-0 w-full h-8 bg-neutral-200 dark:bg-neutral-700 flex items-center gap-2 px-4">
                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>
                    <div className="mt-8 p-8 flex flex-col items-center justify-center h-full text-center">
                         <div className="w-24 h-24 bg-neutral-300 dark:bg-neutral-600 rounded-full mb-4 animate-pulse"></div>
                         <div className="h-4 w-48 bg-neutral-300 dark:bg-neutral-600 rounded mb-2 animate-pulse"></div>
                         <div className="h-3 w-32 bg-neutral-200 dark:bg-neutral-700 rounded animate-pulse"></div>
                    </div>
                </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
