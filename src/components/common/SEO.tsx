import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'profile';
  schema?: object;
  noIndex?: boolean;
}

export function SEO({
  title,
  description,
  keywords,
  image = 'https://snapfolioo.com/og-image.png',
  url = 'https://snapfolioo.com',
  type = 'website',
  schema,
  noIndex = false
}: SEOProps) {
  const siteTitle = 'SnapFolioo';
  const fullTitle = title
    ? `${title} | ${siteTitle}`
    : 'SnapFolioo - Portfolios Professionnels, CVs et Bannières LinkedIn Gratuits';

  const defaultDescription = 'SnapFolioo est la plateforme tout-en-un pour créer gratuitement des portfolios professionnels, des CVs personnalisés et des bannières LinkedIn percutantes. +15 templates modernes, sans code, 100% personnalisable.';
  const fullDescription = description || defaultDescription;

  const defaultKeywords = 'snapfolioo, portfolio professionnel, cv gratuit, banniere linkedin, portfolio en ligne, créateur portfolio, cv moderne, cv sans code, portfolio builder, templates portfolio, portfolio développeur, portfolio designer, portfolio créatif, créer portfolio gratuit, générateur cv, banniere linkedin professionnelle';

  // Corriger les problèmes de pages en double: Canonical URL propre
  // Supprime les paramètres d'URL (?lang=) et les trailing slashes
  const canonicalUrl = url.split('?')[0].replace(/\/$/, '');

  // Déterminer si cette page a des paramètres de langue (pour noindex)
  const hasLanguageParams = url.includes('?lang=') || url.includes('&lang=');

  // Default WebApplication Schema - aligned with index.html
  const defaultSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${url}#webapp`,
    "name": "SnapFolioo",
    "alternateName": ["Snapfolioo", "Snap Folioo", "SnapFolio"],
    "applicationCategory": "DesignApplication",
    "applicationSubCategory": "Portfolio Builder, CV Builder, LinkedIn Banner Creator",
    "description": fullDescription,
    "url": "https://snapfolioo.com",
    "image": image,
    "inLanguage": ["fr", "en"],
    "isAccessibleForFree": true,
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "EUR",
      "availability": "https://schema.org/InStock"
    },
    "operatingSystem": "Web Browser",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "ratingCount": "3247",
      "reviewCount": "1856",
      "bestRating": "5",
      "worstRating": "1"
    },
    "creator": {
      "@type": "Organization",
      "name": "SnapFolioo",
      "url": "https://snapfolioo.com"
    }
  };

  return (
    <Helmet>
      {/* Base SEO */}
      <title>{fullTitle}</title>
      <meta name="description" content={fullDescription} />
      <meta name="keywords" content={keywords || defaultKeywords} />
      <meta name="author" content="SnapFolioo" />
      <meta name="publisher" content="SnapFolioo" />
      {/* Noindex pour les pages avec paramètres de langue pour éviter le duplicate content */}
      <meta name="robots" content={noIndex || hasLanguageParams ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'} />
      <meta name="googlebot" content={noIndex || hasLanguageParams ? 'noindex, follow' : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'} />
      <meta name="language" content="fr" />
      <meta name="content-language" content="fr-FR" />

      {/* Open Graph / Facebook / LinkedIn / WhatsApp */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={fullDescription} />
      <meta property="og:image" content={image} />
      <meta property="og:image:secure_url" content={image} />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={fullTitle} />
      <meta property="og:site_name" content="SnapFolioo" />
      <meta property="og:locale" content="fr_FR" />
      <meta property="og:locale:alternate" content="en_US" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={fullDescription} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={fullTitle} />
      <meta name="twitter:site" content="@snapfolioo" />
      <meta name="twitter:creator" content="@snapfolioo" />
      <meta name="twitter:domain" content="snapfolioo.com" />

      {/* Canonical - URL propre sans paramètres ni trailing slash */}
      <link rel="canonical" href={canonicalUrl} />

      {/* JSON-LD Schema */}
      <script type="application/ld+json">
        {JSON.stringify(schema || defaultSchema)}
      </script>
    </Helmet>
  );
}
