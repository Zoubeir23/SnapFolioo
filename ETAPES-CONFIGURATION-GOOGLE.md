# 🎯 Étapes de Configuration Google OAuth (Simple & Visuel)

## ⚡ Configuration Rapide (5 minutes)

### 📍 ÉTAPE 1 : Supabase Dashboard

**🔗 Lien direct** : https://app.supabase.com/project/vifwjazwfiysucvuffri/auth/providers

#### Actions :
1. Dans le menu de gauche, cliquez sur **"Authentication"** (icône 🔐)
2. Cliquez sur **"Providers"**
3. Dans la liste, trouvez **"Google"**
4. **ACTIVEZ** le toggle (il doit devenir VERT ✅)
5. Remplissez les champs :

```
Client ID (OAuth):
39391372540-i9u66ul2g42qgfm9ju5dmf823k6ea5d9.apps.googleusercontent.com

Client Secret (OAuth):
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
```

6. Scrollez en bas et cliquez sur **"Save"**

#### ✅ Vérification :
- Le toggle Google est VERT
- Les champs Client ID et Client Secret sont remplis
- Un message "Successfully saved" apparaît

---

### 📍 ÉTAPE 2 : Google Cloud Console - Redirect URIs

**🔗 Lien direct** : https://console.cloud.google.com/apis/credentials

#### Actions :
1. Dans la liste "OAuth 2.0 Client IDs", trouvez :
   ```
   39391372540-i9u66ul2g42qgfm9ju5dmf823k6ea5d9
   ```
2. **Cliquez dessus** (toute la ligne est cliquable)
3. Vous êtes maintenant sur la page "Edit OAuth client"

#### Partie A : Redirect URIs
1. Scrollez jusqu'à **"Authorized redirect URIs"**
2. Cliquez sur **"+ ADD URI"**
3. **Copiez-collez EXACTEMENT** :
   ```
   https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback
   ```
4. Appuyez sur **Entrée** ou cliquez ailleurs

**⚠️ IMPORTANT** :
- Pas d'espace avant/après
- Commence par `https://` (pas `http://`)
- Se termine par `/callback`
- Pas de slash `/` à la fin après callback

#### Partie B : JavaScript Origins
1. Scrollez jusqu'à **"Authorized JavaScript origins"**
2. Cliquez sur **"+ ADD URI"**
3. Ajoutez :
   ```
   http://localhost:5173
   ```
4. Appuyez sur **Entrée**

#### Sauvegarde :
1. Scrollez **tout en bas** de la page
2. Cliquez sur le bouton bleu **"SAVE"**
3. Attendez le message de confirmation

#### ✅ Vérification :
Vous devez voir dans la liste :
```
Authorized redirect URIs:
✓ https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback

Authorized JavaScript origins:
✓ http://localhost:5173
```

---

### 📍 ÉTAPE 3 : Google Cloud Console - Test Users

**🔗 Lien direct** : https://console.cloud.google.com/apis/credentials/consent

#### Actions :
1. Vous êtes sur la page "OAuth consent screen"
2. Scrollez vers le bas jusqu'à la section **"Test users"**
3. Cliquez sur **"+ ADD USERS"**
4. Dans le champ qui apparaît, entrez **votre adresse Gmail**
   ```
   exemple: votre.email@gmail.com
   ```
5. Appuyez sur **Entrée**
6. Cliquez sur **"SAVE"**

#### ✅ Vérification :
Vous voyez votre email dans la liste "Test users" :
```
Test users:
✓ votre.email@gmail.com
```

---

## 🧪 Test de la Configuration

### Préparation :
1. **Attendez 2-3 minutes** (temps de propagation des changements)
2. Dans votre terminal, arrêtez le serveur : **Ctrl+C**
3. Redémarrez : `npm run dev`
4. Dans le navigateur : **Ctrl+Shift+R** (vider le cache)

### Test :
1. Allez sur http://localhost:5173
2. Ouvrez la console : **F12** → onglet **Console**
3. Cliquez sur **"Continuer avec Google"**

### Résultats Possibles :

#### ✅ Succès :
```
Console affiche :
🔵 Tentative de connexion Google...
📍 Redirect URL: http://localhost:5173
📊 Réponse OAuth: { data: {...}, error: null }
✅ Redirection vers Google initiée

Puis :
→ Popup Google s'ouvre
→ Vous sélectionnez votre compte
→ Vous êtes redirigé vers le dashboard
```

#### ❌ Erreur "redirect_uri_mismatch" :
```
Popup Google affiche :
Error 400: redirect_uri_mismatch
```
**Solution** : Retournez à l'ÉTAPE 2, vérifiez que l'URI est EXACTEMENT :
```
https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback
```

#### ❌ Erreur "Access blocked" :
```
Popup Google affiche :
Access blocked: This app's request is invalid
```
**Solution** : Retournez à l'ÉTAPE 3, vérifiez que votre email est dans les test users.

#### ❌ Erreur dans la console :
```
Console affiche :
❌ Erreur OAuth: { message: "..." }
```
**Solution** : Retournez à l'ÉTAPE 1, vérifiez que Google est ACTIVÉ dans Supabase.

---

## 📋 Checklist Finale

Cochez chaque étape :

### Supabase :
- [ ] Aller sur https://app.supabase.com/project/vifwjazwfiysucvuffri/auth/providers
- [ ] Google provider activé (toggle VERT)
- [ ] Client ID configuré
- [ ] Client Secret configuré
- [ ] Cliqué sur Save

### Google Cloud Console :
- [ ] Aller sur https://console.cloud.google.com/apis/credentials
- [ ] Cliquer sur l'ID client `39391372540...`
- [ ] Redirect URI ajouté : `https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback`
- [ ] JavaScript origin ajouté : `http://localhost:5173`
- [ ] Cliqué sur Save

### Test Users :
- [ ] Aller sur https://console.cloud.google.com/apis/credentials/consent
- [ ] Email ajouté dans Test users
- [ ] Cliqué sur Save

### Test :
- [ ] Attendu 2-3 minutes
- [ ] Redémarré le serveur
- [ ] Vidé le cache (Ctrl+Shift+R)
- [ ] Ouvert la console (F12)
- [ ] Testé "Continuer avec Google"

---

## 🎓 Comprendre les 3 Configurations

### Pourquoi Supabase ?
Supabase gère l'authentification. Si Google n'est pas activé dans Supabase, le bouton ne fonctionnera pas du tout.

### Pourquoi Redirect URI ?
Après connexion, Google renvoie l'utilisateur vers Supabase (pas directement vers votre app). Si l'URI n'est pas autorisée, Google refuse.

### Pourquoi Test Users ?
Votre app OAuth est en mode "Testing" (non publié). Google autorise seulement les emails que vous avez whitelistés.

---

## 📞 Aide Supplémentaire

Si après avoir suivi TOUTES les étapes ça ne marche toujours pas :

1. **Faites une capture d'écran** de :
   - Page Supabase (montrant Google activé)
   - Page Google Cloud Console (montrant les redirect URIs)
   - Page OAuth consent screen (montrant les test users)

2. **Copiez les logs de la console** :
   - Tout ce qui commence par 🔵, 📍, 📊, ❌, ✅

3. **Décrivez exactement** ce qui se passe :
   - Le bouton se grise ?
   - Une popup s'ouvre ?
   - Quel message voyez-vous ?

Envoyez-moi tout ça et je trouverai le problème ! 💪

---

## ⏱️ Temps Estimé

- ÉTAPE 1 (Supabase) : **1 minute**
- ÉTAPE 2 (Redirect URIs) : **2 minutes**
- ÉTAPE 3 (Test Users) : **1 minute**
- Attente propagation : **2-3 minutes**
- Test : **1 minute**

**Total : ~7 minutes** ⏰
