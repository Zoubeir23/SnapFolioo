# 🔧 Résolution : Erreur "OAuth Apps" dans Supabase

## ❌ Problème

Lors de l'accès à **Authentification → OAuth Apps** dans Supabase, vous voyez :

```
Impossible de récupérer les applications OAuth Server
Erreur: JSON.parse: caractère non-blanc inattendu après les données JSON à la ligne 1 colonne 5
```

## 🔍 Causes Possibles

1. **Client Secret mal formaté** - Caractères invalides dans le champ "Client Secret"
2. **Configuration corrompue** - Données JSON invalides dans la base Supabase
3. **Problème temporaire** - Bug côté Supabase (rare mais possible)

## ✅ Solutions

### Solution 1 : Vérifier et Corriger le Client Secret

1. **Allez dans** : `Authentification → Connexion / Fournisseurs → Google`

2. **Vérifiez le Client Secret** :
   - Il doit être exactement : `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`
   - **Aucun espace** avant ou après
   - **Aucun saut de ligne**
   - **Aucun caractère invisible**

3. **Supprimez et recréez le Client Secret** :
   - Supprimez complètement le champ "Client Secret"
   - Cliquez sur "Enregistrer"
   - Attendez 5 secondes
   - Recollez le secret : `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`
   - Cliquez sur "Enregistrer"

### Solution 2 : Vérifier les URLs de Redirection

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

### Solution 3 : Rafraîchir le Navigateur

1. **Videz le cache** :
   - `Ctrl + Shift + Delete` (Windows)
   - Cochez "Images et fichiers en cache"
   - Cliquez sur "Effacer"

2. **Rafraîchissez** :
   - `Ctrl + F5` (rechargement forcé)

3. **Réessayez** d'accéder à "OAuth Apps"

### Solution 4 : Vérifier via SQL Editor (Avancé)

Si les solutions précédentes ne fonctionnent pas :

1. **Allez dans** : `SQL Editor`

2. **Exécutez cette requête** pour voir la configuration OAuth :
   ```sql
   SELECT 
     id,
     provider,
     settings->>'client_id' as client_id,
     LENGTH(settings->>'client_secret') as secret_length,
     settings->>'redirect_uri' as redirect_uri
   FROM auth.providers
   WHERE provider = 'google';
   ```

3. **Vérifiez** :
   - `secret_length` doit être `40` (longueur de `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`)
   - `client_id` doit correspondre à votre Client ID Google

### Solution 5 : Contacter le Support Supabase

Si rien ne fonctionne :

1. **Allez sur** : https://supabase.com/support
2. **Créez un ticket** avec :
   - Le message d'erreur exact
   - Une capture d'écran
   - Votre Project ID : `vifwjazwfiysucvuffri`

## 🎯 Action Immédiate Recommandée

**Étape 1** : Vérifiez le Client Secret dans `Connexion / Fournisseurs → Google`
- Supprimez-le complètement
- Recollez-le proprement
- Enregistrez

**Étape 2** : Attendez 30 secondes

**Étape 3** : Rafraîchissez la page (`Ctrl + F5`)

**Étape 4** : Réessayez d'accéder à "OAuth Apps"

## ⚠️ Note Importante

Cette erreur **n'affecte pas** l'authentification OAuth elle-même. C'est juste un problème d'affichage dans l'interface Supabase. Votre application devrait continuer à fonctionner normalement.

## 📋 Checklist de Vérification

- [ ] Client Secret correctement formaté (40 caractères, pas d'espaces)
- [ ] Site URL sans wildcards
- [ ] Redirect URLs avec wildcards
- [ ] Cache du navigateur vidé
- [ ] Page rafraîchie avec `Ctrl + F5`
- [ ] Attente de 30 secondes après modification

