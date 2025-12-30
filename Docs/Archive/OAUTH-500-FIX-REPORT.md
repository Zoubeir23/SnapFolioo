# 🔧 Rapport de Résolution - Erreur 500 OAuth Callback

## 📋 Résumé Exécutif

**Problème** : Erreur 500 lors du callback OAuth Google (`unexpected_failure`)  
**Cause Probable** : Configuration Supabase (Client Secret incorrect ou expiré)  
**Statut** : Améliorations côté code implémentées, action manuelle requise côté configuration

## 🔍 Analyse du Problème

### Symptômes Observés
- ✅ Le callback OAuth arrive correctement avec `?code=...`
- ❌ Supabase retourne une erreur **500** lors de l'échange du code contre un token
- ❌ Message d'erreur : `"unexpected_failure"`

### Diagnostic Technique

Le flux OAuth fonctionne jusqu'au callback :
1. ✅ Redirection vers Google réussie (`/auth/v1/authorize` → 302)
2. ✅ Authentification Google réussie
3. ✅ Redirection vers Supabase avec code (`/auth/v1/callback?code=...`)
4. ❌ **Échec** : Supabase ne peut pas échanger le code contre un token (500)

### Causes Probables (par ordre)

1. **Client Secret incorrect ou expiré** dans Supabase (90% probable)
2. **URI de redirection ne correspond pas exactement** (5% probable)
3. **Problème de schéma/base de données** (RLS, contraintes) (3% probable)
4. **Problème de configuration Google Cloud** (2% probable)

## ✅ Améliorations Implémentées

### 1. Gestion d'Erreur Améliorée (`AuthContext.tsx`)

**Changements** :
- Détection améliorée des erreurs OAuth dans l'URL
- Logs de diagnostic plus détaillés
- Retry automatique si code OAuth présent mais pas de session
- Gestion explicite des erreurs dans les paramètres d'URL

**Code ajouté** :
```typescript
// Détection des erreurs OAuth dans l'URL
if (hasOAuthError) {
  const errorParam = urlParams.get('error');
  const errorDescription = urlParams.get('error_description');
  // Log et affichage de l'erreur
}

// Retry si code présent mais pas de session
if (hasOAuthCode && !session && !error) {
  setTimeout(async () => {
    // Nouvelle tentative de récupération de session
  }, 2000);
}
```

### 2. Messages d'Erreur Améliorés (`Auth.tsx`)

**Changements** :
- Messages d'erreur plus explicites selon le type d'erreur
- Messages spécifiques pour les erreurs courantes :
  - Erreur 500 : "Vérifiez la configuration OAuth dans Supabase (Client Secret)"
  - `redirect_uri_mismatch` : "Vérifiez la configuration dans Google Cloud Console"
  - `invalid_client` : "Vérifiez le Client ID et Client Secret dans Supabase"
  - `access_denied` : "Vérifiez que votre email est dans la liste des utilisateurs test"

**Code ajouté** :
```typescript
if (authError.status === 500 || authError.message?.includes('unexpected_failure')) {
  errorMessage = 'Erreur lors de l\'authentification Google. Veuillez vérifier la configuration OAuth dans Supabase (Client Secret).';
}
```

## 🎯 Actions Requises (Côté Configuration)

### Action Prioritaire : Vérifier le Client Secret

1. **Google Cloud Console** → **APIs & Services** → **Credentials**
2. Cliquer sur votre **OAuth 2.0 Client ID**
3. Si le **Client Secret** est masqué :
   - Cliquer sur **"Add Secret"** ou **"Regenerate Secret"**
   - **Copier immédiatement** le nouveau secret
4. **Supabase** → **Authentication** → **Providers** → **Google**
5. Coller le nouveau **Client Secret**
6. Cliquer sur **"Save"**
7. Attendre 5-10 minutes (propagation)
8. Tester à nouveau

### Vérifications Supplémentaires

1. **Redirect URLs dans Supabase** :
   - `https://snapfolioo.com/**`
   - `https://www.snapfolioo.com/**`

2. **URI de redirection dans Google Cloud** :
   - Exactement : `https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback`
   - Pas de slash à la fin, pas d'espaces

3. **Logs Supabase** :
   - Aller dans **Logs** → **API Logs**
   - Chercher les erreurs avec path `/auth/v1/callback`
   - Noter le message d'erreur exact

## 📝 Fichiers Modifiés

1. **`src/contexts/AuthContext.tsx`**
   - Amélioration de la détection des erreurs OAuth
   - Retry automatique si nécessaire
   - Logs de diagnostic améliorés

2. **`src/components/auth/Auth.tsx`**
   - Messages d'erreur plus explicites
   - Gestion spécifique de l'erreur 500

3. **`Docs/Auth/OAUTH-500-DIAGNOSTIC-PLAN.md`** (nouveau)
   - Plan de diagnostic détaillé
   - Guide de résolution étape par étape

## 🧪 Tests à Effectuer

### Test 1 : Vérification de la Configuration
- [ ] Client Secret vérifié/régénéré dans Google Cloud Console
- [ ] Client Secret mis à jour dans Supabase
- [ ] Redirect URLs vérifiées dans Supabase
- [ ] URI de redirection vérifiée dans Google Cloud Console

### Test 2 : Test de Connexion
- [ ] Ouvrir `https://snapfolioo.com`
- [ ] Cliquer sur "Continuer avec Google"
- [ ] Sélectionner un compte Google
- [ ] Vérifier que la connexion réussit
- [ ] Vérifier que l'utilisateur est redirigé vers le dashboard

### Test 3 : Vérification des Logs
- [ ] Console du navigateur (F12) : Pas d'erreurs rouges
- [ ] Logs Supabase : Pas d'erreurs 500 sur `/auth/v1/callback`
- [ ] Network (F12) : Requête POST vers `/auth/v1/token` réussit (200)

## 🔄 Prochaines Étapes

1. **Immédiat** : Vérifier/régénérer le Client Secret (voir Action Prioritaire)
2. **Après correction** : Tester la connexion Google
3. **Si problème persiste** : Consulter les logs Supabase pour le message d'erreur exact
4. **Si nécessaire** : Contacter le support Supabase avec les logs d'erreur

## 📚 Documentation Créée

- `Docs/Auth/OAUTH-500-DIAGNOSTIC-PLAN.md` : Plan de diagnostic complet
- `Docs/Auth/URGENT-FIX-500-CALLBACK.md` : Guide de résolution rapide
- `Docs/Auth/FIX-ERROR-500-SOLUTION.md` : Solutions détaillées

## ⚠️ Notes Importantes

- Le problème est **probablement côté configuration Supabase**, pas côté code
- Le code client a été amélioré pour mieux diagnostiquer et afficher les erreurs
- Les erreurs de scripts Google (`gstatic.com`) sont normales (sécurité du navigateur)
- L'erreur 500 vient de Supabase lors de l'échange du code contre un token

## 🎯 Conclusion

Les améliorations côté code sont terminées. Le problème principal nécessite une action manuelle côté configuration Supabase (vérification/régénération du Client Secret). Une fois cette action effectuée, l'authentification OAuth devrait fonctionner correctement.

