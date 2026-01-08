import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'profile';
  schema?: any; // JSON-LD schema data
}

export function SEO({
  title,
  description,
  keywords,
  image = 'https://snapfolioo.com/og-image.png',
  url = 'https://snapfolioo.com',
  type = 'website',
  schema
}: SEOProps) {
  const siteTitle = 'SnapFolioo';
  const fullTitle = title ? `${title} | ${siteTitle}` : 'SnapFolioo - Créateur de Portfolio Professionnel';
  const defaultDescription = 'Créez votre portfolio professionnel en ligne gratuitement. Templates modernes, bannières LinkedIn personnalisables et CV interactifs pour développeurs et créatifs.';
  const fullDescription = description || defaultDescription;

  // Default Organization Schema
  const defaultSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "SnapFolioo",
    "applicationCategory": "DesignApplication",
    "description": defaultDescription,
    "url": "https://snapfolioo.com",
    "image": image,
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "operatingSystem": "Web Browser",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "127"
    }
  };

  return (
    <Helmet>
      {/* Base SEO */}
      <title>{fullTitle}</title>
      <meta name="description" content={fullDescription} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="author" content="SnapFolioo" />
      <meta name="robots" content="index, follow" />
      <meta name="language" content="French" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={fullDescription} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:site_name" content="SnapFolioo" />
      <meta property="og:locale" content="fr_FR" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={fullDescription} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:site" content="@SnapFolioo" />
      <meta name="twitter:creator" content="@SnapFolioo" />

      {/* Canonical */}
      <link rel="canonical" href={url} />

      {/* JSON-LD Schema */}
      <script type="application/ld+json">
        {JSON.stringify(schema || defaultSchema)}
      </script>
    </Helmet>
  );
}
