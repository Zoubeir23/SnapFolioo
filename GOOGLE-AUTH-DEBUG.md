# 🔍 Guide de Débogage - Authentification Google

## 📋 Diagnostics Automatiques Ajoutés

J'ai ajouté des logs de débogage dans le code. Quand vous cliquez sur "Continuer avec Google", vous verrez maintenant dans la console :

```
🔵 Tentative de connexion Google...
📍 Redirect URL: http://localhost:5173
📊 Réponse OAuth: { data: {...}, error: null }
✅ Redirection vers Google initiée
```

## 🔴 Scénarios Possibles

### Scénario 1 : Rien ne se passe
**Symptôme** : Vous cliquez, mais aucune fenêtre Google ne s'ouvre

**Console montre** :
```
🔵 Tentative de connexion Google...
📍 Redirect URL: http://localhost:5173
❌ Erreur OAuth: { message: "..." }
```

**Solution** : Le provider Google n'est PAS activé dans Supabase
1. Allez sur : https://app.supabase.com/project/vifwjazwfiysucvuffri/auth/providers
2. Cherchez **Google** dans la liste
3. **ACTIVEZ** le toggle "Enable Sign in with Google"
4. Entrez vos identifiants :
   - Client ID : `39391372540-i9u66ul2g42qgfm9ju5dmf823k6ea5d9.apps.googleusercontent.com`
   - Client Secret : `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`
5. Cliquez sur **Save**

---

### Scénario 2 : Popup Google s'ouvre, mais erreur "redirect_uri_mismatch"
**Symptôme** : La fenêtre Google s'ouvre, mais affiche une erreur de redirection

**Console montre** :
```
🔵 Tentative de connexion Google...
📍 Redirect URL: http://localhost:5173
📊 Réponse OAuth: { data: { provider: 'google', url: 'https://...' }, error: null }
✅ Redirection vers Google initiée
```

**Puis erreur dans la popup** : "Error 400: redirect_uri_mismatch"

**Solution** : L'URI de redirection n'est PAS configuré dans Google Cloud Console
1. Allez sur : https://console.cloud.google.com/apis/credentials
2. Cliquez sur votre ID client OAuth : `39391372540-i9u66ul2g42qgfm9ju5dmf823k6ea5d9`
3. Dans **"URI de redirection autorisés"**, ajoutez EXACTEMENT :
   ```
   https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback
   ```
4. Dans **"Origines JavaScript autorisées"**, ajoutez :
   ```
   http://localhost:5173
   ```
5. Cliquez sur **Enregistrer**
6. Attendez 2-3 minutes pour la propagation
7. Réessayez

---

### Scénario 3 : Popup Google s'ouvre, mais erreur "Access blocked"
**Symptôme** : Google affiche "Access blocked: This app's request is invalid"

**Console montre** :
```
🔵 Tentative de connexion Google...
✅ Redirection vers Google initiée
```

**Puis dans la popup** : "Access blocked: This app's request is invalid"

**Solution** : Votre email n'est PAS dans les utilisateurs test
1. Allez sur : https://console.cloud.google.com/apis/credentials/consent
2. Scrollez jusqu'à **"Test users"**
3. Cliquez sur **"+ ADD USERS"**
4. Ajoutez votre adresse Gmail (celle que vous utilisez pour vous connecter)
5. Cliquez sur **Save**
6. Réessayez

---

### Scénario 4 : Connexion réussie, mais retour à la page de login
**Symptôme** : Google se connecte, mais vous êtes redirigé vers la page de login au lieu du dashboard

**Console montre** :
```
🔵 Tentative de connexion Google...
✅ Redirection vers Google initiée
(puis après retour de Google)
User logged in: { email: "...", ... }
```

**Solution** : Problème de gestion de session
1. Vérifiez que vous êtes bien sur `http://localhost:5173` (pas HTTPS)
2. Videz le cache du navigateur (Ctrl+Shift+Delete)
3. Vérifiez les cookies dans DevTools → Application → Cookies
4. Réessayez

---

## ✅ Checklist Complète de Configuration

### Étape 1 : Supabase Dashboard ✓
- [ ] Aller sur https://app.supabase.com/project/vifwjazwfiysucvuffri/auth/providers
- [ ] Activer **"Enable Sign in with Google"**
- [ ] Client ID : `39391372540-i9u66ul2g42qgfm9ju5dmf823k6ea5d9.apps.googleusercontent.com`
- [ ] Client Secret : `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`
- [ ] Cliquer sur **Save**

### Étape 2 : Google Cloud Console ✓
- [ ] Aller sur https://console.cloud.google.com/apis/credentials
- [ ] Cliquer sur l'ID client : `39391372540-i9u66ul2g42qgfm9ju5dmf823k6ea5d9`
- [ ] Ajouter URI de redirection : `https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback`
- [ ] Ajouter origine JavaScript : `http://localhost:5173`
- [ ] Cliquer sur **Enregistrer**

### Étape 3 : Test Users ✓
- [ ] Aller sur https://console.cloud.google.com/apis/credentials/consent
- [ ] Scrollez jusqu'à **"Test users"**
- [ ] Cliquer sur **"+ ADD USERS"**
- [ ] Ajouter votre Gmail
- [ ] Cliquer sur **Save**

### Étape 4 : Test Final ✓
- [ ] Attendre 2-3 minutes (propagation des changements)
- [ ] Redémarrer le serveur : `Ctrl+C` puis `npm run dev`
- [ ] Vider le cache : `Ctrl+Shift+R`
- [ ] Ouvrir la console : `F12`
- [ ] Cliquer sur "Continuer avec Google"
- [ ] Lire les logs dans la console
- [ ] Vérifier le scénario correspondant ci-dessus

---

## 📞 Si Ça Ne Marche Toujours Pas

Copiez-moi TOUS les messages de la console qui commencent par :
- 🔵 Tentative de connexion Google...
- 📍 Redirect URL: ...
- 📊 Réponse OAuth: ...
- ❌ Erreur OAuth: ...
- ✅ Redirection vers Google initiée

ET décrivez exactement ce qui se passe visuellement :
1. Le bouton se grise ?
2. Une popup s'ouvre ?
3. Si oui, quel message voyez-vous dans la popup ?
4. Êtes-vous redirigé quelque part ?
