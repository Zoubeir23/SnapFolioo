# ✅ Configuration Finale - Local ET Production

## 🎯 Objectif

Pouvoir se connecter avec Google OAuth :
- ✅ En **local** (`http://localhost:5173`) → reste sur localhost
- ✅ En **production** (`https://snapfolioo.com`) → reste sur snapfolioo.com

**Sans avoir à changer quoi que ce soit entre les deux !**

---

## 📋 Configuration Supabase (UNE SEULE FOIS)

Dans **Supabase** > **Authentication** > **URL Configuration** :

### 1. Site URL
```
https://snapfolioo.com
```

### 2. Redirect URLs
Ajoutez ces 3 URLs (une par ligne) :
```
https://snapfolioo.com
https://www.snapfolioo.com
http://localhost:5173
```

⚠️ **IMPORTANT** : `http://localhost:5173` **SANS SLASH** à la fin

Cliquez sur **"Save changes"**.

---

## 🔧 Comment ça marche

### En Local (`http://localhost:5173`)
1. Vous cliquez sur "Continuer avec Google"
2. Le code détecte que vous êtes sur `localhost`
3. Il sauvegarde dans `localStorage` : `oauth_redirect_local = true`
4. Il envoie à Supabase : `redirectTo: http://localhost:5173`
5. Si Supabase redirige quand même vers `snapfolioo.com`, le script dans `index.html` détecte immédiatement et vous redirige vers `localhost:5173`

### En Production (`https://snapfolioo.com`)
1. Vous cliquez sur "Continuer avec Google"
2. Le code détecte que vous êtes sur `snapfolioo.com`
3. Il envoie à Supabase : `redirectTo: https://snapfolioo.com`
4. Supabase vous redirige vers `snapfolioo.com` ✅

---

## 🧪 Test

### Test en Local
1. Démarrez le serveur : `npm run dev`
2. Ouvrez `http://localhost:5173`
3. Cliquez sur "Continuer avec Google"
4. Authentifiez-vous
5. **Résultat attendu** : Vous restez sur `http://localhost:5173` ✅

### Test en Production
1. Allez sur `https://snapfolioo.com`
2. Cliquez sur "Continuer avec Google"
3. Authentifiez-vous
4. **Résultat attendu** : Vous restez sur `https://snapfolioo.com` ✅

---

## 🐛 Si ça ne marche pas

### Vérification 1 : Console du Navigateur
Ouvrez la console (F12) et vérifiez :
- Quand vous cliquez sur "Continuer avec Google", vous devriez voir : `"OAuth redirect URL"` avec `redirectUrl: "http://localhost:5173"`
- Si vous êtes redirigé vers `snapfolioo.com`, vous devriez voir : `"🔴 [PRE-REACT] Redirection OAuth: Production -> Localhost"`

### Vérification 2 : localStorage
Dans la console, tapez :
```javascript
localStorage.getItem('oauth_redirect_local')
localStorage.getItem('oauth_redirect_url')
```

Avant l'authentification (en local) :
- `oauth_redirect_local` = `"true"`
- `oauth_redirect_url` = `"http://localhost:5173"`

### Vérification 3 : Supabase
Vérifiez que dans Supabase :
- **Site URL** = `https://snapfolioo.com`
- **Redirect URLs** contient `http://localhost:5173` (sans slash)

---

## ✅ Checklist

- [ ] Site URL dans Supabase = `https://snapfolioo.com`
- [ ] Redirect URLs dans Supabase contient `http://localhost:5173` (sans slash)
- [ ] Test en local : connexion Google → reste sur localhost ✅
- [ ] Test en production : connexion Google → reste sur snapfolioo.com ✅

---

## 🎉 C'est tout !

Une fois configuré, vous n'avez **RIEN D'AUTRE À FAIRE**. Le code détecte automatiquement où vous êtes et utilise la bonne URL.

