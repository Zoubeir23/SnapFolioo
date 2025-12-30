# ✅ Checklist Configuration Supabase

## Étapes OBLIGATOIRES à vérifier

### 1. Dashboard Supabase - Authentication Settings

Allez sur: **https://supabase.com/dashboard/project/vifwjazwfiysucvuffri/auth/users**

#### A. Vérifier si vous pouvez créer des utilisateurs

1. Cliquez sur "Add user" (en haut à droite)
2. Si vous voyez un formulaire, c'est bon ✅
3. Si vous voyez une erreur, notez-la

#### B. Vérifier les paramètres Email

Allez dans: **Authentication → Email Templates**

Vérifiez:
- [ ] "Enable email confirmations" - Statut: **Activé** ou **Désactivé**?
  - Si **Activé**: Les utilisateurs doivent confirmer leur email avant de se connecter
  - Si **Désactivé**: Les utilisateurs peuvent se connecter immédiatement

**RECOMMANDATION**: Désactivez temporairement pour tester

#### C. Vérifier Site URL

Allez dans: **Authentication → URL Configuration**

Vérifiez que vous avez:
- [ ] **Site URL**: `http://localhost:5173`
- [ ] **Redirect URLs**:
  - `http://localhost:5173/`
  - `http://localhost:5173/**`

#### D. Vérifier les Providers

Allez dans: **Authentication → Providers**

**Email Provider:**
- [ ] Status: **Activé** (doit être vert)

**Google Provider:**
- [ ] Status: Activé ou Désactivé?
- [ ] Client ID: Configuré?
- [ ] Client Secret: Configuré?

### 2. Vérifier les Policies (Row Level Security)

Allez dans: **Database → Policies**

Si vous avez une table `portfolios`:
- [ ] Vérifier qu'il y a des policies pour INSERT/SELECT/UPDATE/DELETE
- [ ] Si AUCUNE policy, l'authentification peut fonctionner mais les requêtes échoueront

### 3. Vérifier les Logs

Allez dans: **Logs → Realtime Logs**

- [ ] Activez les logs en temps réel
- [ ] Essayez de vous connecter depuis votre app
- [ ] Regardez les erreurs qui apparaissent

---

## Tests à effectuer

### Test 1: Inscription Email/Password

1. Ouvrez `http://localhost:5173/test-auth-debug.html`
2. Entrez un email de test: `test-debug-${TIMESTAMP}@example.com`
3. Password: `Test123456`
4. Cliquez sur "Tester Inscription"
5. **Résultat attendu**:
   - ✅ Si "Inscription réussie" → Tout fonctionne!
   - ❌ Si erreur → Notez le message exact

### Test 2: Connexion Email/Password

**IMPORTANT**: Vous ne pouvez vous connecter qu'avec un utilisateur qui existe déjà!

**Option A - Créer un utilisateur manuellement:**
1. Allez dans Supabase Dashboard → Authentication → Users
2. Cliquez sur "Add user"
3. Email: `testuser@example.com`
4. Password: `Test123456`
5. Décochez "Auto Confirm User" si vous voulez tester la confirmation
6. Cliquez sur "Create user"

**Option B - Utiliser un compte existant:**
- Si vous avez déjà créé un compte, utilisez-le

**Puis testez:**
1. Dans `test-auth-debug.html`
2. Entrez l'email et le password du compte existant
3. Cliquez sur "Tester Connexion"
4. **Résultat attendu**:
   - ✅ Si "Connexion réussie" → Email/Password fonctionne!
   - ❌ Si "Email ou mot de passe incorrect" → Le compte n'existe pas OU le password est faux
   - ❌ Si "Email not confirmed" → Le compte existe mais n'est pas confirmé

### Test 3: Google OAuth

**PREREQUIS**: Google OAuth doit être configuré dans Supabase!

1. Dans `test-auth-debug.html`
2. Cliquez sur "Tester Google OAuth"
3. **Résultats possibles**:
   - ✅ Redirection vers Google → OAuth fonctionne!
   - ❌ Erreur "Provider not enabled" → Google OAuth n'est pas activé dans Supabase
   - ❌ Erreur "Invalid redirect URL" → Les URLs de redirection ne sont pas configurées

---

## Erreurs Courantes et Solutions

### Erreur: "Invalid login credentials"
**Cause**: Le compte n'existe pas ou le mot de passe est incorrect
**Solution**:
1. Créez le compte manuellement dans Supabase Dashboard
2. OU inscrivez-vous d'abord avant de vous connecter

### Erreur: "Email not confirmed"
**Cause**: La confirmation email est activée mais l'utilisateur n'a pas confirmé
**Solutions**:
1. **Temporaire**: Désactivez "Enable email confirmations" dans Supabase
2. **Permanent**: Configurez un service SMTP pour envoyer les emails
3. **Manuel**: Dans Dashboard → Users, cliquez sur le user → "Confirm email"

### Erreur: "User already registered"
**Cause**: Vous essayez de créer un compte qui existe déjà
**Solution**: Utilisez un autre email OU connectez-vous au lieu de vous inscrire

### Erreur: "Provider not enabled: google"
**Cause**: Google OAuth n'est pas activé dans Supabase
**Solution**:
1. Allez dans Authentication → Providers → Google
2. Activez le provider
3. Ajoutez votre Client ID et Client Secret de Google Cloud Console

### Erreur: "Invalid redirect URL"
**Cause**: L'URL de redirection n'est pas dans la liste autorisée
**Solution**:
1. Allez dans Authentication → URL Configuration
2. Ajoutez `http://localhost:5173/` dans "Redirect URLs"

### Aucune erreur mais rien ne se passe
**Causes possibles**:
1. JavaScript désactivé dans le navigateur
2. Bloqueur de publicités qui bloque les requêtes
3. CORS bloqué (peu probable avec Supabase)
**Solution**: Ouvrez la console du navigateur (F12) et regardez les erreurs

---

## Commandes de Diagnostic

### Vérifier la configuration locale

```bash
# Afficher l'URL Supabase
grep VITE_SUPABASE_URL .env

# Vérifier que la clé anon est valide (doit être un JWT)
grep VITE_SUPABASE_ANON_KEY .env | cut -d'=' -f2 | cut -d'.' -f2 | base64 -d 2>/dev/null
```

### Tester la connexion à Supabase

```bash
# Test avec curl
curl https://vifwjazwfiysucvuffri.supabase.co/rest/v1/ \
  -H "apikey: VOTRE_ANON_KEY"
```

Si vous obtenez un JSON en réponse, la connexion fonctionne ✅

---

## Contact Support Supabase

Si rien ne fonctionne après avoir vérifié tout ce qui précède:

1. Allez sur le Dashboard Supabase
2. En bas à droite, cliquez sur le bouton de support (💬)
3. Décrivez votre problème:
   ```
   Unable to authenticate users with email/password.

   Project ID: vifwjazwfiysucvuffri
   Error: [Votre erreur exacte]

   Steps to reproduce:
   1. Sign up with email/password
   2. [Résultat observé]

   Expected: User should be created and logged in
   Actual: [Ce qui se passe réellement]
   ```

---

## Prochaine Étape

**Après avoir fait ces vérifications, revenez avec:**
1. Le message d'erreur EXACT que vous voyez
2. Les logs de la console du navigateur
3. Le statut de "Enable email confirmations" (Activé/Désactivé)
4. Si vous avez réussi à créer un user manuellement dans le Dashboard

Je pourrai alors vous donner la solution précise!
