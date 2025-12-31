# 🔴 Debug : Erreur 500 Persistante OAuth

## ❌ Problème

L'erreur 500 `unexpected_failure` persiste malgré la mise à jour du Client Secret.

## 🔍 Diagnostic Étape par Étape

### Étape 1 : Vérifier le Client Secret dans Supabase

1. **Allez dans** : `Authentification → Connexion / Fournisseurs → Google`
2. **Cliquez sur "Google"** pour ouvrir les paramètres
3. **Vérifiez le Client Secret** :
   - Il doit être **EXACTEMENT** : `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`
   - **Aucun espace** avant ou après
   - **40 caractères** exactement
4. **Si ce n'est pas le cas** :
   - Supprimez-le complètement
   - Recollez-le proprement
   - Cliquez sur "Enregistrer"
   - Attendez 2 minutes

### Étape 2 : Vérifier dans Google Cloud Console

1. **Allez sur** : https://console.cloud.google.com/apis/credentials
2. **Cliquez sur votre OAuth 2.0 Client ID**
3. **Vérifiez "Authorized redirect URIs"** :
   ```
   https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback
   ```
   - **EXACTEMENT** cette URL, sans slash à la fin
   - **Pas d'espaces**
   - **HTTPS uniquement**

4. **Vérifiez le Client Secret actif** :
   - Dans la section "Client secrets", vous devriez voir le nouveau secret (créé le 30 décembre)
   - Vérifiez qu'il correspond à : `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`

### Étape 3 : Vérifier les Logs Supabase

1. **Allez dans Supabase** : `Observability → Logs`
2. **Filtrez par** :
   - **Path** : `/auth/v1/callback`
   - **Status** : `500`
   - **Dernières 30 minutes**
3. **Cherchez l'erreur exacte** dans les logs
4. **Partagez-moi** le message d'erreur complet

### Étape 4 : Vérifier la Configuration Supabase

1. **Allez dans** : `Authentification → Configuration de l'URL`
2. **Vérifiez "Site URL"** :
   ```
   https://snapfolioo.com
   ```
   ⚠️ **PAS** de wildcards (`/**`) ici !

3. **Vérifiez "Redirect URLs"** :
   ```
   https://snapfolioo.com/**
   https://www.snapfolioo.com/**
   https://snapfolioo.com
   https://www.snapfolioo.com
   ```

### Étape 5 : Solution Alternative - Régénérer le Client Secret

Si rien ne fonctionne, régénérez le Client Secret :

1. **Google Cloud Console** → **APIs & Services** → **Credentials**
2. **Cliquez sur votre OAuth 2.0 Client ID**
3. **Dans "Client secrets"**, cliquez sur **"ADD SECRET"**
4. **Copiez le nouveau secret** (commence par `GOCSPX-`)
5. **Mettez à jour dans Supabase** :
   - `Authentification → Connexion / Fournisseurs → Google`
   - Collez le nouveau secret
   - Cliquez sur "Enregistrer"
6. **Attendez 3 minutes**
7. **Testez à nouveau**

## 🎯 Action Immédiate

**PRIORITÉ 1** : Vérifiez les **Logs Supabase** pour voir l'erreur exacte.

1. `Observability → Logs`
2. Filtrez : `/auth/v1/callback` + `500`
3. Partagez-moi le message d'erreur complet

Cela nous dira **exactement** pourquoi Supabase retourne une erreur 500.

## ⚠️ Note sur les Warnings du Navigateur

Les warnings sur les cookies (`__cf_bm`, `partitioned`) sont **normaux** et n'empêchent pas l'authentification. Ce sont des warnings de sécurité du navigateur, pas des erreurs.

L'erreur réelle est le **500** de Supabase, qu'il faut diagnostiquer via les logs.

