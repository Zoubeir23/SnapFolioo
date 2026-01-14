import React from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../../components/common/SEO';
import { Linkedin, Layout, Palette, Download } from 'lucide-react';

export function BannersLanding() {
  return (
    <>
      <SEO
        title="Créateur de Bannière LinkedIn Gratuit - Dimensions 2025"
        description="Créez une bannière LinkedIn professionnelle aux dimensions exactes (1584x396px). Templates gratuits, personnalisation facile et export haute qualité."
        keywords="bannière linkedin, dimension bannière linkedin 2025, background linkedin, couverture linkedin, linkedin banner creator"
        url="https://snapfolioo.com/banners"
      />

      <div className="bg-neutral-50 dark:bg-neutral-900 min-h-screen">
        <section className="pt-20 pb-16 px-4 text-center max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium mb-6">
            <Linkedin className="w-4 h-4" />
            Optimisé pour LinkedIn
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-neutral-900 dark:text-white mb-6 leading-tight">
            Votre profil LinkedIn mérite <br />
            <span className="text-blue-600 dark:text-blue-500">une première impression mémorable</span>
          </h1>
          <p className="text-xl text-neutral-600 dark:text-neutral-300 mb-10 max-w-2xl mx-auto">
            7 secondes. C'est le temps qu'un recruteur passe sur votre profil. Captez son attention avec une bannière professionnelle qui raconte votre histoire.
          </p>
          <Link
            to="/auth"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-500/30 transform hover:scale-105"
          >
            Créer ma bannière gratuitement
          </Link>
        </section>

        {/* Visual Preview */}
        <section className="px-4 pb-20">
            <div className="max-w-4xl mx-auto bg-white dark:bg-black rounded-2xl shadow-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800">
                <div className="aspect-[4/1] bg-gradient-to-r from-blue-600 to-purple-600 relative flex items-center justify-center p-8">
                    <div className="text-white text-center">
                        <h2 className="text-2xl sm:text-4xl font-bold mb-2">John Doe</h2>
                        <p className="text-white/90 text-sm sm:text-lg">Senior Product Designer @ Tech Company</p>
                    </div>
                </div>
                <div className="p-8 text-center">
                    <p className="text-neutral-500 text-sm font-mono">Dimensions exactes : 1584 x 396 px (Ratio 4:1)</p>
                </div>
            </div>
        </section>

        <section className="py-20 bg-white dark:bg-black">
            <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-12">
                <div className="text-center">
                    <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center mx-auto mb-6 text-blue-600">
                        <Layout className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 dark:text-white">Format Parfait</h3>
                    <p className="text-neutral-600 dark:text-neutral-400">Ne vous souciez plus du recadrage. Nos outils respectent au pixel près les standards LinkedIn 2025.</p>
                </div>
                <div className="text-center">
                    <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/20 rounded-2xl flex items-center justify-center mx-auto mb-6 text-purple-600">
                        <Palette className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 dark:text-white">Design Pro</h3>
                    <p className="text-neutral-600 dark:text-neutral-400">Arrière-plans abstraits, minimalistes ou corporate. Personnalisez les couleurs à votre image de marque.</p>
                </div>
                <div className="text-center">
                    <div className="w-16 h-16 bg-pink-100 dark:bg-pink-900/20 rounded-2xl flex items-center justify-center mx-auto mb-6 text-pink-600">
                        <Download className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 dark:text-white">Export Instantané</h3>
                    <p className="text-neutral-600 dark:text-neutral-400">Téléchargez votre création en PNG haute qualité, prête à être uploadée sur votre profil.</p>
                </div>
            </div>
        </section>
      </div>
    </>
  );
}
