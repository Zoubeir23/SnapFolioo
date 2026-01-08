# Guide de Migration SQL - Workflow CVs

## 📋 Vue d'ensemble

Cette migration ajoute des colonnes pour le système de workflow des CVs :
- **Statuts** : draft, published, archived
- **Versioning** : Numérotation des versions
- **Analytics** : Compteurs de vues et téléchargements
- **Timestamps** : Dates de publication et d'archivage

## ⚠️ Important

- ✅ **Non-destructive** : Ajoute seulement de nouvelles colonnes
- ✅ **Rétro-compatible** : Les données existantes continuent de fonctionner
- ✅ **Valeurs par défaut** : Toutes les nouvelles colonnes ont des valeurs par défaut

## 🚀 Méthodes d'application

### Méthode 1 : Via Supabase Dashboard (Recommandé)

#### Étape 1 : Accéder au SQL Editor

1. Allez sur https://app.supabase.com
2. Sélectionnez votre projet **Snapfolioo**
3. Dans le menu gauche, cliquez sur **SQL Editor**
4. Cliquez sur **New Query**

#### Étape 2 : Copier la migration

Copiez le contenu complet du fichier :
```
supabase/migrations/20250201000000_add_resume_workflow_columns.sql
```

#### Étape 3 : Exécuter la migration

1. Collez le contenu dans l'éditeur SQL
2. Cliquez sur **Run** (ou Ctrl+Enter)
3. Attendez la confirmation "Success"

#### Étape 4 : Vérifier l'application

Exécutez cette requête pour vérifier que les colonnes existent :

```sql
SELECT column_name, data_type, column_default 
FROM information_schema.columns 
WHERE table_name = 'resumes' 
AND column_name IN (
  'status', 
  'version', 
  'views_count', 
  'downloads_count',
  'published_at',
  'archived_at',
  'last_viewed_at'
)
ORDER BY column_name;
```

Vous devriez voir 7 lignes (une pour chaque nouvelle colonne).

---

### Méthode 2 : Via Supabase CLI (Local)

#### Pré-requis

Installer Supabase CLI :
```bash
npm install -g supabase
```

#### Étape 1 : Initialiser Supabase (si pas déjà fait)

```bash
supabase init
```

#### Étape 2 : Lier au projet

```bash
supabase link --project-ref votre-project-ref
```

Pour trouver `project-ref` :
1. Allez sur https://app.supabase.com
2. Project Settings → General → Reference ID

#### Étape 3 : Appliquer la migration

```bash
supabase db push
```

#### Étape 4 : Vérifier

```bash
supabase db remote get-changes
```

---

### Méthode 3 : Copier-coller dans psql (Avancé)

Si vous avez un accès direct à PostgreSQL :

```bash
psql postgresql://[CONNECTION_STRING] < supabase/migrations/20250201000000_add_resume_workflow_columns.sql
```

---

## 🔍 Vérifications Post-Migration

### 1. Vérifier les colonnes

```sql
SELECT 
  column_name,
  data_type,
  column_default,
  is_nullable
FROM information_schema.columns 
WHERE table_name = 'resumes' 
AND column_name IN (
  'status', 'version', 'views_count', 'downloads_count',
  'published_at', 'archived_at', 'last_viewed_at'
)
ORDER BY column_name;
```

**Résultat attendu** :
```
column_name       | data_type | column_default    | is_nullable
------------------|-----------|-------------------|-------------
archived_at       | timestamp | NULL              | YES
downloads_count   | integer   | 0                 | NO
last_viewed_at    | timestamp | NULL              | YES
published_at      | timestamp | NULL              | YES
status            | text      | 'draft'::text     | NO
version           | integer   | 1                 | NO
views_count       | integer   | 0                 | NO
```

### 2. Vérifier les contraintes

```sql
SELECT 
  constraint_name,
  constraint_type
FROM information_schema.table_constraints 
WHERE table_name = 'resumes' 
AND constraint_name = 'valid_resume_status';
```

**Résultat attendu** :
```
constraint_name      | constraint_type
---------------------|----------------
valid_resume_status  | CHECK
```

### 3. Vérifier les index

```sql
SELECT 
  indexname,
  indexdef
FROM pg_indexes 
WHERE tablename = 'resumes' 
AND indexname LIKE 'idx_resumes_%';
```

**Résultat attendu** (4 index) :
```
indexname                | indexdef
-------------------------|------------------------------------------
idx_resumes_status       | CREATE INDEX ... ON resumes(status)
idx_resumes_user_status  | CREATE INDEX ... ON resumes(user_id, status)
idx_resumes_published_at | CREATE INDEX ... ON resumes(published_at DESC) WHERE ...
idx_resumes_views        | CREATE INDEX ... ON resumes(views_count DESC)
```

### 4. Vérifier les triggers

```sql
SELECT 
  trigger_name,
  event_manipulation,
  action_timing
FROM information_schema.triggers 
WHERE event_object_table = 'resumes';
```

**Résultat attendu** :
```
trigger_name                  | event_manipulation | action_timing
------------------------------|--------------------|--------------
resume_status_change_trigger  | UPDATE             | BEFORE
```

### 5. Vérifier les fonctions

```sql
SELECT 
  routine_name,
  routine_type
FROM information_schema.routines 
WHERE routine_name IN (
  'handle_resume_status_change',
  'increment_resume_views',
  'increment_resume_downloads'
);
```

**Résultat attendu** (3 fonctions) :
```
routine_name                  | routine_type
------------------------------|-------------
handle_resume_status_change   | FUNCTION
increment_resume_views        | FUNCTION
increment_resume_downloads    | FUNCTION
```

---

## 🧪 Tests Manuels

### Test 1 : Créer un CV (devrait avoir status='draft')

```sql
INSERT INTO resumes (user_id, title, template_id)
VALUES ('votre-user-id', 'Test CV', 'modern-classic')
RETURNING id, title, status, version, views_count, downloads_count;
```

**Résultat attendu** :
```
id                  | title    | status | version | views_count | downloads_count
--------------------|----------|--------|---------|-------------|----------------
[uuid]              | Test CV  | draft  | 1       | 0           | 0
```

### Test 2 : Changer le statut à "published"

```sql
UPDATE resumes 
SET status = 'published'
WHERE id = '[id-du-test-1]'
RETURNING status, published_at, archived_at;
```

**Résultat attendu** :
- `status` = 'published'
- `published_at` = [timestamp actuel]
- `archived_at` = NULL

### Test 3 : Archiver le CV

```sql
UPDATE resumes 
SET status = 'archived'
WHERE id = '[id-du-test-1]'
RETURNING status, published_at, archived_at;
```

**Résultat attendu** :
- `status` = 'archived'
- `published_at` = [timestamp précédent - inchangé]
- `archived_at` = [timestamp actuel]

### Test 4 : Incrémenter les vues

```sql
SELECT increment_resume_views('[id-du-test-1]');
SELECT views_count, last_viewed_at 
FROM resumes 
WHERE id = '[id-du-test-1]';
```

**Résultat attendu** :
- `views_count` = 1
- `last_viewed_at` = [timestamp actuel]

### Test 5 : Incrémenter les téléchargements

```sql
SELECT increment_resume_downloads('[id-du-test-1]');
SELECT downloads_count 
FROM resumes 
WHERE id = '[id-du-test-1]';
```

**Résultat attendu** :
- `downloads_count` = 1

---

## ❌ Rollback (Annulation)

Si vous devez annuler la migration :

```sql
-- Supprimer les triggers
DROP TRIGGER IF EXISTS resume_status_change_trigger ON resumes;

-- Supprimer les fonctions
DROP FUNCTION IF EXISTS handle_resume_status_change();
DROP FUNCTION IF EXISTS increment_resume_views(uuid);
DROP FUNCTION IF EXISTS increment_resume_downloads(uuid);

-- Supprimer les index
DROP INDEX IF EXISTS idx_resumes_status;
DROP INDEX IF EXISTS idx_resumes_user_status;
DROP INDEX IF EXISTS idx_resumes_published_at;
DROP INDEX IF EXISTS idx_resumes_views;

-- Supprimer les colonnes
ALTER TABLE resumes 
  DROP COLUMN IF EXISTS status,
  DROP COLUMN IF EXISTS version,
  DROP COLUMN IF EXISTS views_count,
  DROP COLUMN IF EXISTS downloads_count,
  DROP COLUMN IF EXISTS published_at,
  DROP COLUMN IF EXISTS archived_at,
  DROP COLUMN IF EXISTS last_viewed_at;
```

⚠️ **ATTENTION** : Le rollback supprimera définitivement toutes les données de ces colonnes.

---

## 📊 Impact sur les Données Existantes

### CVs Existants

Après la migration, tous les CVs existants auront :
- `status` = 'draft'
- `version` = 1
- `views_count` = 0
- `downloads_count` = 0
- `published_at` = NULL
- `archived_at` = NULL
- `last_viewed_at` = NULL

### Mise à jour des CVs Existants (Optionnel)

Si vous voulez marquer certains CVs existants comme "published" :

```sql
-- Exemple : Marquer tous les CVs créés il y a plus de 7 jours comme publiés
UPDATE resumes 
SET 
  status = 'published',
  published_at = created_at
WHERE created_at < NOW() - INTERVAL '7 days';
```

---

## 🔒 Sécurité

### Permissions RLS (Row Level Security)

La migration ne modifie pas les politiques RLS existantes. Les utilisateurs :
- ✅ Peuvent voir uniquement leurs propres CVs
- ✅ Peuvent modifier uniquement leurs propres CVs
- ✅ Peuvent supprimer uniquement leurs propres CVs

### Fonctions SECURITY DEFINER

Les fonctions `increment_resume_views` et `increment_resume_downloads` sont marquées `SECURITY DEFINER` pour permettre l'incrémentation des compteurs même par des utilisateurs non propriétaires (pour les analytics publiques).

---

## 📞 Support

En cas de problème :

1. **Vérifier les logs** :
   - Supabase Dashboard → Logs → Database
   - Rechercher les erreurs récentes

2. **Restaurer une sauvegarde** :
   - Supabase Dashboard → Database → Backups
   - Restaurer une sauvegarde d'avant la migration

3. **Contacter le support** :
   - support@supabase.com
   - Documentation : https://supabase.com/docs

---

## ✅ Checklist de Migration

- [ ] Backup de la base de données effectué
- [ ] Migration SQL copiée et prête
- [ ] Exécution de la migration via Dashboard ou CLI
- [ ] Vérification des colonnes ajoutées
- [ ] Vérification des contraintes
- [ ] Vérification des index
- [ ] Vérification des triggers
- [ ] Vérification des fonctions
- [ ] Tests manuels effectués
- [ ] Application front-end testée
- [ ] Équipe notifiée du changement

---

**Date de création** : 2025-02-01  
**Version** : 1.0.0  
**Statut** : ✅ Prêt pour production
