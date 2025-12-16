# 🚀 Guide de Configuration - Portfoli.io

## ⚠️ Configuration Requise

Pour utiliser **Portfoli.io**, vous devez configurer Supabase pour la base de données et l'authentification.

## 📋 Prérequis

- Node.js 18+ installé
- Compte Supabase (gratuit sur [supabase.com](https://supabase.com))

## 🔧 Étapes d'Installation

### 1. Cloner et installer

```bash
git clone <votre-repo>
cd Generate-Portfolio
npm install
```

### 2. Créer un projet Supabase

1. Allez sur [app.supabase.com](https://app.supabase.com)
2. Cliquez sur "New Project"
3. Remplissez les informations :
   - **Nom du projet** : portfoli-io (ou votre choix)
   - **Mot de passe de la base** : Choisissez un mot de passe fort
   - **Région** : Choisissez la plus proche de vous

4. Attendez que le projet soit créé (~2 minutes)

### 3. Récupérer les clés API

1. Dans votre projet Supabase, allez dans **Settings** > **API**
2. Notez les valeurs suivantes :
   - **Project URL** (ex: `https://abc123.supabase.co`)
   - **anon public key** (commence par `eyJ...`)

### 4. Configurer les variables d'environnement

Créez un fichier `.env` à la racine du projet :

```bash
cp .env.example .env
```

Éditez le fichier `.env` et remplacez par vos vraies valeurs :

```env
VITE_SUPABASE_URL=https://votre-projet.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 5. Créer les tables dans Supabase

1. Dans Supabase, allez dans **SQL Editor**
2. Copiez-collez le script SQL suivant :

```sql
-- Créer la table portfolios
CREATE TABLE portfolios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  slug TEXT UNIQUE,
  hero_data JSONB DEFAULT '{}'::jsonb,
  profile_data JSONB DEFAULT '{}'::jsonb,
  services JSONB DEFAULT '[]'::jsonb,
  skills JSONB DEFAULT '[]'::jsonb,
  projects JSONB DEFAULT '[]'::jsonb,
  experience JSONB DEFAULT '[]'::jsonb,
  testimonials JSONB DEFAULT '[]'::jsonb,
  blog_posts JSONB DEFAULT '[]'::jsonb,
  style_config JSONB DEFAULT '{}'::jsonb,
  is_published BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Activer Row Level Security
ALTER TABLE portfolios ENABLE ROW LEVEL SECURITY;

-- Politique : Les utilisateurs peuvent lire leurs propres portfolios
CREATE POLICY "Users can read own portfolios"
  ON portfolios
  FOR SELECT
  USING (auth.uid() = user_id);

-- Politique : Les utilisateurs peuvent créer leurs portfolios
CREATE POLICY "Users can insert own portfolios"
  ON portfolios
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Politique : Les utilisateurs peuvent mettre à jour leurs portfolios
CREATE POLICY "Users can update own portfolios"
  ON portfolios
  FOR UPDATE
  USING (auth.uid() = user_id);

-- Politique : Les utilisateurs peuvent supprimer leurs portfolios
CREATE POLICY "Users can delete own portfolios"
  ON portfolios
  FOR DELETE
  USING (auth.uid() = user_id);

-- Politique : Portfolios publiés accessibles publiquement
CREATE POLICY "Published portfolios are publicly readable"
  ON portfolios
  FOR SELECT
  USING (is_published = true);

-- Créer un index pour améliorer les performances
CREATE INDEX portfolios_user_id_idx ON portfolios(user_id);
CREATE INDEX portfolios_slug_idx ON portfolios(slug);
CREATE INDEX portfolios_published_idx ON portfolios(is_published);
```

3. Cliquez sur **Run** pour exécuter le script

### 6. Activer l'authentification Email

1. Dans Supabase, allez dans **Authentication** > **Settings**
2. Sous **Auth Providers**, activez **Email**
3. Désactivez "Confirm email" si vous voulez tester rapidement (recommandé pour le développement)

### 7. Démarrer l'application

```bash
npm run dev
```

L'application devrait maintenant être accessible sur [http://localhost:5173](http://localhost:5173) 🎉

## 🎨 Première utilisation

1. Sur la page d'accueil, cliquez sur **S'inscrire**
2. Créez un compte avec votre email et un mot de passe
3. Vous serez automatiquement connecté
4. Cliquez sur **Créer un portfolio** pour commencer !

## 🐛 Résolution de problèmes

### Page blanche au démarrage

**Problème** : La page reste blanche après `npm run dev`

**Solution** : Vérifiez que le fichier `.env` existe et contient les bonnes variables :

```bash
# Vérifier le contenu du .env
cat .env
```

Vous devriez voir :
```
VITE_SUPABASE_URL=https://...
VITE_SUPABASE_ANON_KEY=eyJ...
```

Si le fichier est vide ou incorrect, suivez l'étape 4 ci-dessus.

### Erreur "Invalid API key"

**Problème** : L'application affiche une erreur d'API key invalide

**Solution** :
1. Retournez dans **Settings** > **API** de Supabase
2. Copiez à nouveau la **anon public key** (pas la service key !)
3. Mettez à jour votre fichier `.env`
4. Redémarrez le serveur : `npm run dev`

### Erreur de connexion à la base de données

**Problème** : Impossible de se connecter ou d'enregistrer des données

**Solution** : Vérifiez que vous avez bien exécuté le script SQL de l'étape 5

## 📚 Ressources

- [Documentation Supabase](https://supabase.com/docs)
- [Documentation Vite](https://vitejs.dev)
- [Documentation React](https://react.dev)

## 🔐 Sécurité

⚠️ **Important** : Ne commitez jamais votre fichier `.env` dans Git !

Le fichier `.gitignore` est déjà configuré pour l'exclure, mais vérifiez toujours avant de pousser votre code.

## ✅ Checklist de configuration

- [ ] Projet Supabase créé
- [ ] Clés API récupérées
- [ ] Fichier `.env` créé avec les bonnes valeurs
- [ ] Tables créées dans Supabase (script SQL exécuté)
- [ ] Authentification Email activée
- [ ] `npm install` exécuté
- [ ] `npm run dev` démarre sans erreur
- [ ] Page accessible sur localhost:5173
- [ ] Inscription/Connexion fonctionne

---

**Besoin d'aide ?** Consultez les logs dans la console de votre navigateur (F12) pour plus de détails sur les erreurs.
