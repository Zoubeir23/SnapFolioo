import React from 'react';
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
    : 'SnapFolioo | Createur de Portfolio Professionnel Gratuit';

  const defaultDescription = 'SnapFolioo est le createur de portfolio #1 en France. Creez gratuitement un portfolio professionnel avec +15 templates modernes. Parfait pour developpeurs, designers et creatifs. Sans code, 100% personnalisable.';
  const fullDescription = description || defaultDescription;

  const defaultKeywords = 'snapfolioo, portfolio en ligne, createur portfolio gratuit, portfolio professionnel, portfolio builder, templates portfolio, portfolio developpeur, portfolio designer, portfolio photographe, portfolio creatif';

  // Default WebApplication Schema - aligned with index.html
  const defaultSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${url}#webapp`,
    "name": "SnapFolioo",
    "alternateName": ["Snapfolioo", "Snap Folioo", "SnapFolio"],
    "applicationCategory": "DesignApplication",
    "applicationSubCategory": "Portfolio Builder",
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
      <meta name="robots" content={noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'} />
      <meta name="googlebot" content={noIndex ? 'noindex, nofollow' : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'} />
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

      {/* Canonical */}
      <link rel="canonical" href={url} />

      {/* JSON-LD Schema */}
      <script type="application/ld+json">
        {JSON.stringify(schema || defaultSchema)}
      </script>
    </Helmet>
  );
}
