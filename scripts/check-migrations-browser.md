# 🔍 Script de Vérification des Migrations - Utilisation

## Option 1 : Depuis la Console du Navigateur (Recommandé)

1. **Ouvrez votre application** dans le navigateur
2. **Ouvrez la console développeur** (F12 ou Cmd+Option+I sur Mac)
3. **Tapez la commande suivante** dans la console :

```javascript
// Fonction de vérification rapide
(async () => {
  try {
    const { supabase } = await import('/src/lib/supabase.js');
    
    console.log('🔍 Vérification de la table "resumes"...');
    const { error } = await supabase
      .from('resumes')
      .select('*', { count: 'exact', head: true })
      .limit(0);
    
    if (error) {
      if (error.code === '42P01') {
        console.error('❌ Table "resumes" N\'EXISTE PAS');
        console.log('💡 Exécutez la migration: supabase/migrations/20250127120000_create_resumes_table.sql');
      } else {
        console.error('❌ Erreur:', error);
      }
    } else {
      console.log('✅ Table "resumes" existe!');
      
      // Compter les CVs
      const { count } = await supabase
        .from('resumes')
        .select('*', { count: 'exact', head: true });
      console.log(`📊 Nombre de CVs: ${count || 0}`);
    }
  } catch (err) {
    console.error('❌ Erreur:', err);
  }
})();
```

## Option 2 : Depuis le Dashboard Supabase SQL Editor

1. **Ouvrez le Dashboard Supabase** : https://app.supabase.com
2. **Sélectionnez votre projet**
3. **Allez dans "SQL Editor"** (menu de gauche)
4. **Cliquez sur "New query"**
5. **Copiez et collez le contenu** du fichier `scripts/check-migrations.sql`
6. **Cliquez sur "Run"** (ou Ctrl+Enter)

Le script SQL vous donnera un rapport détaillé sur :
- ✅ L'existence de toutes les tables
- ✅ La structure des colonnes
- ✅ Les contraintes et index
- ✅ Les politiques RLS
- ✅ Les triggers

## Option 3 : Utiliser le Script JavaScript

Si vous avez copié le contenu de `scripts/check-migrations.js` dans la console :

```javascript
checkMigrations()
```

## 🎯 Ce que vous devriez voir

### ✅ Si tout est correct :
```
✅ Table resumes existe
📊 Nombre de CVs: 0 (ou un nombre si vous en avez créé)
```

### ❌ Si la table n'existe pas :
```
❌ Table resumes N'EXISTE PAS
💡 Exécutez la migration: supabase/migrations/20250127120000_create_resumes_table.sql
```

## 🔧 Solution si la table n'existe pas

1. Ouvrez le fichier : `supabase/migrations/20250127120000_create_resumes_table.sql`
2. Copiez tout le contenu
3. Allez dans le Dashboard Supabase > SQL Editor
4. Collez le contenu et exécutez-le (Run)
5. Vérifiez à nouveau avec le script

## 📝 Note

Le script vérifie aussi automatiquement les autres tables importantes :
- `portfolios`
- `portfolio_versions`
- `portfolio_collaborators`
- `analytics_views`

