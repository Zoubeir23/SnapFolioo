# 🚨 CORRECTION URGENTE - Récursion Infinie RLS

## Problème Critique

Votre application affiche l'erreur suivante :
```
infinite recursion detected in policy for relation "portfolios"
```

Cela empêche **complètement** l'accès à vos portfolios. C'est un problème de politiques RLS (Row Level Security) en conflit dans Supabase.

## Solution Immédiate (5 minutes)

### Étape 1 : Accéder au Dashboard Supabase

1. Allez sur https://supabase.com/dashboard
2. Connectez-vous
3. Sélectionnez votre projet **SnapFolioo**
4. Cliquez sur **SQL Editor** dans le menu de gauche

### Étape 2 : Exécuter la Correction

1. Dans le SQL Editor, créez une **Nouvelle Requête**
2. Copiez-collez **TOUT** le code ci-dessous :

```sql
-- ============================================================================
-- FIX URGENT: Correction de la récursion infinie dans les politiques RLS
-- ============================================================================

-- 1. Supprimer TOUTES les politiques existantes sur portfolios
DROP POLICY IF EXISTS "Users can view own portfolios" ON portfolios;
DROP POLICY IF EXISTS "Users can create own portfolios" ON portfolios;
DROP POLICY IF EXISTS "Users can update own portfolios" ON portfolios;
DROP POLICY IF EXISTS "Users can delete own portfolios" ON portfolios;
DROP POLICY IF EXISTS "Anyone can view published portfolios" ON portfolios;
DROP POLICY IF EXISTS "Anyone can view published portfolios by slug" ON portfolios;
DROP POLICY IF EXISTS "Public portfolios are viewable by everyone" ON portfolios;
DROP POLICY IF EXISTS "enable_read_access_for_authenticated" ON portfolios;
DROP POLICY IF EXISTS "enable_insert_access_for_authenticated" ON portfolios;
DROP POLICY IF EXISTS "enable_update_access_for_authenticated" ON portfolios;
DROP POLICY IF EXISTS "enable_delete_access_for_authenticated" ON portfolios;

-- 2. Supprimer la fonction problématique qui cause la récursion
DROP FUNCTION IF EXISTS check_portfolio_permission(uuid);

-- 3. Réactiver RLS
ALTER TABLE portfolios ENABLE ROW LEVEL SECURITY;

-- 4. Recréer les politiques de manière SIMPLE et SANS RÉCURSION

-- SELECT: Les utilisateurs peuvent voir leurs propres portfolios
CREATE POLICY "portfolios_select_own"
  ON portfolios FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- SELECT: Tout le monde peut voir les portfolios publiés
CREATE POLICY "portfolios_select_published"
  ON portfolios FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

-- INSERT: Les utilisateurs peuvent créer leurs propres portfolios
CREATE POLICY "portfolios_insert_own"
  ON portfolios FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- UPDATE: Les utilisateurs peuvent modifier leurs propres portfolios
CREATE POLICY "portfolios_update_own"
  ON portfolios FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- DELETE: Les utilisateurs peuvent supprimer leurs propres portfolios
CREATE POLICY "portfolios_delete_own"
  ON portfolios FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- 5. Vérifier que les index existent (pour de meilleures performances)
CREATE INDEX IF NOT EXISTS idx_portfolios_user_id ON portfolios(user_id);
CREATE INDEX IF NOT EXISTS idx_portfolios_slug ON portfolios(slug);
CREATE INDEX IF NOT EXISTS idx_portfolios_published ON portfolios(is_published);
CREATE INDEX IF NOT EXISTS idx_portfolios_user_published ON portfolios(user_id, is_published)
  WHERE is_published = true;
```

3. Cliquez sur **Run** (ou appuyez sur `Ctrl+Enter`)
4. Vérifiez qu'il y a un message de succès ✅

### Étape 3 : Vérifier la Correction

1. Rechargez votre application web (F5 ou Ctrl+R)
2. L'erreur "infinite recursion" devrait avoir **disparu**
3. Vous devriez pouvoir voir vos portfolios

## Que s'est-il passé ?

### Cause du Problème

La migration `007_improve_rls_policies.sql` a créé une fonction `check_portfolio_permission()` qui fait un SELECT sur la table `portfolios`. Si cette fonction est utilisée dans une politique RLS, cela crée une boucle infinie :

```
Politique RLS → Fonction → SELECT portfolios → Politique RLS → Fonction → ...
```

### Solution Appliquée

1. ✅ Suppression de toutes les anciennes politiques en conflit
2. ✅ Suppression de la fonction récursive `check_portfolio_permission`
3. ✅ Recréation de politiques RLS simples et directes
4. ✅ Pas de fonction qui fait des SELECT dans les politiques

### Nouvelles Politiques (Sécurisées)

- **SELECT** : Vous voyez vos portfolios OU les portfolios publiés
- **INSERT** : Vous créez uniquement vos portfolios
- **UPDATE** : Vous modifiez uniquement vos portfolios
- **DELETE** : Vous supprimez uniquement vos portfolios

## Vérification Complète

Après avoir appliqué le fix, testez :

1. ✅ Charger le dashboard → devrait afficher vos portfolios
2. ✅ Créer un nouveau portfolio → devrait fonctionner
3. ✅ Modifier un portfolio → devrait fonctionner
4. ✅ Supprimer un portfolio → devrait fonctionner
5. ✅ Voir un portfolio publié (sans connexion) → devrait fonctionner

## Prévention Future

Pour éviter ce problème à l'avenir :

1. **Jamais** de fonction qui fait un SELECT sur la même table dans une politique RLS
2. **Toujours** tester les migrations sur un environnement de dev avant production
3. **Utiliser** des politiques simples et directes
4. **Éviter** les conditions complexes dans les politiques RLS

## Si le Problème Persiste

Si après avoir appliqué le fix, vous avez toujours l'erreur :

1. Vérifiez dans le Dashboard Supabase → **Database** → **Policies**
2. Assurez-vous qu'il n'y a que 5 politiques sur `portfolios` :
   - `portfolios_select_own`
   - `portfolios_select_published`
   - `portfolios_insert_own`
   - `portfolios_update_own`
   - `portfolios_delete_own`
3. Si vous voyez d'autres politiques, supprimez-les manuellement
4. Si le problème persiste, contactez le support Supabase

## Fichier de Migration

Le fix a été sauvegardé dans :
```
supabase/migrations/999_fix_infinite_recursion.sql
```

Vous pouvez l'appliquer ultérieurement via Supabase CLI avec :
```bash
npx supabase db push
```

## Support

Si vous avez besoin d'aide, ouvrez une issue avec :
- La capture d'écran de l'erreur
- La liste des politiques RLS actuelles (Dashboard → Database → Policies)
- Les logs Supabase (Dashboard → Logs)
