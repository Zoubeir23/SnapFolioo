# 🔧 Résolution Erreur 500 - Unexpected Failure

## 🐛 Erreur

```
code: 500
error_code: "unexpected_failure"
msg: "Unexpected failure, please check server logs for more information"
```

## ✅ Solutions par Ordre de Priorité

### 1. Vérifier les Logs Supabase (PRIORITAIRE)

1. Allez sur [app.supabase.com](https://app.supabase.com)
2. Sélectionnez votre projet
3. Allez dans **Logs** → **Postgres Logs** ou **API Logs**
4. Cherchez les erreurs récentes (dernières 5 minutes)
5. **Partagez-moi l'erreur exacte** que vous voyez dans les logs

### 2. Vérifier la Configuration Google OAuth dans Supabase

1. Allez dans **Authentication** → **Providers** → **Google**
2. Vérifiez que :
   - ✅ **Enable Sign in with Google** est **ACTIVÉ** (toggle vert)
   - ✅ **Client ID** est rempli (pas vide)
   - ✅ **Client Secret** est rempli (pas vide)
   - ✅ Pas d'espaces au début ou à la fin des identifiants
3. Cliquez sur **"Save"** même si rien n'a changé (pour forcer une mise à jour)

### 3. Vérifier les Redirect URLs dans Supabase

1. Allez dans **Authentication** → **URL Configuration**
2. **Site URL** doit être :
   ```
   https://snapfolioo.com
   ```
   (UNE SEULE URL, sans wildcards)
3. **Redirect URLs** doit contenir :
   ```
   https://snapfolioo.com/**
   https://www.snapfolioo.com/**
   ```
4. Cliquez sur **"Save changes"**

### 4. Vérifier Google Cloud Console

1. Allez sur [Google Cloud Console](https://console.cloud.google.com)
2. **APIs & Services** → **Credentials**
3. Cliquez sur votre **OAuth 2.0 Client ID**
4. Vérifiez que **"Authorized redirect URIs"** contient EXACTEMENT :
   ```
   https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback
   ```
   (Sans slash à la fin, exactement comme ci-dessus)
5. Cliquez sur **"Save"**

### 5. Vérifier les Variables d'Environnement dans Vercel

1. Allez sur [vercel.com](https://vercel.com)
2. Votre projet → **Settings** → **Environment Variables**
3. Vérifiez que vous avez :
   ```
   VITE_SUPABASE_URL = https://vifwjazwfiysucvuffri.supabase.co
   VITE_SUPABASE_ANON_KEY = votre_clé_anonyme
   VITE_APP_URL = https://snapfolioo.com
   ```
4. Si une variable manque, ajoutez-la et **redéployez**

### 6. Vérifier que l'API Google OAuth est Activée

1. Dans Google Cloud Console, allez dans **APIs & Services** → **Library**
2. Cherchez **"Google+ API"** ou **"Google Identity Services API"**
3. Vérifiez qu'elle est **activée** (Enabled)
4. Si elle n'est pas activée, cliquez sur **"Enable"**

### 7. Vérifier l'Écran de Consentement OAuth

1. Dans Google Cloud Console, allez dans **APIs & Services** → **OAuth consent screen**
2. Vérifiez que l'écran de consentement est **publié** ou que vous êtes dans la liste des **"Test users"**
3. Si vous êtes en mode test, ajoutez votre email dans **"Test users"**

## 🔍 Diagnostic Avancé

### Vérifier dans la Console du Navigateur

1. Ouvrez la console (F12)
2. Allez dans l'onglet **Network**
3. Cliquez sur "Continuer avec Google"
4. Cherchez les requêtes vers `supabase.co/auth`
5. Cliquez sur la requête qui a échoué
6. Regardez l'onglet **Response** - partagez-moi le contenu

### Vérifier les Erreurs dans la Console

1. Ouvrez la console (F12)
2. Allez dans l'onglet **Console**
3. Cherchez les erreurs en rouge
4. Partagez-moi les messages d'erreur complets

## ⚠️ Causes Communes

1. **Client Secret incorrect** dans Supabase
2. **Redirect URI ne correspond pas** entre Google Cloud et Supabase
3. **API Google OAuth non activée** dans Google Cloud
4. **Écran de consentement non configuré** correctement
5. **Variables d'environnement manquantes** dans Vercel
6. **Problème de propagation** (attendre 5-10 minutes après modifications)

## 🚀 Actions Immédiates

1. ✅ **Vérifiez les logs Supabase** (le plus important)
2. ✅ **Vérifiez que Google OAuth est bien activé** dans Supabase
3. ✅ **Vérifiez les Redirect URLs** dans Supabase
4. ✅ **Vérifiez Google Cloud Console** (redirect URI exact)
5. ✅ **Attendez 5-10 minutes** après modifications
6. ✅ **Videz le cache** du navigateur
7. ✅ **Testez à nouveau**

## 📝 Informations à Me Fournir

Pour que je puisse vous aider plus précisément, j'ai besoin de :

1. **Les logs Supabase** (Logs → API Logs ou Postgres Logs)
2. **L'erreur complète** de la console du navigateur (F12 → Console)
3. **La requête qui échoue** (F12 → Network → requête vers supabase.co)
4. **Confirmation** que Google OAuth est activé dans Supabase
5. **Confirmation** que les Redirect URLs sont correctes

