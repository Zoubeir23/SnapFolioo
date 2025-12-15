import { Portfolio } from '../lib/supabase';

export interface SEOConfig {
  title: string;
  description: string;
  keywords: string[];
  author: string;
  ogImage?: string;
  twitterHandle?: string;
  canonicalUrl?: string;
}

export function generateSEO(portfolio: Portfolio, baseUrl?: string): SEOConfig {
  const { profile_data, hero_data, skills, services } = portfolio;

  // Générer un titre SEO optimisé
  const title = `${profile_data.name} - ${profile_data.role} | Portfolio Professionnel`;

  // Générer une description SEO optimisée
  const description = profile_data.bio.length > 160
    ? profile_data.bio.substring(0, 157) + '...'
    : profile_data.bio || `Portfolio professionnel de ${profile_data.name}, ${profile_data.role}. Découvrez mes projets, compétences et expériences.`;

  // Générer des mots-clés basés sur les compétences et services
  const keywords = [
    profile_data.name,
    profile_data.role,
    ...skills,
    ...services.map(s => s.title),
    'portfolio',
    'professionnel',
  ].filter(Boolean);

  // URL canonique
  const canonicalUrl = baseUrl ? `${baseUrl}/${portfolio.slug}` : undefined;

  return {
    title,
    description,
    keywords,
    author: profile_data.name,
    ogImage: profile_data.avatar || hero_data.bgImage,
    canonicalUrl,
  };
}

export function generateMetaTags(seo: SEOConfig): string {
  return `
<!-- SEO Meta Tags -->
<meta name="description" content="${escapeHtml(seo.description)}">
<meta name="keywords" content="${seo.keywords.join(', ')}">
<meta name="author" content="${escapeHtml(seo.author)}">

<!-- Open Graph / Facebook -->
<meta property="og:type" content="website">
<meta property="og:title" content="${escapeHtml(seo.title)}">
<meta property="og:description" content="${escapeHtml(seo.description)}">
${seo.ogImage ? `<meta property="og:image" content="${seo.ogImage}">` : ''}
${seo.canonicalUrl ? `<meta property="og:url" content="${seo.canonicalUrl}">` : ''}

<!-- Twitter -->
<meta property="twitter:card" content="summary_large_image">
<meta property="twitter:title" content="${escapeHtml(seo.title)}">
<meta property="twitter:description" content="${escapeHtml(seo.description)}">
${seo.ogImage ? `<meta property="twitter:image" content="${seo.ogImage}">` : ''}
${seo.twitterHandle ? `<meta property="twitter:creator" content="${seo.twitterHandle}">` : ''}

${seo.canonicalUrl ? `<link rel="canonical" href="${seo.canonicalUrl}">` : ''}

<!-- Robots -->
<meta name="robots" content="index, follow">
<meta name="googlebot" content="index, follow">

<!-- Mobile -->
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#ffffff">
`;
}

export function generateStructuredData(portfolio: Portfolio, baseUrl?: string): string {
  const { profile_data, hero_data, services, projects } = portfolio;

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile_data.name,
    jobTitle: profile_data.role,
    description: profile_data.bio,
    email: profile_data.email,
    telephone: profile_data.phone,
    image: profile_data.avatar,
    url: baseUrl ? `${baseUrl}/${portfolio.slug}` : undefined,
    sameAs: Object.values(profile_data.socials).filter(Boolean),
    knowsAbout: portfolio.skills,
    hasOccupation: {
      '@type': 'Occupation',
      name: profile_data.role,
    },
  };

  return `
<script type="application/ld+json">
${JSON.stringify(structuredData, null, 2)}
</script>
`;
}

export function generateSitemap(portfolios: Portfolio[], baseUrl: string): string {
  const urls = portfolios
    .filter(p => p.is_published)
    .map(
      p => `
  <url>
    <loc>${baseUrl}/${p.slug}</loc>
    <lastmod>${new Date(p.updated_at).toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`
    )
    .join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>${urls}
</urlset>`;
}

export function generateRobotsTxt(baseUrl: string): string {
  return `User-agent: *
Allow: /

Sitemap: ${baseUrl}/sitemap.xml

# Disallow crawling of API routes
User-agent: *
Disallow: /api/
`;
}

function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}

export function analyzeSEO(portfolio: Portfolio): {
  score: number;
  issues: string[];
  recommendations: string[];
} {
  const issues: string[] = [];
  const recommendations: string[] = [];
  let score = 100;

  // Vérifier la bio
  if (!portfolio.profile_data.bio || portfolio.profile_data.bio.length < 50) {
    issues.push('La bio est trop courte (minimum 50 caractères recommandé)');
    score -= 10;
  }

  if (portfolio.profile_data.bio && portfolio.profile_data.bio.length > 160) {
    recommendations.push('La bio dépasse 160 caractères, elle sera tronquée dans les résultats de recherche');
  }

  // Vérifier les compétences
  if (portfolio.skills.length < 3) {
    issues.push('Ajoutez plus de compétences (minimum 3 recommandé)');
    score -= 10;
  }

  // Vérifier les projets
  if (portfolio.projects.length === 0) {
    issues.push('Aucun projet dans le portfolio');
    score -= 15;
  }

  // Vérifier les images
  if (!portfolio.hero_data.bgImage) {
    issues.push('Aucune image de fond pour la section hero');
    score -= 5;
  }

  if (!portfolio.profile_data.avatar) {
    issues.push('Aucun avatar défini');
    score -= 5;
  }

  // Vérifier les réseaux sociaux
  const socialCount = Object.values(portfolio.profile_data.socials).filter(s => s && s !== '#').length;
  if (socialCount === 0) {
    recommendations.push('Ajoutez des liens vers vos réseaux sociaux pour améliorer votre présence en ligne');
  }

  // Vérifier la publication
  if (!portfolio.is_published) {
    issues.push('Le portfolio n\'est pas publié - il ne sera pas indexé par les moteurs de recherche');
    score -= 20;
  }

  // Recommendations générales
  if (portfolio.blog_posts.length === 0) {
    recommendations.push('Ajoutez des articles de blog pour améliorer votre référencement et montrer votre expertise');
  }

  if (portfolio.testimonials.length === 0) {
    recommendations.push('Ajoutez des témoignages clients pour renforcer votre crédibilité');
  }

  if (portfolio.experience.length < 2) {
    recommendations.push('Détaillez votre parcours professionnel pour améliorer votre visibilité');
  }

  return {
    score: Math.max(0, score),
    issues,
    recommendations,
  };
}
