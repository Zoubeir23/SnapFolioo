# ✅ Vérifier la Configuration Supabase pour la Redirection Local

## 🔴 Problème

Quand vous vous connectez en local (`http://localhost:5173`), Supabase vous redirige vers la production (`https://snapfolioo.com`) au lieu de rester sur localhost.

## 🔍 Cause

Supabase utilise la **"Default Redirect URL"** si l'URL dans `redirectTo` ne correspond **PAS EXACTEMENT** à une URL dans la liste des **"Redirect URLs"**.

## ✅ Solution : Vérifier dans Supabase

### Étape 1 : Accéder à la Configuration

1. Allez sur [app.supabase.com](https://app.supabase.com)
2. Ouvrez votre projet
3. **Authentication** → **URL Configuration**

### Étape 2 : Vérifier les Redirect URLs

Dans la section **"Redirect URLs"**, vous devez avoir **EXACTEMENT** :

```
http://localhost:5173/
```

ou

```
http://localhost:5173
```

⚠️ **IMPORTANT** :
- L'URL doit être **EXACTEMENT** identique à celle utilisée dans le code
- Avec ou sans slash à la fin, mais **TOUJOURS LA MÊME** dans le code et dans Supabase
- Pas d'espaces avant ou après
- Une URL par ligne

### Étape 3 : Vérifier la Default Redirect URL

La **"Default Redirect URL"** doit être :
```
https://snapfolioo.com
```

Cette URL est utilisée comme fallback si l'URL dans `redirectTo` ne correspond pas à une URL dans la liste.

## 🔧 Correction du Code

Le code a été modifié pour utiliser `http://localhost:5173/` (avec slash) pour correspondre à ce qui est probablement dans Supabase.

Si dans Supabase vous avez `http://localhost:5173` (sans slash), modifiez le code pour utiliser la même chose.

## 🧪 Test

1. **Vérifiez dans Supabase** que `http://localhost:5173/` est dans les Redirect URLs
2. **Redémarrez le serveur** :
   ```bash
   npm run dev
   ```
3. **Ouvrez** `http://localhost:5173`
4. **Cliquez sur "Continuer avec Google"**
5. **Authentifiez-vous**

### Résultat Attendu

- ✅ Si Supabase redirige vers `snapfolioo.com`, le code détecte automatiquement et vous redirige vers `localhost:5173`
- ✅ Vous devriez voir dans la console : `"🔴 Redirection OAuth: Production -> Localhost"`

## 🐛 Si ça ne marche toujours pas

### Vérification 1 : Correspondance Exacte

Vérifiez que l'URL dans le code correspond **EXACTEMENT** à celle dans Supabase :

**Dans le code** (`src/contexts/AuthContext.tsx`, ligne ~266) :
```typescript
redirectUrl = `http://localhost:5173/`;  // Avec ou sans slash ?
```

**Dans Supabase** :
- `http://localhost:5173/` (avec slash) OU
- `http://localhost:5173` (sans slash)

➡️ **Ils doivent être IDENTIQUES !**

### Vérification 2 : Console du Navigateur

Ouvrez la console (F12) et vérifiez :
1. Quand vous cliquez sur "Continuer avec Google", regardez les logs
2. Vous devriez voir : `"OAuth redirect URL"` avec `redirectUrl: "http://localhost:5173/"`
3. Si vous êtes redirigé vers `snapfolioo.com`, vous devriez voir : `"🔴 Redirection OAuth: Production -> Localhost"`

### Vérification 3 : localStorage

Dans la console, tapez :
```javascript
localStorage.getItem('oauth_redirect_local')
localStorage.getItem('oauth_redirect_url')
```

Avant l'authentification :
- `oauth_redirect_local` devrait être `"true"`
- `oauth_redirect_url` devrait être `"http://localhost:5173/"`

Après la redirection :
- Les deux devraient être `null`

## 📝 Checklist

- [ ] `http://localhost:5173/` (ou `http://localhost:5173` sans slash) est dans les Redirect URLs de Supabase
- [ ] L'URL dans le code correspond EXACTEMENT à celle dans Supabase
- [ ] La Default Redirect URL est `https://snapfolioo.com`
- [ ] Le serveur local tourne sur `http://localhost:5173`
- [ ] Test effectué : connexion Google en local
- [ ] Résultat : redirection vers `localhost:5173` (pas `snapfolioo.com`)

