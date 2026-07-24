// Schema.org JSON-LD generators for different page types

export const homePageSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "SnapFolioo",
  "alternateName": "Snapfolioo - Créateur de Portfolio",
  "applicationCategory": "DesignApplication",
  "description": "Créez votre portfolio professionnel en ligne gratuitement. Templates modernes, bannières LinkedIn personnalisables et CV interactifs pour développeurs et créatifs.",
  "url": "https://snapfolioo.com",
  "operatingSystem": "Web Browser",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "EUR",
    "availability": "https://schema.org/InStock"
  },
  "featureList": [
    "Templates de portfolio modernes",
    "Éditeur de bannières LinkedIn",
    "Créateur de CV interactifs",
    "Personnalisation complète",
    "Export en plusieurs formats",
    "Responsive design"
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "reviewCount": "127",
    "bestRating": "5",
    "worstRating": "1"
  }
};

export const templatesPageSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "Templates de Portfolio Professionnels",
  "description": "Découvrez notre collection de templates de portfolio professionnels. Modernes, minimaux, créatifs et luxueux - trouvez le style parfait pour votre marque.",
  "url": "https://snapfolioo.com/templates",
  "isPartOf": {
    "@type": "WebSite",
    "name": "SnapFolioo",
    "url": "https://snapfolioo.com"
  }
};

export const createPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Créer un Portfolio - Éditeur en Ligne",
  "description": "Créez votre portfolio professionnel avec notre éditeur en ligne intuitif. Choisissez un template, personnalisez et publiez en quelques minutes.",
  "url": "https://snapfolioo.com/create",
  "isPartOf": {
    "@type": "WebSite",
    "name": "SnapFolioo",
    "url": "https://snapfolioo.com"
  }
};
