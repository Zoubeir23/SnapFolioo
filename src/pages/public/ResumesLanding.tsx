import React from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../../components/common/SEO';
import { Check, FileText, Download, Wand2 } from 'lucide-react';

export function ResumesLanding() {
  return (
    <>
      <SEO
        title="Créateur de CV en Ligne Gratuit - Modèles Modernes 2025"
        description="Créez un CV professionnel gratuitement en quelques minutes. Choisissez parmi nos modèles modernes, remplissez vos infos et téléchargez en PDF. Idéal pour développeurs et cadres."
        keywords="cv gratuit, créateur cv en ligne, cv maker, modèle cv moderne, cv pdf, curriculum vitae, exemple cv"
        url="https://snapfolioo.com/resumes"
      />

      <div className="bg-neutral-50 dark:bg-neutral-900 min-h-screen">
        {/* Header */}
        <section className="pt-20 pb-16 px-4 text-center max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium mb-6">
            <Wand2 className="w-4 h-4" />
            Générateur boosté par l'IA
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-neutral-900 dark:text-white mb-6 leading-tight">
            Le CV qui vous décrochera <br />
            <span className="text-blue-600 dark:text-blue-500">votre prochain entretien</span>
          </h1>
          <p className="text-xl text-neutral-600 dark:text-neutral-300 mb-10 max-w-2xl mx-auto">
            Plus besoin de vous battre avec Word ou Canva. Entrez vos informations, choisissez un template, et téléchargez un CV parfaitement formaté.
          </p>
          <Link
            to="/auth"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-500/30 transform hover:scale-105"
          >
            Créer mon CV maintenant
          </Link>
          <p className="mt-4 text-sm text-neutral-500">Gratuit • Pas de carte bancaire • Téléchargement PDF</p>
        </section>

        {/* Templates Preview (Abstract) */}
        <section className="py-16 px-4 bg-white dark:bg-black">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-neutral-900 dark:text-white">Des modèles conçus pour l'embauche</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="group relative aspect-[1/1.4] bg-neutral-100 dark:bg-neutral-800 rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-700 shadow-sm hover:shadow-xl transition-all">
                <div className="absolute inset-0 bg-neutral-200 dark:bg-neutral-700/50 flex items-center justify-center">
                  <FileText className="w-16 h-16 text-neutral-400" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <div className="w-full">
                    <h3 className="text-white font-bold text-lg">Modèle "Modern Tech"</h3>
                    <p className="text-neutral-200 text-sm mb-4">Parfait pour les développeurs</p>
                    <Link to="/auth" className="block w-full py-2 bg-white text-neutral-900 text-center font-semibold rounded-lg">Utiliser ce modèle</Link>
                  </div>
                </div>
              </div>
              {/* Card 2 */}
              <div className="group relative aspect-[1/1.4] bg-neutral-100 dark:bg-neutral-800 rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-700 shadow-sm hover:shadow-xl transition-all">
                 <div className="absolute inset-0 bg-neutral-200 dark:bg-neutral-700/50 flex items-center justify-center">
                  <FileText className="w-16 h-16 text-neutral-400" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <div className="w-full">
                    <h3 className="text-white font-bold text-lg">Modèle "Executive"</h3>
                    <p className="text-neutral-200 text-sm mb-4">Clair, sobre et efficace</p>
                    <Link to="/auth" className="block w-full py-2 bg-white text-neutral-900 text-center font-semibold rounded-lg">Utiliser ce modèle</Link>
                  </div>
                </div>
              </div>
              {/* Card 3 */}
              <div className="group relative aspect-[1/1.4] bg-neutral-100 dark:bg-neutral-800 rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-700 shadow-sm hover:shadow-xl transition-all">
                 <div className="absolute inset-0 bg-neutral-200 dark:bg-neutral-700/50 flex items-center justify-center">
                  <FileText className="w-16 h-16 text-neutral-400" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <div className="w-full">
                    <h3 className="text-white font-bold text-lg">Modèle "Creative"</h3>
                    <p className="text-neutral-200 text-sm mb-4">Pour les designers et artistes</p>
                    <Link to="/auth" className="block w-full py-2 bg-white text-neutral-900 text-center font-semibold rounded-lg">Utiliser ce modèle</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features List */}
        <section className="py-20 max-w-4xl mx-auto px-4">
          <div className="grid gap-8">
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0">
                <Check className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">Respect des standards ATS</h3>
                <p className="text-neutral-600 dark:text-neutral-400">
                  Nos modèles sont optimisés pour être lus par les robots de recrutement (ATS), augmentant vos chances d'être sélectionné.
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                <Download className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">Export PDF Haute Qualité</h3>
                <p className="text-neutral-600 dark:text-neutral-400">
                  Téléchargez votre CV en PDF vectoriel haute définition, prêt à être envoyé ou imprimé.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
