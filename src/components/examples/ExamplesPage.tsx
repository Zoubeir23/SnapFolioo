import React from 'react';
import { SEO } from '../common/SEO';

interface PortfolioExample {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  featured: boolean;
}

const examples: PortfolioExample[] = [
  {
    id: '1',
    title: 'Portfolio Développeur Fullstack - Sarah Martin',
    category: 'Développeur',
    description: 'Portfolio moderne et épuré mettant en valeur les projets React, Node.js et Python. Design minimaliste avec animations subtiles.',
    image: '/images/examples/dev-fullstack.jpg',
    technologies: ['React', 'Node.js', 'Python', 'MongoDB'],
    featured: true
  },
  {
    id: '2',
    title: 'Portfolio Designer UI/UX - Marc Dubois',
    category: 'Designer',
    description: 'Portfolio créatif avec animations fluides et mise en page dynamique. Projets Figma et Adobe XD mis en avant.',
    image: '/images/examples/designer-uiux.jpg',
    technologies: ['Figma', 'Adobe XD', 'Sketch', 'Principle'],
    featured: true
  },
  {
    id: '3',
    title: 'Portfolio Data Scientist - Amadou Diallo',
    category: 'Data Science',
    description: 'Portfolio analytique avec visualisations de données interactives. Projets de machine learning et data viz.',
    image: '/images/examples/data-scientist.jpg',
    technologies: ['Python', 'TensorFlow', 'Tableau', 'SQL'],
    featured: true
  },
  {
    id: '4',
    title: 'Portfolio Développeur Frontend - Fatou Ndiaye',
    category: 'Développeur',
    description: 'Portfolio interactif avec micro-animations et transitions fluides. Spécialisée en React et Vue.js.',
    image: '/images/examples/dev-frontend.jpg',
    technologies: ['React', 'Vue.js', 'TypeScript', 'Tailwind'],
    featured: false
  },
  {
    id: '5',
    title: 'Portfolio Photographe - Jean-Pierre Sarr',
    category: 'Photographe',
    description: 'Portfolio visuel avec galerie immersive et lightbox. Mise en valeur de la photographie de paysage.',
    image: '/images/examples/photographe.jpg',
    technologies: ['Lightroom', 'Photoshop', 'HTML5', 'CSS3'],
    featured: false
  },
  {
    id: '6',
    title: 'Portfolio Marketing Digital - Awa Diop',
    category: 'Marketing',
    description: 'Portfolio professionnel avec études de cas et résultats chiffrés. Campagnes SEO et SEA détaillées.',
    image: '/images/examples/marketing.jpg',
    technologies: ['Google Analytics', 'SEMrush', 'HubSpot', 'Mailchimp'],
    featured: false
  },
  {
    id: '7',
    title: 'Portfolio Développeur Mobile - Ibrahima Fall',
    category: 'Développeur',
    description: 'Portfolio avec démos d\'applications mobiles. Spécialisé en React Native et Flutter.',
    image: '/images/examples/dev-mobile.jpg',
    technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin'],
    featured: false
  },
  {
    id: '8',
    title: 'Portfolio Architecte - Sophie Mendy',
    category: 'Architecte',
    description: 'Portfolio élégant avec plans 3D et visualisations architecturales. Projets résidentiels et commerciaux.',
    image: '/images/examples/architecte.jpg',
    technologies: ['AutoCAD', 'SketchUp', 'Revit', 'Lumion'],
    featured: false
  }
];

const categories = ['Tous', 'Développeur', 'Designer', 'Data Science', 'Photographe', 'Marketing', 'Architecte'];

export function ExamplesPage() {
  const [selectedCategory, setSelectedCategory] = React.useState('Tous');
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredExamples = examples.filter(example => {
    const matchesCategory = selectedCategory === 'Tous' || example.category === selectedCategory;
    const matchesSearch = example.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         example.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         example.technologies.some(tech => tech.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredExamples = filteredExamples.filter(e => e.featured);
  const regularExamples = filteredExamples.filter(e => !e.featured);

  return (
    <>
      <SEO
        title="Exemples de Portfolios Professionnels - SnapFolioo"
        description="Découvrez des exemples de portfolios professionnels créés avec Snapfolioo. Portfolios développeurs, designers, data scientists et plus encore. Inspirez-vous pour créer le vôtre."
        keywords="exemples portfolio, portfolio développeur, portfolio designer, portfolio data scientist, exemples cv, inspiration portfolio, portfolio professionnel"
        url="https://snapfolioo.com/exemples-portfolio"
      />
      
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Exemples de Portfolios Professionnels
            </h1>
            <p className="text-xl text-purple-100 max-w-3xl">
              Inspirez-vous avec des portfolios créés par des professionnels utilisant Snapfolioo. Découvrez des designs modernes et créatifs pour tous les métiers.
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
                placeholder="Rechercher un exemple..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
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
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Featured Examples */}
          {featuredExamples.length > 0 && (
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                ⭐ Exemples en Vedette
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredExamples.map(example => (
                  <div
                    key={example.id}
                    className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                  >
                    <div className="aspect-video bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                      <span className="text-6xl">🎨</span>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                          {example.category}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {example.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {example.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {example.technologies.map(tech => (
                          <span
                            key={tech}
                            className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* All Examples */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Tous les Exemples
            </h2>
            {regularExamples.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {regularExamples.map(example => (
                  <div
                    key={example.id}
                    className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                  >
                    <div className="aspect-video bg-gradient-to-br from-pink-500 to-orange-500 flex items-center justify-center">
                      <span className="text-6xl">🖼️</span>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-xs font-medium">
                          {example.category}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {example.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {example.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {example.technologies.map(tech => (
                          <span
                            key={tech}
                            className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">
                  Aucun exemple trouvé pour cette recherche.
                </p>
              </div>
            )}
          </div>

          {/* CTA */}
          <div className="mt-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-center text-white">
            <h3 className="text-3xl font-bold mb-4">
              Créez Votre Propre Portfolio
            </h3>
            <p className="text-xl text-purple-100 mb-6">
              Inspirez-vous de ces exemples et créez votre portfolio professionnel en quelques minutes avec Snapfolioo.
            </p>
            <button
              onClick={() => window.location.href = '/auth'}
              className="inline-block bg-white text-purple-600 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-colors"
            >
              Créer Mon Portfolio Gratuitement →
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
