# 🔍 Plan de Diagnostic et Résolution - Erreur 500 OAuth

## 📊 Analyse du Problème

### Symptômes
- ✅ Le callback OAuth arrive correctement avec `?code=...`
- ❌ Supabase retourne une erreur **500** lors de l'échange du code contre un token
- ❌ Message d'erreur : `"unexpected_failure"`

### Causes Probables (par ordre de probabilité)

1. **Client Secret incorrect ou expiré** dans Supabase (90% probable)
2. **Problème de configuration Redirect URLs** dans Supabase (5% probable)
3. **Problème de schéma/base de données** (RLS, contraintes) (3% probable)
4. **Problème de configuration Google Cloud** (2% probable)

## 🎯 Plan d'Action

### Phase 1 : Diagnostic Immédiat (Côté Supabase)

#### Étape 1.1 : Vérifier les Logs Supabase
- [ ] Aller dans **Logs** → **API Logs**
- [ ] Chercher les erreurs avec path `/auth/v1/callback`
- [ ] Cliquer sur l'erreur 500
- [ ] **Noter le message d'erreur exact**

#### Étape 1.2 : Vérifier la Configuration Google OAuth
- [ ] **Supabase** → **Authentication** → **Providers** → **Google**
- [ ] Vérifier que **Enable Sign in with Google** est activé
- [ ] Vérifier que **Client ID** est rempli et correct
- [ ] Vérifier que **Client Secret** est rempli et correct
- [ ] **Si le secret est masqué** : Régénérer dans Google Cloud Console

#### Étape 1.3 : Vérifier les Redirect URLs
- [ ] **Supabase** → **Authentication** → **URL Configuration**
- [ ] Vérifier que **Site URL** = `https://snapfolioo.com`
- [ ] Vérifier que **Redirect URLs** contient `https://snapfolioo.com/**`

### Phase 2 : Vérification Google Cloud Console

#### Étape 2.1 : Vérifier l'URI de Redirection
- [ ] **Google Cloud Console** → **APIs & Services** → **Credentials**
- [ ] Cliquer sur votre **OAuth 2.0 Client ID**
- [ ] Vérifier que **"Authorized redirect URIs"** contient exactement :
  ```
  https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback
  ```
- [ ] Pas de slash à la fin, pas d'espaces

#### Étape 2.2 : Régénérer le Client Secret (si nécessaire)
- [ ] Si le secret est masqué ou suspect
- [ ] Cliquer sur **"Add Secret"** ou **"Regenerate Secret"**
- [ ] **Copier immédiatement** le nouveau secret
- [ ] Mettre à jour dans Supabase
- [ ] Cliquer sur **"Save"**

### Phase 3 : Amélioration Côté Code (Optionnel)

Si le problème persiste après les vérifications ci-dessus, améliorer la gestion d'erreur côté client :

#### Étape 3.1 : Ajouter un Handler de Callback Explicite
- [ ] Créer une fonction pour gérer explicitement le callback OAuth
- [ ] Appeler `supabase.auth.exchangeCodeForSession()` si nécessaire
- [ ] Améliorer les messages d'erreur pour l'utilisateur

#### Étape 3.2 : Ajouter des Logs de Diagnostic
- [ ] Logger les paramètres du callback
- [ ] Logger les erreurs détaillées
- [ ] Afficher un message d'erreur plus clair à l'utilisateur

## 🔧 Solution Immédiate Recommandée

**Action Prioritaire** : Vérifier et régénérer le Client Secret

1. **Google Cloud Console** → Régénérer le Client Secret
2. **Supabase** → Mettre à jour le Client Secret
3. **Attendre 5-10 minutes** (propagation)
4. **Tester à nouveau**

## 📝 Notes Importantes

- Le problème est **probablement côté configuration Supabase**, pas côté code
- Le code client semble correct avec `detectSessionInUrl: true`
- Les erreurs de scripts Google (`gstatic.com`) sont normales (sécurité du navigateur)
- L'erreur 500 vient de Supabase lors de l'échange du code contre un token

## 🆘 Si le Problème Persiste

1. Vérifier les **logs Supabase** pour le message d'erreur exact
2. Vérifier les **contraintes de base de données** (RLS, foreign keys)
3. Vérifier le **schéma d'authentification** (pas de modifications non standard)
4. Contacter le **support Supabase** avec les logs d'erreur

