# 📋 Guide d'Application des Migrations de Sécurité

Ce guide explique comment appliquer les nouvelles migrations de sécurité à votre base de données Supabase.

## 🎯 Objectif

Les migrations suivantes améliorent la sécurité de l'application :
- **006_add_validation_functions.sql** : Validation côté serveur des données
- **007_improve_rls_policies.sql** : Amélioration des politiques RLS

## 📝 Prérequis

1. Accès au dashboard Supabase
2. Accès à l'éditeur SQL de Supabase
3. Backup de la base de données (recommandé)

## 🚀 Étapes d'Application

### Option 1 : Via Supabase Dashboard (Recommandé)

1. **Ouvrir Supabase Dashboard**
   - Allez sur https://app.supabase.com
   - Sélectionnez votre projet

2. **Ouvrir l'éditeur SQL**
   - Cliquez sur "SQL Editor" dans le menu de gauche
   - Cliquez sur "New query"

3. **Appliquer la migration 006**
   - Ouvrez le fichier `supabase/migrations/006_add_validation_functions.sql`
   - Copiez tout le contenu
   - Collez dans l'éditeur SQL
   - Cliquez sur "Run" (ou Ctrl+Enter)
   - Vérifiez qu'il n'y a pas d'erreurs

4. **Appliquer la migration 007**
   - Ouvrez le fichier `supabase/migrations/007_improve_rls_policies.sql`
   - Copiez tout le contenu
   - Collez dans l'éditeur SQL
   - Cliquez sur "Run"
   - Vérifiez qu'il n'y a pas d'erreurs

### Option 2 : Via Supabase CLI

Si vous avez Supabase CLI installé :

```bash
# Se connecter à Supabase
supabase login

# Lier le projet
supabase link --project-ref votre-project-ref

# Appliquer les migrations
supabase db push
```

## ✅ Vérification

### 1. Vérifier que les fonctions sont créées

Exécutez cette requête dans l'éditeur SQL :

```sql
SELECT routine_name, routine_type
FROM information_schema.routines
WHERE routine_schema = 'public'
AND routine_name LIKE 'validate%'
ORDER BY routine_name;
```

Vous devriez voir :
- `validate_slug`
- `validate_hero_data`
- `validate_profile_data`
- `validate_portfolio_data`
- `validate_url`

### 2. Vérifier que les triggers sont actifs

```sql
SELECT trigger_name, event_manipulation, event_object_table
FROM information_schema.triggers
WHERE event_object_table = 'portfolios';
```

Vous devriez voir :
- `validate_portfolio_trigger`
- `prevent_user_id_change_trigger`

### 3. Vérifier les politiques RLS

```sql
SELECT policyname, cmd, qual
FROM pg_policies
WHERE tablename = 'portfolios'
ORDER BY policyname;
```

Vous devriez voir la nouvelle politique :
- `Anyone can view published portfolios by slug`

### 4. Tester la validation

Testez avec un slug invalide (devrait échouer) :

```sql
-- Cette requête devrait échouer
INSERT INTO portfolios (user_id, slug, title)
VALUES (auth.uid(), 'INVALID SLUG!', 'Test');
```

Testez avec un slug valide (devrait réussir) :

```sql
-- Cette requête devrait réussir
INSERT INTO portfolios (user_id, slug, title)
VALUES (auth.uid(), 'valid-slug-123', 'Test Portfolio');
```

## ⚠️ Problèmes Potentiels

### Erreur : "function already exists"

Si vous obtenez cette erreur, c'est que la fonction existe déjà. Vous pouvez :
1. Supprimer l'ancienne fonction : `DROP FUNCTION IF EXISTS nom_fonction;`
2. Ou utiliser `CREATE OR REPLACE FUNCTION` (déjà dans le script)

### Erreur : "policy already exists"

Si vous obtenez cette erreur :
1. Supprimez l'ancienne politique : `DROP POLICY IF EXISTS "nom_politique" ON portfolios;`
2. Réexécutez la migration

### Erreur : "trigger already exists"

Si vous obtenez cette erreur :
1. Le script utilise déjà `DROP TRIGGER IF EXISTS`, donc cela ne devrait pas arriver
2. Si cela arrive quand même, supprimez manuellement : `DROP TRIGGER IF EXISTS nom_trigger ON portfolios;`

## 🔄 Rollback (En cas de problème)

Si vous devez annuler les migrations :

```sql
-- Supprimer les triggers
DROP TRIGGER IF EXISTS validate_portfolio_trigger ON portfolios;
DROP TRIGGER IF EXISTS prevent_user_id_change_trigger ON portfolios;

-- Supprimer les fonctions
DROP FUNCTION IF EXISTS validate_portfolio_before_save();
DROP FUNCTION IF EXISTS prevent_user_id_change();
DROP FUNCTION IF EXISTS check_portfolio_permission(uuid);
DROP FUNCTION IF EXISTS validate_portfolio_data(jsonb, jsonb, jsonb, jsonb, jsonb, jsonb, jsonb, jsonb, jsonb);
DROP FUNCTION IF EXISTS validate_url(text);
DROP FUNCTION IF EXISTS validate_slug(text);
DROP FUNCTION IF EXISTS validate_hero_data(jsonb);
DROP FUNCTION IF EXISTS validate_profile_data(jsonb);

-- Restaurer l'ancienne politique (si nécessaire)
CREATE POLICY "Anyone can view published portfolios"
  ON portfolios FOR SELECT
  TO anon, authenticated
  USING (is_published = true);
```

## 📚 Documentation

Pour plus d'informations :
- [SECURITY_AUDIT.md](./SECURITY_AUDIT.md) : Audit de sécurité complet
- [DEPLOYMENT_SECURITY_CHECKLIST.md](./DEPLOYMENT_SECURITY_CHECKLIST.md) : Checklist de déploiement

## ✅ Checklist

- [ ] Backup de la base de données créé
- [ ] Migration 006 appliquée sans erreur
- [ ] Migration 007 appliquée sans erreur
- [ ] Fonctions de validation vérifiées
- [ ] Triggers vérifiés
- [ ] Politiques RLS vérifiées
- [ ] Tests de validation réussis
- [ ] Application testée avec les nouvelles validations

---

**Note** : En cas de doute, testez d'abord en environnement de développement/staging avant de déployer en production.

