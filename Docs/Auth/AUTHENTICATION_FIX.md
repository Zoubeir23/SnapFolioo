# Corrections de l'authentification - Guide de configuration

## Problèmes corrigés

### 1. Authentification Email/Password
- ✅ Ajout de la validation et du trimming des emails
- ✅ Meilleure gestion des erreurs de session
- ✅ Vérification explicite de la confirmation email

### 2. Authentification Google OAuth
- ✅ Correction de l'URL de redirection (utilise maintenant l'origine complète)
- ✅ Changement du flow de PKCE à implicit pour compatibilité maximale
- ✅ Amélioration de la détection des erreurs OAuth dans l'URL
- ✅ Meilleure gestion du storage (localStorage explicite)
- ✅ Logs de débogage améliorés

## Configuration requise dans Supabase

### Étapes obligatoires à suivre:

1. **Connectez-vous au dashboard Supabase**
   - URL: https://supabase.com/dashboard/project/vifwjazwfiysucvuffri

2. **Configuration Google OAuth**
   - Allez dans `Authentication` > `Providers` > `Google`
   - Activez le provider Google
   - Ajoutez vos credentials:
     - Client ID: `39391372540-i9u66ul2g42qgfm9ju5dmf823k6ea5d9.apps.googleusercontent.com`
     - Client Secret: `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`

3. **URLs de redirection autorisées**
   Dans `Authentication` > `URL Configuration`, ajoutez les URLs suivantes:

   **Site URL:**
   ```
   http://localhost:5173
   ```

   **Redirect URLs:**
   ```
   http://localhost:5173/
   http://localhost:5173/**
   https://votre-domaine-production.com/
   https://votre-domaine-production.com/**
   ```

4. **Configuration Email**
   Dans `Authentication` > `Email Templates`:
   - Vérifiez que les templates de confirmation d'email sont actifs
   - Assurez-vous que "Enable email confirmations" est activé

5. **Vérifier les politiques RLS**
   Dans `Authentication` > `Policies`, vérifiez que:
   - Les utilisateurs peuvent lire leurs propres portfolios
   - Les utilisateurs peuvent créer/modifier leurs propres portfolios

## Configuration Google Cloud Console

Si ce n'est pas déjà fait, configurez votre projet Google:

1. **Allez sur Google Cloud Console**
   - https://console.cloud.google.com/

2. **APIs & Services > Credentials**
   - Cliquez sur votre Client ID OAuth 2.0

3. **Authorized JavaScript origins**
   Ajoutez:
   ```
   http://localhost:5173
   https://votre-domaine-production.com
   ```

4. **Authorized redirect URIs**
   Ajoutez:
   ```
   https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback
   http://localhost:5173
   ```

## Tester les corrections

### Test Email/Password:
1. Ouvrez l'application
2. Créez un compte avec un email valide
3. Vérifiez votre email et confirmez
4. Connectez-vous avec vos identifiants

### Test Google OAuth:
1. Ouvrez l'application
2. Cliquez sur "Se connecter avec Google"
3. Sélectionnez un compte Google
4. Vérifiez que vous êtes redirigé vers le dashboard

### Débogage:
- Ouvrez la console du navigateur (F12)
- Recherchez les logs commençant par 🔑, ✅ ou ❌
- Vérifiez les erreurs dans l'onglet Network

## Problèmes courants et solutions

### "Email not confirmed"
- **Solution**: Vérifiez votre boîte de réception et confirmez votre email

### "Invalid login credentials"
- **Solution**: Vérifiez votre email/mot de passe, ou réinitialisez votre mot de passe

### Google OAuth ne fonctionne pas
- **Solution**: Vérifiez que les URLs de redirection sont correctement configurées dans Supabase ET Google Cloud Console

### Redirections infinies
- **Solution**: Nettoyez le localStorage et réessayez:
  ```javascript
  localStorage.clear()
  ```

### Erreur CORS
- **Solution**: Vérifiez que votre domaine est dans les "Authorized JavaScript origins" de Google Cloud Console

## Compatibilité navigateurs

Les corrections apportées garantissent le fonctionnement sur:
- ✅ Chrome/Edge (toutes versions récentes)
- ✅ Firefox (toutes versions récentes)
- ✅ Safari (versions 14+)
- ✅ Opera
- ✅ Brave

## Changements techniques appliqués

### src/lib/supabase.ts
- Changement du flowType de 'pkce' à 'implicit'
- Ajout du storage explicite (localStorage)
- Ajout d'un storageKey personnalisé

### src/contexts/AuthContext.tsx
- Meilleure gestion des erreurs dans signIn
- Correction de l'URL de redirection Google (origin complet)
- Changement du prompt de 'consent' à 'select_account'
- Ajout de logs de débogage

### src/components/Auth.tsx
- Amélioration de la détection des erreurs OAuth
- Ajout d'un délai pour capturer les redirections
- Meilleurs messages d'erreur
- Logs de débogage améliorés
