import { SEO } from '../common/SEO';

interface GuideArticleProps {
  slug: string;
  title: string;
  description: string;
  content: string;
  category: string;
  readTime: string;
  datePublished: string;
  dateModified: string;
  author?: string;
}

// Composant pour afficher un article de guide individuel
export function GuideArticle({
  slug,
  title,
  description,
  content,
  category,
  readTime,
  datePublished,
  dateModified,
  author = 'SnapFolioo'
}: GuideArticleProps) {
  // Structured Data pour l'article
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": title,
    "description": description,
    "image": "https://snapfolioo.com/og-image.png",
    "author": {
      "@type": "Organization",
      "name": author
    },
    "publisher": {
      "@type": "Organization",
      "name": "SnapFolioo",
      "logo": {
        "@type": "ImageObject",
        "url": "https://snapfolioo.com/Snapfolioo-logo.svg"
      }
    },
    "datePublished": datePublished,
    "dateModified": dateModified,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://snapfolioo.com/guides/${slug}`
    }
  };

  // Fonction pour convertir le markdown-like content en HTML
  const renderContent = (content: string) => {
    // Cette fonction peut être étendue pour supporter plus de balises markdown
    return content
      .split('\n')
      .map((line, index) => {
        if (line.startsWith('# ')) {
          return <h1 key={index} className="text-4xl font-bold text-gray-900 mt-8 mb-4">{line.substring(2)}</h1>;
        } else if (line.startsWith('## ')) {
          return <h2 key={index} className="text-3xl font-bold text-gray-900 mt-6 mb-3">{line.substring(3)}</h2>;
        } else if (line.startsWith('### ')) {
          return <h3 key={index} className="text-2xl font-bold text-gray-900 mt-4 mb-2">{line.substring(4)}</h3>;
        } else if (line.startsWith('- ')) {
          return <li key={index} className="ml-6 mb-2 text-gray-700">{line.substring(2)}</li>;
        } else if (line.trim() === '') {
          return <br key={index} />;
        } else {
          return <p key={index} className="mb-4 text-gray-700 leading-relaxed">{line}</p>;
        }
      });
  };

  return (
    <>
      <SEO
        title={title}
        description={description}
        url={`https://snapfolioo.com/guides/${slug}`}
        type="article"
        schema={articleSchema}
      />
      
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        {/* Header de l'article */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="px-3 py-1 bg-white/20 text-white rounded-full text-sm font-medium">
                {category}
              </span>
              <span className="text-indigo-200 text-sm">⏱️ {readTime}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {title}
            </h1>
            <p className="text-xl text-indigo-100">
              {description}
            </p>
            <div className="mt-6 flex items-center gap-4 text-sm text-indigo-200">
              <span>📅 Publié le {new Date(datePublished).toLocaleDateString('fr-FR')}</span>
              <span>✏️ Mis à jour le {new Date(dateModified).toLocaleDateString('fr-FR')}</span>
            </div>
          </div>
        </div>

        {/* Contenu de l'article */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <article className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="prose prose-lg max-w-none">
              {renderContent(content)}
            </div>

            {/* CTA après l'article */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-8 text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Prêt à mettre en pratique ?
                </h3>
                <p className="text-gray-700 mb-6">
                  Commencez à créer votre portfolio professionnel gratuitement avec Snapfolioo.
                </p>
                <button
                  onClick={() => window.location.href = '/auth'}
                  className="inline-block bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-lg font-bold hover:from-indigo-700 hover:to-purple-700 transition-all transform hover:scale-105"
                >
                  Créer Mon Portfolio Gratuitement →
                </button>
              </div>
            </div>

            {/* Partage social */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <h4 className="text-lg font-bold text-gray-900 mb-4">
                Partager cet article
              </h4>
              <div className="flex gap-4">
                <button
                  onClick={() => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(window.location.href)}`, '_blank')}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  🐦 Twitter
                </button>
                <button
                  onClick={() => window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`, '_blank')}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors"
                >
                  💼 LinkedIn
                </button>
                <button
                  onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank')}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  📘 Facebook
                </button>
              </div>
            </div>
          </article>

          {/* Articles similaires */}
          <div className="mt-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Articles similaires
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <button
                onClick={() => window.location.href = '/guides/creer-cv-moderne'}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all text-left"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                    CV
                  </span>
                  <span className="text-gray-500 text-sm">⏱️ 10 min</span>
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">
                  Guide complet: Créer un CV moderne sans code
                </h4>
                <p className="text-gray-600 text-sm">
                  Apprenez à créer un CV professionnel et moderne sans aucune connaissance en code.
                </p>
              </button>
              <button
                onClick={() => window.location.href = '/guides/creer-banniere-linkedin'}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all text-left"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                    LinkedIn
                  </span>
                  <span className="text-gray-500 text-sm">⏱️ 7 min</span>
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">
                  Comment créer une bannière LinkedIn professionnelle
                </h4>
                <p className="text-gray-600 text-sm">
                  Tutoriel complet pour créer une bannière LinkedIn qui attire l'attention.
                </p>
              </button>
            </div>
          </div>

          {/* Retour aux guides */}
          <div className="mt-12 text-center">
            <button
              onClick={() => window.location.href = '/guides'}
              className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-medium"
            >
              ← Retour aux guides
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

// Exemple de contenu pour le guide "Comment créer un portfolio professionnel en 5 minutes"
export const sampleGuideContent = `# Introduction

Créer un portfolio professionnel est essentiel dans le monde numérique d'aujourd'hui. Que vous soyez développeur, designer, photographe ou tout autre professionnel créatif, un portfolio bien conçu peut faire la différence entre être remarqué ou passer inaperçu.

Avec Snapfolioo, vous pouvez créer un portfolio professionnel en seulement 5 minutes, sans aucune connaissance en code. Ce guide vous montrera comment.

## Pourquoi un portfolio est-il important ?

Un portfolio professionnel permet de :

- **Montrer vos compétences** : Présentez vos projets et réalisations de manière visuelle
- **Construire votre crédibilité** : Démontrez votre expertise à travers des exemples concrets
- **Attirer des opportunités** : Les recruteurs et clients recherchent activement des portfolios
- **Vous différencier** : Un portfolio unique vous distingue de la concurrence

## Étape 1: Inscrivez-vous gratuitement

La première étape consiste à créer votre compte Snapfolioo. C'est gratuit et ne prend que 30 secondes.

1. Rendez-vous sur snapfolioo.com
2. Cliquez sur "Commencer gratuitement"
3. Remplissez vos informations de base
4. Vérifiez votre email

## Étape 2: Choisissez votre template

Snapfolioo propose plus de 15 templates professionnels, conçus pour différents métiers :

- **Templates développeur** : Pour les développeurs web, mobile, fullstack
- **Templates designer** : Pour les designers UI/UX, graphistes
- **Templates créatifs** : Pour les photographes, artistes, créateurs
- **Templates business** : Pour les consultants, entrepreneurs

Choisissez celui qui correspond le mieux à votre style et à votre profession.

## Étape 3: Personnalisez votre portfolio

Une fois votre template choisi, personnalisez-le :

### Ajoutez votre photo de profil
Une photo professionnelle de bonne qualité inspire confiance.

### Rédigez votre bio
Présentez-vous en quelques phrases claires. Mentionnez :
- Votre nom et titre
- Vos compétences principales
- Votre passion
- Ce que vous recherchez

### Mettez en avant vos projets
Ajoutez vos meilleurs projets avec :
- Un titre accrocheur
- Une description claire
- Des images ou captures d'écran
- Les technologies utilisées
- Un lien vers le projet (si applicable)

### Ajoutez vos compétences
Listez vos compétences techniques et soft skills. Utilisez des icônes pour plus de visibilité.

### Incluez vos coordonnées
Facilitez la prise de contact :
- Email professionnel
- Lien LinkedIn
- Lien GitHub (pour les développeurs)
- Autres réseaux sociaux pertinents

## Étape 4: Prévisualisez et ajustez

Avant de publier, prévisualisez votre portfolio sur différents appareils :

- **Desktop** : Vérifiez la mise en page sur grand écran
- **Tablette** : Testez sur iPad et autres tablettes
- **Mobile** : Assurez-vous que tout est lisible sur smartphone

Ajustez les couleurs, polices et espacements si nécessaire.

## Étape 5: Publiez et partagez

Une fois satisfait de votre portfolio :

1. Cliquez sur "Publier"
2. Choisissez votre URL personnalisée
3. Partagez votre portfolio sur LinkedIn, Twitter, etc.
4. Ajoutez-le à votre CV et signature email

## Conseils pour un portfolio réussi

### Soyez sélectif
Ne montrez que vos meilleurs projets. La qualité prime sur la quantité.

### Racontez une histoire
Chaque projet doit avoir un contexte, un défi et une solution.

### Mettez à jour régulièrement
Ajoutez vos nouveaux projets et retirez les anciens qui ne sont plus pertinents.

### Optimisez pour les recruteurs
Utilisez des mots-clés pertinents pour votre industrie.

### Testez sur mobile
Plus de 50% des visiteurs consultent sur mobile. Assurez-vous que votre portfolio est responsive.

## Conclusion

Créer un portfolio professionnel n'a jamais été aussi simple. Avec Snapfolioo, vous pouvez avoir un portfolio moderne et professionnel en seulement 5 minutes.

Commencez dès maintenant et boostez votre carrière !

## FAQ

### Snapfolioo est-il vraiment gratuit ?
Oui, Snapfolioo est 100% gratuit. Aucune carte bancaire n'est requise.

### Puis-je changer de template plus tard ?
Oui, vous pouvez changer de template à tout moment sans perdre votre contenu.

### Mon portfolio est-il hébergé gratuitement ?
Oui, votre portfolio est hébergé gratuitement sur snapfolioo.com avec une URL personnalisée.

### Puis-je exporter mon portfolio ?
Oui, vous pouvez exporter votre portfolio en HTML pour l'héberger sur votre propre domaine.

### Combien de projets puis-je ajouter ?
Vous pouvez ajouter un nombre illimité de projets à votre portfolio.`;
