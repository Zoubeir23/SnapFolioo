import React from 'react';
import { SEO } from '../common/SEO';

// Fonction utilitaire pour la navigation
const navigateTo = (path: string) => {
  window.location.href = path;
};

interface Guide {
  id: string;
  title: string;
  description: string;
  slug: string;
  category: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

const guides: Guide[] = [
  {
    id: '1',
    title: 'Comment créer un portfolio professionnel en 5 minutes',
    description: 'Guide complet pour créer un portfolio professionnel moderne et percutant en seulement 5 minutes avec Snapfolioo. Aucune compétence en code requise.',
    slug: 'creer-portfolio-professionnel',
    category: 'Portfolio',
    readTime: '8 min',
    image: '/images/guides/portfolio-guide.jpg',
    featured: true
  },
  {
    id: '2',
    title: 'Les 10 meilleurs templates portfolio développeur 2026',
    description: 'Découvrez les 10 meilleurs templates portfolio pour développeurs web, avec des exemples concrets et des conseils pour personnaliser votre design.',
    slug: 'meilleurs-templates-developpeur',
    category: 'Templates',
    readTime: '12 min',
    image: '/images/guides/templates-dev.jpg',
    featured: true
  },
  {
    id: '3',
    title: 'Guide complet: Créer un CV moderne sans code',
    description: 'Apprenez à créer un CV professionnel et moderne sans aucune connaissance en code. Templates, conseils et exemples inclus.',
    slug: 'creer-cv-moderne',
    category: 'CV',
    readTime: '10 min',
    image: '/images/guides/cv-guide.jpg',
    featured: true
  },
  {
    id: '4',
    title: 'Comment créer une bannière LinkedIn professionnelle',
    description: 'Tutoriel complet pour créer une bannière LinkedIn professionnelle qui attire l\'attention des recruteurs et améliore votre profil.',
    slug: 'creer-banniere-linkedin',
    category: 'LinkedIn',
    readTime: '7 min',
    image: '/images/guides/linkedin-banner.jpg',
    featured: false
  },
  {
    id: '5',
    title: 'Portfolio vs CV: Quelle différence et quand utiliser lequel ?',
    description: 'Comprendre les différences entre portfolio et CV, et savoir quand utiliser chacun pour maximiser vos chances de succès.',
    slug: 'portfolio-vs-cv',
    category: 'Conseils',
    readTime: '6 min',
    image: '/images/guides/portfolio-vs-cv.jpg',
    featured: false
  },
  {
    id: '6',
    title: 'Les 5 erreurs à éviter dans votre portfolio développeur',
    description: 'Découvrez les erreurs les plus courantes que font les développeurs dans leur portfolio et comment les éviter.',
    slug: 'erreurs-portfolio-developpeur',
    category: 'Conseils',
    readTime: '9 min',
    image: '/images/guides/errors-portfolio.jpg',
    featured: false
  },
  {
    id: '7',
    title: 'Comment optimiser votre portfolio pour les recruteurs',
    description: 'Stratégies et techniques pour optimiser votre portfolio et attirer l\'attention des recruteurs tech.',
    slug: 'optimiser-portfolio-recruteurs',
    category: 'Optimisation',
    readTime: '11 min',
    image: '/images/guides/optimize-portfolio.jpg',
    featured: false
  },
  {
    id: '8',
    title: 'Les tendances portfolio 2026: Ce qu\'il faut savoir',
    description: 'Découvrez les dernières tendances en matière de portfolio professionnel et comment les intégrer dans votre design.',
    slug: 'tendances-portfolio-2026',
    category: 'Tendances',
    readTime: '8 min',
    image: '/images/guides/trends-2026.jpg',
    featured: false
  }
];

const categories = ['Tous', 'Portfolio', 'CV', 'LinkedIn', 'Templates', 'Conseils', 'Optimisation', 'Tendances'];

export function GuidesPage() {
  const [selectedCategory, setSelectedCategory] = React.useState('Tous');
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredGuides = guides.filter(guide => {
    const matchesCategory = selectedCategory === 'Tous' || guide.category === selectedCategory;
    const matchesSearch = guide.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         guide.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredGuides = filteredGuides.filter(g => g.featured);
  const regularGuides = filteredGuides.filter(g => !g.featured);

  return (
    <>
      <SEO
        title="Guides & Tutoriels - SnapFolioo"
        description="Découvrez nos guides complets pour créer des portfolios professionnels, des CVs modernes et des bannières LinkedIn percutantes. Tutoriels détaillés et conseils d'experts."
        keywords="guides portfolio, tutoriel cv, créer portfolio, conseils cv, bannière linkedin, portfolio développeur, templates portfolio"
        url="https://snapfolioo.com/guides"
      />
      
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Guides & Tutoriels
            </h1>
            <p className="text-xl text-indigo-100 max-w-3xl">
              Apprenez à créer des portfolios professionnels, des CVs modernes et des bannières LinkedIn percutantes avec nos guides complets.
            </p>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            {/* Search Bar */}
            <div className="mb-6">
              <input
                type="text"
                placeholder="Rechercher un guide..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Featured Guides */}
          {featuredGuides.length > 0 && (
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                ⭐ Guides en Vedette
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredGuides.map(guide => (
                  <button
                    key={guide.id}
                    onClick={() => navigateTo(`/guides/${guide.slug}`)}
                    className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-left w-full"
                  >
                    <div className="aspect-video bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                      <span className="text-6xl">📚</span>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-medium">
                          {guide.category}
                        </span>
                        <span className="text-gray-500 text-sm">⏱️ {guide.readTime}</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                        {guide.title}
                      </h3>
                      <p className="text-gray-600 line-clamp-2">
                        {guide.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* All Guides */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Tous les Guides
            </h2>
            {regularGuides.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {regularGuides.map(guide => (
                  <button
                    key={guide.id}
                    onClick={() => navigateTo(`/guides/${guide.slug}`)}
                    className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-left w-full"
                  >
                    <div className="aspect-video bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                      <span className="text-6xl">📖</span>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                          {guide.category}
                        </span>
                        <span className="text-gray-500 text-sm">⏱️ {guide.readTime}</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                        {guide.title}
                      </h3>
                      <p className="text-gray-600 line-clamp-2">
                        {guide.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">
                  Aucun guide trouvé pour cette recherche.
                </p>
              </div>
            )}
          </div>

          {/* CTA */}
          <div className="mt-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-center text-white">
            <h3 className="text-3xl font-bold mb-4">
              Prêt à créer votre portfolio ?
            </h3>
            <p className="text-xl text-indigo-100 mb-6">
              Commencez gratuitement avec Snapfolioo et créez votre portfolio professionnel en quelques minutes.
            </p>
            <button
              onClick={() => navigateTo('/auth')}
              className="inline-block bg-white text-indigo-600 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-colors"
            >
              Créer Mon Portfolio Gratuitement →
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
