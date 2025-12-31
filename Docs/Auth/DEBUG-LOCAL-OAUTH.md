# 🔍 Débogage OAuth en Local

## ✅ Vérifications à Faire

### 1. Vérifier que le serveur local tourne
```bash
npm run dev
```
Le serveur doit être accessible sur `http://localhost:5173`

### 2. Vérifier la Console du Navigateur (F12)

#### Onglet Console
Cherchez des erreurs en rouge, notamment :
- `redirect_uri_mismatch`
- `access_denied`
- `invalid_client`
- Erreurs 400, 401, 403, 500

#### Onglet Network
1. Cliquez sur "Continuer avec Google"
2. Cherchez la requête vers `supabase.co/auth/v1/authorize`
3. Regardez les **Headers** de la requête :
   - Vérifiez le `redirect_to` dans les query params
   - Il doit être `http://localhost:5173/` (pas `https://snapfolioo.com`)

### 3. Vérifier la Configuration Supabase

Dans **Supabase** > **Authentication** > **URL Configuration** :

**Default Redirect URL** doit être :
```
https://snapfolioo.com
```

**Redirect URLs** doivent inclure :
```
http://localhost:5173
http://localhost:5174
https://www.snapfolioo.com
```

### 4. Vérifier la Configuration Google Cloud

Dans **Google Cloud Console** > **APIs & Services** > **Credentials** > Votre OAuth Client :

**Origines JavaScript autorisées** :
```
http://localhost:5173
http://localhost:5174
http://localhost:5175
https://www.snapfolioo.com
```

**URI de redirection autorisés** :
```
https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback
```

### 5. Vérifier les Utilisateurs Test Google

Si l'application est en mode "Test" :
1. Allez dans **Google Cloud Console** > **Écran de consentement OAuth**
2. Scrollez jusqu'à **"Utilisateurs test"**
3. Vérifiez que votre email Gmail est dans la liste
4. Si non, ajoutez-le avec **"+ ADD USERS"**

### 6. Vérifier le Code de Redirection

Le code dans `AuthContext.tsx` doit utiliser `window.location.origin` en local :

```typescript
const signInWithGoogle = async () => {
  const productionUrl = import.meta.env.VITE_APP_URL;
  const currentOrigin = window.location.origin;
  
  let redirectUrl: string;
  
  if (productionUrl && !currentOrigin.includes('localhost')) {
    redirectUrl = `${productionUrl}${window.location.pathname}`;
  } else {
    redirectUrl = `${currentOrigin}${window.location.pathname}`;
  }
  
  // ...
};
```

### 7. Nettoyer le Cache

1. **Cache du navigateur** : Ctrl+Shift+R (ou Cmd+Shift+R sur Mac)
2. **Cookies** : Supprimez les cookies pour `localhost` et `supabase.co`
3. **LocalStorage** : Ouvrez la console (F12) et tapez :
   ```javascript
   localStorage.clear();
   sessionStorage.clear();
   ```

### 8. Vérifier les Variables d'Environnement

Dans votre fichier `.env` (à la racine du projet) :
```env
VITE_SUPABASE_URL=https://vifwjazwfiysucvuffri.supabase.co
VITE_SUPABASE_ANON_KEY=votre_cle_anonyme
VITE_APP_URL=https://snapfolioo.com
```

⚠️ **IMPORTANT** : `VITE_APP_URL` ne doit PAS être utilisé en local. Le code doit détecter automatiquement `localhost`.

---

## 🐛 Erreurs Courantes

### Erreur "redirect_uri_mismatch"

**Cause** : L'URL de redirection dans le code ne correspond pas à celle configurée dans Google Cloud.

**Solution** :
1. Vérifiez que `http://localhost:5173` est bien dans les **Origines JavaScript autorisées** de Google Cloud
2. Vérifiez que le code utilise bien `window.location.origin` en local
3. Redémarrez le serveur : `npm run dev`

### Erreur "access_denied"

**Cause** : L'application est en mode "Test" et votre email n'est pas dans les utilisateurs test.

**Solution** :
1. Ajoutez votre email dans **Google Cloud Console** > **Écran de consentement OAuth** > **Utilisateurs test**
2. Attendez 2-3 minutes
3. Réessayez

### Le bouton Google ne fait rien

**Cause** : Popup bloquée ou erreur JavaScript.

**Solution** :
1. Autorisez les popups pour `localhost` dans les paramètres du navigateur
2. Vérifiez la console (F12) pour les erreurs JavaScript
3. Vérifiez que Supabase est bien configuré avec les bons identifiants

### Redirection vers la production au lieu de localhost

**Cause** : Le code utilise `VITE_APP_URL` même en local.

**Solution** :
1. Vérifiez que le code détecte `localhost` dans `window.location.origin`
2. Le code doit utiliser `window.location.origin` si `currentOrigin.includes('localhost')`

---

## 📝 Checklist de Débogage

- [ ] Serveur local tourne sur `http://localhost:5173`
- [ ] Console du navigateur ne montre pas d'erreurs
- [ ] `http://localhost:5173` est dans les Redirect URLs de Supabase
- [ ] `http://localhost:5173` est dans les Origines JavaScript de Google Cloud
- [ ] Votre email est dans les Utilisateurs test de Google Cloud
- [ ] Cache du navigateur vidé
- [ ] Cookies supprimés
- [ ] Variables d'environnement correctes
- [ ] Code utilise `window.location.origin` en local

---

## 🔧 Test Rapide

1. Ouvrez `http://localhost:5173` dans votre navigateur
2. Ouvrez la console (F12) > Onglet **Network**
3. Cliquez sur "Continuer avec Google"
4. Cherchez la requête vers `supabase.co/auth/v1/authorize`
5. Cliquez dessus et regardez les **Query String Parameters**
6. Vérifiez que `redirect_to` contient `http://localhost:5173/`

Si `redirect_to` contient `https://snapfolioo.com` au lieu de `http://localhost:5173/`, le problème vient du code qui ne détecte pas correctement l'environnement local.

