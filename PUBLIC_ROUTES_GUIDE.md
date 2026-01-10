# Guide des Routes Publiques et Analytics

Ce guide explique comment utiliser le système de routes publiques et de compteur de vues pour Snapfolioo.

## 📋 Vue d'ensemble

Le système permet de:
- ✅ Partager des portfolios publiquement sans authentification
- ✅ Tracker les vues avec compteur en temps réel
- ✅ Éviter le double comptage (1 vue par utilisateur par jour)
- ✅ Analytics détaillés (optionnel)
- ✅ Liens courts avec slugs personnalisés

## 🔗 Formats d'URL publiques

### Portfolio avec slug (recommandé)
```
https://snapfolioo.com/?portfolio=john-doe
```

### Portfolio avec ID
```
https://snapfolioo.com/?p=uuid-du-portfolio
```

### CV (resume)
```
https://snapfolioo.com/?resume=uuid-du-cv
```

## 🗄️ Base de données - Migration SQL

Exécutez le fichier de migration sur Supabase:

```bash
# Via Supabase CLI
supabase db push

# Ou via le dashboard Supabase SQL Editor
# Copiez le contenu de: supabase/migrations/001_add_analytics_views.sql
```

### Colonnes ajoutées aux tables

#### Table `portfolios`:
- `views_count` (INTEGER) - Nombre total de vues
- `shares_count` (INTEGER) - Nombre de partages
- `clicks_count` (INTEGER) - Nombre de clics
- `last_viewed_at` (TIMESTAMPTZ) - Dernière vue

#### Table `resumes`:
- `views_count` (INTEGER) - Nombre de vues
- `downloads_count` (INTEGER) - Nombre de téléchargements
- `shares_count` (INTEGER) - Nombre de partages
- `last_viewed_at` (TIMESTAMPTZ) - Dernière vue

### Fonctions RPC créées

```sql
-- Incrémenter les vues de portfolio
SELECT increment_portfolio_views('uuid-du-portfolio');

-- Incrémenter les partages
SELECT increment_portfolio_shares('uuid-du-portfolio');

-- Incrémenter les clics
SELECT increment_portfolio_clicks('uuid-du-portfolio');

-- Tracking événement détaillé (optionnel)
SELECT track_portfolio_event(
  'uuid-du-portfolio',
  'view',
  '{"device": "mobile", "source": "twitter"}'::jsonb
);
```

## 💻 Intégration dans le code

### 1. Composant PublicPortfolio

Le composant `PublicPortfolio` est automatiquement chargé quand on accède à une URL avec paramètres:

```typescript
// src/App.tsx gère automatiquement le routing
// Pas besoin de configuration supplémentaire

// Le composant:
// - Charge le portfolio depuis Supabase
// - Incrémente les vues (1x par jour par utilisateur)
// - Affiche le compteur en temps réel
// - Permet le partage
```

### 2. Bouton de partage dans le Dashboard

Ajoutez le composant `ShareButton` dans vos cartes de portfolio:

```typescript
import { ShareButton } from '../common/ShareButton';

// Dans votre liste de portfolios
<ShareButton
  id={portfolio.id}
  slug={portfolio.slug}
  type="portfolio"
  title={portfolio.title}
  variant="icon" // ou "default" ou "text"
/>
```

### 3. Afficher les stats dans le Dashboard

```typescript
import { Eye, Share2, MousePointerClick } from 'lucide-react';

// Afficher les stats
<div className="flex items-center gap-4 text-sm text-neutral-600">
  <span className="flex items-center gap-1">
    <Eye className="w-4 h-4" />
    {portfolio.views_count || 0} vues
  </span>
  <span className="flex items-center gap-1">
    <Share2 className="w-4 h-4" />
    {portfolio.shares_count || 0} partages
  </span>
</div>
```

## 🔒 Sécurité et Permissions

### Row Level Security (RLS)

Les policies sont configurées automatiquement:

```sql
-- Lecture publique des portfolios publiés
CREATE POLICY "Public portfolios are viewable by anyone"
  ON portfolios
  FOR SELECT
  USING (is_published = true);

-- Les utilisateurs peuvent voir leurs propres analytics
CREATE POLICY "Users can view their own portfolio analytics"
  ON portfolio_analytics
  FOR SELECT
  USING (
    portfolio_id IN (
      SELECT id FROM portfolios WHERE user_id = auth.uid()
    )
  );
```

### Prévention du double comptage

Le système utilise localStorage pour éviter de compter plusieurs fois la même personne:

```typescript
// Dans PublicPortfolio.tsx
const viewKey = `portfolio_${id}_viewed`;
const lastViewed = localStorage.getItem(viewKey);
const today = new Date().toDateString();

if (lastViewed === today) {
  // Déjà vu aujourd'hui, ne pas compter
  return;
}
```

## 📊 Analytics détaillés (optionnel)

La table `portfolio_analytics` permet un tracking plus détaillé:

```typescript
// Tracker un événement personnalisé
await supabase.rpc('track_portfolio_event', {
  portfolio_id: portfolio.id,
  event_type: 'view', // 'view', 'share', 'click', 'contact'
  event_data: {
    source: 'twitter',
    device: 'mobile',
    referer: document.referer
  }
});
```

### Requêtes analytics utiles

```sql
-- Vues par jour (7 derniers jours)
SELECT
  DATE(created_at) as date,
  COUNT(*) as views
FROM portfolio_analytics
WHERE portfolio_id = 'uuid'
  AND event_type = 'view'
  AND created_at >= NOW() - INTERVAL '7 days'
GROUP BY DATE(created_at)
ORDER BY date DESC;

-- Top 10 portfolios les plus vus
SELECT
  p.title,
  p.views_count
FROM portfolios p
WHERE p.is_published = true
ORDER BY p.views_count DESC
LIMIT 10;

-- Stats agrégées par utilisateur
SELECT
  u.email,
  COUNT(DISTINCT p.id) as total_portfolios,
  SUM(p.views_count) as total_views,
  AVG(p.views_count) as avg_views_per_portfolio
FROM auth.users u
LEFT JOIN portfolios p ON p.user_id = u.id
WHERE p.is_published = true
GROUP BY u.email
ORDER BY total_views DESC;
```

## 🎨 Personnalisation de l'apparence publique

### Désactiver le footer "Créé avec SnapFolioo"

Modifiez `src/components/public/PublicPortfolio.tsx`:

```typescript
// Commentez ou supprimez la section footer
{/*
<footer className="bg-white dark:bg-neutral-900 ...">
  ...
</footer>
*/}
```

### Personnaliser le thème

Le portfolio public hérite du thème défini dans le portfolio:

```typescript
// Le StyleConfig du portfolio est appliqué automatiquement
// via PortfolioPreview
<PortfolioPreview portfolio={portfolio} />
```

## 🚀 SEO et Partage Social

Le composant PublicPortfolio génère automatiquement les meta tags:

```typescript
<SEO
  title={portfolio.title}
  description={portfolio.profile_data?.bio}
  url={publicUrl}
  image={portfolio.hero_data?.backgroundImage}
  type="profile"
/>
```

### Open Graph pour réseaux sociaux

Les liens partagés sur Facebook, Twitter, LinkedIn afficheront:
- Titre du portfolio
- Description (bio)
- Image de couverture
- URL canonique

## 📱 Exemple d'intégration complète

### Dans le Dashboard des portfolios

```typescript
import { ShareButton, PublicLinkDisplay } from '../common/ShareButton';
import { Eye, Share2 } from 'lucide-react';

function PortfolioCard({ portfolio }) {
  const publicUrl = portfolio.slug
    ? `${window.location.origin}/?portfolio=${portfolio.slug}`
    : `${window.location.origin}/?p=${portfolio.id}`;

  return (
    <div className="card">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold">{portfolio.title}</h3>
        <ShareButton
          id={portfolio.id}
          slug={portfolio.slug}
          type="portfolio"
          title={portfolio.title}
          variant="icon"
        />
      </div>

      {/* Stats */}
      <div className="flex items-center gap-4 mb-4">
        <span className="flex items-center gap-1 text-sm">
          <Eye className="w-4 h-4" />
          {portfolio.views_count || 0}
        </span>
        <span className="flex items-center gap-1 text-sm">
          <Share2 className="w-4 h-4" />
          {portfolio.shares_count || 0}
        </span>
      </div>

      {/* Lien public */}
      {portfolio.is_published && (
        <PublicLinkDisplay url={publicUrl} />
      )}

      {/* Actions */}
      <div className="flex gap-2 mt-4">
        <button onClick={() => window.open(publicUrl, '_blank')}>
          Prévisualiser
        </button>
        <button onClick={() => editPortfolio(portfolio.id)}>
          Modifier
        </button>
      </div>
    </div>
  );
}
```

## 🔧 Dépannage

### Les vues ne s'incrémentent pas

1. Vérifiez que la fonction RPC existe:
```sql
SELECT proname FROM pg_proc WHERE proname = 'increment_portfolio_views';
```

2. Vérifiez les permissions:
```sql
-- La fonction doit être SECURITY DEFINER
SELECT proname, prosecdef FROM pg_proc
WHERE proname = 'increment_portfolio_views';
```

3. Testez la fonction manuellement:
```sql
SELECT increment_portfolio_views('votre-uuid-ici');
```

### Le portfolio public ne s'affiche pas

1. Vérifiez que `is_published = true`:
```sql
SELECT id, title, is_published FROM portfolios WHERE slug = 'votre-slug';
```

2. Vérifiez les policies RLS:
```sql
-- Test en tant qu'anonymous
SET ROLE anon;
SELECT * FROM portfolios WHERE slug = 'votre-slug';
RESET ROLE;
```

### localStorage bloque les vues

Pour tester, videz le localStorage:
```javascript
// Console navigateur
localStorage.clear();
// Ou spécifiquement
localStorage.removeItem('portfolio_UUID_viewed');
```

## 📈 Métriques recommandées

### Dashboard d'analytics à créer

1. **Overview**:
   - Total des vues (tous portfolios)
   - Vues cette semaine
   - Taux de croissance

2. **Par portfolio**:
   - Graphique des vues (7/30 jours)
   - Sources de trafic
   - Taux de conversion (vues → contacts)

3. **Comparaison**:
   - Top 5 portfolios les plus vus
   - Performance relative

## 🎯 Prochaines étapes

Pour améliorer le système:

1. **Custom domains**: Permettre `portfolio.mondomaine.com`
2. **QR Codes**: Générer des QR codes pour portfolios
3. **Analytics avancés**: Heatmaps, scroll depth, time on page
4. **A/B Testing**: Tester différentes versions
5. **Notifications**: Alerter l'utilisateur des nouvelles vues

## 📚 Fichiers créés

- `src/components/public/PublicPortfolio.tsx` - Composant portfolio public
- `src/components/common/ShareButton.tsx` - Bouton de partage
- `supabase/migrations/001_add_analytics_views.sql` - Migration DB
- `src/App.tsx` - Routing mis à jour

## 🤝 Support

Pour toute question, consultez:
- [Documentation Supabase RLS](https://supabase.com/docs/guides/auth/row-level-security)
- [Supabase RPC Functions](https://supabase.com/docs/guides/database/functions)
