# 🔧 Solution Erreur 500 - Callback OAuth

## 🐛 Problème Identifié

D'après les logs Supabase, l'erreur 500 se produit lors du callback OAuth (`/auth/v1/callback`). 

**Causes possibles :**

1. **Client Secret incorrect ou expiré** dans Supabase
2. **Redirect URI ne correspond pas exactement** entre Google Cloud et Supabase
3. **Code d'autorisation invalide ou expiré**
4. **Configuration Google OAuth incomplète** dans Supabase

## ✅ Solutions par Ordre de Priorité

### Solution 1 : Vérifier et Régénérer le Client Secret (PRIORITAIRE)

1. Allez sur [Google Cloud Console](https://console.cloud.google.com)
2. **APIs & Services** → **Credentials**
3. Cliquez sur votre **OAuth 2.0 Client ID**
4. Si le **Client Secret** est masqué et que vous ne l'avez plus :
   - Cliquez sur **"Add Secret"** ou **"Regenerate Secret"**
   - **Copiez le nouveau secret** (vous ne pourrez plus le voir après)
5. Allez dans **Supabase** → **Authentication** → **Providers** → **Google**
6. **Collez le nouveau Client Secret** dans le champ "Client Secret"
7. **Vérifiez que le Client ID est correct** aussi
8. Cliquez sur **"Save"**

### Solution 2 : Vérifier l'URI de Redirection Exacte

1. Dans **Google Cloud Console** → **APIs & Services** → **Credentials**
2. Cliquez sur votre **OAuth 2.0 Client ID**
3. Dans **"Authorized redirect URIs"**, vérifiez que vous avez **EXACTEMENT** :

```
https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback
```

⚠️ **IMPORTANT** :
- Pas d'espace avant ou après
- Pas de slash à la fin
- Exactement comme ci-dessus (remplacez `vifwjazwfiysucvuffri` par votre ID de projet si différent)

4. Cliquez sur **"Save"**

### Solution 3 : Vérifier la Configuration dans Supabase

1. Allez sur [app.supabase.com](https://app.supabase.com)
2. **Authentication** → **Providers** → **Google**
3. Vérifiez que :
   - ✅ **Enable Sign in with Google** est **ACTIVÉ** (toggle vert)
   - ✅ **Client ID** est rempli et correct
   - ✅ **Client Secret** est rempli et correct
   - ✅ Pas d'espaces au début ou à la fin des identifiants
4. Cliquez sur **"Save"** même si rien n'a changé

### Solution 4 : Vérifier les Redirect URLs dans Supabase

1. **Authentication** → **URL Configuration**
2. **Site URL** doit être :
   ```
   https://snapfolioo.com
   ```
   (UNE SEULE URL, sans espaces, sans wildcards)
3. **Redirect URLs** doit contenir :
   ```
   https://snapfolioo.com/**
   https://www.snapfolioo.com/**
   ```
4. Cliquez sur **"Save changes"**

### Solution 5 : Vérifier l'API Google OAuth est Activée

1. Dans **Google Cloud Console**, allez dans **APIs & Services** → **Library**
2. Cherchez **"Google+ API"** ou **"Google Identity Services API"**
3. Vérifiez qu'elle est **activée** (Enabled)
4. Si elle n'est pas activée, cliquez sur **"Enable"**

### Solution 6 : Vérifier l'Écran de Consentement

1. Dans **Google Cloud Console**, allez dans **APIs & Services** → **OAuth consent screen**
2. Vérifiez que :
   - L'écran de consentement est **publié** OU
   - Vous êtes dans la liste des **"Test users"**
3. Si vous êtes en mode test, ajoutez votre email dans **"Test users"**

## 🔍 Diagnostic Avancé

### Vérifier dans les Logs Supabase

1. Allez dans **Logs** → **API Logs**
2. Cherchez les erreurs avec le path `/auth/v1/callback`
3. Regardez le message d'erreur détaillé
4. Si vous voyez "invalid_client" ou "invalid_grant", c'est un problème de Client Secret

### Vérifier dans la Console du Navigateur

1. Ouvrez la console (F12)
2. Allez dans l'onglet **Network**
3. Cliquez sur "Continuer avec Google"
4. Cherchez la requête vers `/auth/v1/callback` qui retourne 500
5. Cliquez dessus et regardez l'onglet **Response**
6. Partagez-moi le message d'erreur exact

## ⚠️ Points Critiques

1. **Client Secret doit être EXACT** - pas d'espaces, copier-coller directement
2. **Redirect URI doit être EXACT** - `https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback` (sans slash à la fin)
3. **Attendre 5-10 minutes** après modification dans Google Cloud Console
4. **Vider le cache** du navigateur après modifications

## 🚀 Actions Immédiates

1. ✅ **Régénérer le Client Secret** dans Google Cloud Console
2. ✅ **Mettre à jour le Client Secret** dans Supabase
3. ✅ **Vérifier l'URI de redirection** dans Google Cloud Console
4. ✅ **Vérifier les Redirect URLs** dans Supabase
5. ✅ **Attendre 5-10 minutes**
6. ✅ **Vider le cache** du navigateur
7. ✅ **Tester à nouveau**

## 📝 Si ça ne marche toujours pas

Partagez-moi :
1. Le message d'erreur exact de la console du navigateur (F12 → Network → Response)
2. Confirmation que le Client Secret a été régénéré et mis à jour
3. Confirmation que l'URI de redirection est exacte dans Google Cloud Console

