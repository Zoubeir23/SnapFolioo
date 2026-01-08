# Guide de Migration Supabase

## Problème Actuel

L'application tente d'accéder à la table `analytics` qui n'existe pas encore dans votre base de données Supabase, ce qui génère des erreurs 404.

## Solution : Appliquer les Migrations

### Méthode 1 : Via le Dashboard Supabase (Recommandé)

1. **Accédez au Dashboard**
   - Allez sur https://supabase.com/dashboard
   - Connectez-vous à votre compte
   - Sélectionnez votre projet

2. **Ouvrez l'éditeur SQL**
   - Dans le menu de gauche, cliquez sur "SQL Editor"
   - Créez une nouvelle requête

3. **Appliquez les migrations dans l'ordre**

   Les migrations sont dans le dossier `supabase/migrations/`. Exécutez-les dans cet ordre :

   ```
   ✅ 20251215165630_create_portfolios_table.sql (probablement déjà appliqué)
   ✅ 002_create_storage_bucket.sql
   ❌ 003_create_analytics.sql (MANQUANT - cause les erreurs 404)
   ❌ 004_create_versions.sql
   ❌ 005_create_collaborators.sql
   ❌ 006_add_validation_functions.sql
   ❌ 007_improve_rls_policies.sql
   ❌ 009_fix_delete_policy_conflict.sql
   ✅ 20250127120000_create_resumes_table.sql (probablement déjà appliqué)
   ✅ 20250128000000_create_banners_table.sql (probablement déjà appliqué)
   ❌ 20250201000000_add_resume_workflow_columns.sql
   ```

4. **Pour chaque migration manquante :**
   - Ouvrez le fichier `.sql` dans votre éditeur
   - Copiez tout le contenu
   - Collez dans l'éditeur SQL de Supabase
   - Cliquez sur "Run" ou appuyez sur Ctrl+Enter
   - Vérifiez qu'il n'y a pas d'erreur

### Méthode 2 : Via Supabase CLI (Pour les utilisateurs avancés)

1. **Installer Supabase CLI**
   ```bash
   npm install -g supabase
   ```

2. **Se connecter à Supabase**
   ```bash
   npx supabase login
   ```

3. **Lier votre projet**
   ```bash
   npx supabase link --project-ref votre-project-ref
   ```

   Votre `project-ref` se trouve dans l'URL de votre projet Supabase :
   `https://supabase.com/dashboard/project/[votre-project-ref]`

4. **Appliquer les migrations**
   ```bash
   npx supabase db push
   ```

### Méthode 3 : Script de vérification

Un script a été créé pour vous aider à identifier quelles migrations doivent être appliquées :

```bash
npx tsx scripts/apply-migrations.ts
```

Ce script :
- Liste toutes les migrations disponibles
- Affiche leur contenu
- Vérifie quelles tables existent déjà
- Vous guide sur les prochaines étapes

## Vérifier que les migrations sont appliquées

Après avoir appliqué les migrations, rechargez votre application. Les erreurs 404 dans la console devraient disparaître.

Vous pouvez également vérifier dans le Dashboard Supabase :
1. Allez dans "Table Editor"
2. Vérifiez que la table `analytics` est présente dans la liste

## Migration Prioritaire : analytics

Si vous voulez résoudre rapidement le problème des erreurs 404, commencez par appliquer uniquement cette migration :

**Fichier : `supabase/migrations/003_create_analytics.sql`**

```sql
-- Create analytics table
CREATE TABLE IF NOT EXISTS analytics (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  portfolio_id UUID REFERENCES portfolios(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL,
  event_data JSONB,
  user_agent TEXT,
  ip_address TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for faster queries
CREATE INDEX analytics_portfolio_id_idx ON analytics(portfolio_id);
CREATE INDEX analytics_created_at_idx ON analytics(created_at);
CREATE INDEX analytics_event_type_idx ON analytics(event_type);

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

## Notes Importantes

- Les migrations doivent être appliquées dans l'ordre pour éviter les erreurs de dépendances
- Si une migration échoue, lisez le message d'erreur pour comprendre la cause
- Certaines migrations peuvent dépendre de tables créées par des migrations précédentes
- Sauvegardez toujours votre base de données avant d'appliquer des migrations en production

## Besoin d'aide ?

Si vous rencontrez des problèmes :
1. Vérifiez les logs d'erreur dans le Dashboard Supabase
2. Assurez-vous que votre projet Supabase est actif
3. Vérifiez que vous avez les permissions nécessaires (rôle admin/owner)
