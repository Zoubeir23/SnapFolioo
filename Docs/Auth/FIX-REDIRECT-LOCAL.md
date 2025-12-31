# 🔧 Correction : Redirection vers Production au lieu de Localhost

## 🐛 Problème

Après l'authentification Google en local, Supabase redirige vers `https://snapfolioo.com` au lieu de `http://localhost:5173`.

## ✅ Solution Implémentée

Le code a été modifié pour :

1. **Marquer qu'on est en local** : Quand on lance l'OAuth en local, on stocke `oauth_redirect_local: true` dans `localStorage`.

2. **Détecter la redirection vers la production** : Si on est redirigé vers `snapfolioo.com` avec un code OAuth et qu'on devrait être en local, on redirige automatiquement vers `localhost:5173`.

3. **Nettoyer le localStorage** : Après la redirection ou la connexion réussie, on supprime le marqueur.

## 📋 Vérifications à Faire dans Supabase

### 1. Vérifier les Redirect URLs

Dans **Supabase** > **Authentication** > **URL Configuration** :

**Redirect URLs** doivent inclure **EXACTEMENT** (sans slash à la fin) :
```
http://localhost:5173
http://localhost:5174
https://www.snapfolioo.com
```

⚠️ **IMPORTANT** : 
- Pas de slash à la fin (`http://localhost:5173` et non `http://localhost:5173/`)
- Pas d'espaces
- Une URL par ligne

### 2. Vérifier la Default Redirect URL

La **Default Redirect URL** doit être :
```
https://snapfolioo.com
```

Cette URL est utilisée comme fallback si l'URL dans `redirectTo` ne correspond pas exactement à une URL dans la liste des Redirect URLs.

## 🧪 Test

1. **Démarrer le serveur local** :
   ```bash
   npm run dev
   ```

2. **Ouvrir** `http://localhost:5173`

3. **Cliquer sur "Continuer avec Google"**

4. **S'authentifier avec Google**

5. **Vérifier** :
   - Si vous êtes redirigé vers `http://localhost:5173` → ✅ Ça marche !
   - Si vous êtes redirigé vers `https://snapfolioo.com` → Le code devrait automatiquement vous rediriger vers `localhost:5173`

## 🔍 Debug

Si la redirection automatique ne fonctionne pas :

1. **Ouvrir la console** (F12) et vérifier les logs :
   - Vous devriez voir : `"Redirection OAuth: Production -> Localhost"`

2. **Vérifier localStorage** :
   ```javascript
   localStorage.getItem('oauth_redirect_local')
   ```
   - Devrait être `"true"` avant l'authentification
   - Devrait être `null` après la redirection

3. **Vérifier les Redirect URLs dans Supabase** :
   - `http://localhost:5173` doit être **exactement** dans la liste (sans slash, sans espace)

## ⚠️ Note Importante

Si Supabase redirige toujours vers la production, c'est probablement parce que :
- L'URL dans `redirectTo` ne correspond pas **exactement** à une URL dans la liste des Redirect URLs
- Il y a une différence subtile (slash à la fin, espace, etc.)

Dans ce cas, vérifiez que :
- `http://localhost:5173` dans le code = `http://localhost:5173` dans Supabase (exactement identique)

