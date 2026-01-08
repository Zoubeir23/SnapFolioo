# Configuration des Migrations Supabase

## ⚠️ Tables manquantes détectées

Votre application nécessite certaines tables qui n'existent pas encore dans Supabase.

## 🔧 Solution rapide : Créer la table Analytics

### Via l'interface Supabase SQL Editor

1. Connectez-vous à [supabase.com](https://supabase.com)
2. Sélectionnez votre projet **SnapFolioo**
3. Allez dans **SQL Editor** (icône `</>` dans le menu latéral)
4. Cliquez sur **New Query**
5. Copiez-collez le SQL ci-dessous :

```sql
-- Create analytics table
CREATE TABLE IF NOT EXISTS analytics (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  portfolio_id UUID REFERENCES portfolios(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL, -- 'view', 'click', 'download'
  event_data JSONB,
  user_agent TEXT,
  ip_address TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS analytics_portfolio_id_idx ON analytics(portfolio_id);
CREATE INDEX IF NOT EXISTS analytics_created_at_idx ON analytics(created_at);
CREATE INDEX IF NOT EXISTS analytics_event_type_idx ON analytics(event_type);

-- RLS policies
ALTER TABLE analytics ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view analytics for their portfolios"
ON analytics FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM portfolios
    WHERE portfolios.id = analytics.portfolio_id
    AND portfolios.user_id = auth.uid()
  )
);

CREATE POLICY "Anyone can insert analytics"
ON analytics FOR INSERT
WITH CHECK (true);

-- Create a view for analytics summary
CREATE OR REPLACE VIEW analytics_summary AS
SELECT
  portfolio_id,
  event_type,
  DATE(created_at) as date,
  COUNT(*) as count
FROM analytics
GROUP BY portfolio_id, event_type, DATE(created_at);
```

6. Cliquez sur **Run** (ou `Ctrl+Enter`)
7. Vérifiez que le message de succès apparaît
8. Rechargez votre application

## 📊 Vérifier que la table existe

Dans le SQL Editor, exécutez :

```sql
SELECT * FROM analytics LIMIT 1;
```

Si aucune erreur n'apparaît, la table est créée ! ✅

## 🚀 Alternative : Supabase CLI (recommandé pour production)

Si vous voulez gérer les migrations proprement :

```bash
# Installer Supabase CLI
npm install -g supabase

# Se connecter
supabase login

# Lier le projet
supabase link --project-ref votre-project-ref

# Appliquer toutes les migrations
supabase db push
```

## 📝 Note

L'application fonctionne maintenant **sans** la table analytics (les stats seront à 0), mais il est recommandé de la créer pour tracker les vues des portfolios.
