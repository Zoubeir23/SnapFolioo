# 🚀 Guide de Déploiement en Production - SnapFolio

## 📋 Prérequis

- Compte Supabase avec un projet créé
- Node.js 18+ installé
- Accès à une plateforme de déploiement (Vercel, Netlify, etc.)

## 🔧 Configuration

### 1. Variables d'environnement

Créez un fichier `.env` à la racine du projet avec :

```env
VITE_SUPABASE_URL=https://votre-projet.supabase.co
VITE_SUPABASE_ANON_KEY=votre_cle_anonyme
```

**⚠️ IMPORTANT** : Ne commitez jamais le fichier `.env` !

### 2. Configuration Supabase

#### A. Politiques RLS (Row Level Security)

Vérifiez que les politiques RLS sont activées dans Supabase Dashboard :

1. Allez dans **Authentication > Policies**
2. Vérifiez que les tables suivantes ont RLS activé :
   - `portfolios`
   - `analytics`
   - `portfolio_versions`
   - `portfolio_collaborators`

#### B. Configuration OAuth Google

1. Allez dans **Authentication > Providers > Google**
2. Activez Google OAuth
3. Ajoutez votre URL de production dans **Redirect URLs** :
   ```
   https://votre-domaine.com/**
   ```
4. Ajoutez votre email dans **Test users** si vous êtes en mode "Testing"

#### C. Storage Bucket

1. Allez dans **Storage**
2. Créez un bucket nommé `portfolio-images` si ce n'est pas déjà fait
3. Configurez les politiques de stockage :
   - Public read access
   - Authenticated users can upload

### 3. Build de production

```bash
# Installer les dépendances
npm install

# Build pour la production
npm run build

# Tester le build localement
npm run preview
```

Le dossier `dist/` contient les fichiers à déployer.

## 🌐 Déploiement

### Vercel

1. Installez Vercel CLI : `npm i -g vercel`
2. Connectez-vous : `vercel login`
3. Déployez : `vercel --prod`
4. Configurez les variables d'environnement dans le dashboard Vercel

### Netlify

1. Installez Netlify CLI : `npm i -g netlify-cli`
2. Connectez-vous : `netlify login`
3. Déployez : `netlify deploy --prod`
4. Configurez les variables d'environnement dans le dashboard Netlify

### Autres plateformes

- **Build command** : `npm run build`
- **Output directory** : `dist`
- **Node version** : 18 ou supérieur

## ✅ Vérifications post-déploiement

1. ✅ L'application se charge correctement
2. ✅ L'authentification fonctionne (email/password et Google)
3. ✅ La création de portfolio fonctionne
4. ✅ L'édition de portfolio fonctionne
5. ✅ L'export HTML fonctionne
6. ✅ Les portfolios publiés sont accessibles publiquement
7. ✅ Le responsive design fonctionne sur mobile

## 🔒 Sécurité

### Headers de sécurité recommandés

Configurez ces headers sur votre serveur :

```
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://fonts.googleapis.com https://*.supabase.co; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self' https://*.supabase.co;
```

### HTTPS

**Obligatoire** pour OAuth Google. Assurez-vous que votre domaine utilise HTTPS.

## 📊 Monitoring

### Erreurs

Intégrez un service de monitoring d'erreurs (recommandé) :

- **Sentry** : https://sentry.io
- **LogRocket** : https://logrocket.com
- **Bugsnag** : https://www.bugsnag.com

### Analytics

Configurez Google Analytics ou un autre service d'analytics pour suivre l'utilisation.

## 🐛 Dépannage

### Erreur "Variables d'environnement Supabase manquantes"

- Vérifiez que les variables sont bien configurées sur votre plateforme de déploiement
- Vérifiez que les noms des variables commencent par `VITE_`

### Erreur OAuth Google "Ce navigateur peut ne pas être sécurisé"

- Vérifiez que votre domaine utilise HTTPS
- Ajoutez votre email dans "Test users" dans Google Cloud Console
- Vérifiez que l'URL de redirection est correcte dans Supabase

### Erreurs de permissions (RLS)

- Vérifiez que les politiques RLS sont correctement configurées
- Vérifiez que l'utilisateur est bien authentifié
- Vérifiez les logs Supabase pour plus de détails

## 📝 Checklist complète

Consultez le fichier `Docs/PRODUCTION-CHECKLIST.md` pour une checklist détaillée.

## 🆘 Support

En cas de problème, consultez :
- La documentation Supabase : https://supabase.com/docs
- Les logs de votre plateforme de déploiement
- Les logs Supabase Dashboard

---

**Bon déploiement ! 🚀**

