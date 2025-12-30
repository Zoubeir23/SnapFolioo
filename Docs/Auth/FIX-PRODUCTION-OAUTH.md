# 🔧 Correction OAuth en Production - snapfolioo.com

## 🐛 Problème

Après la connexion Google sur **snapfolioo.com**, vous êtes redirigé vers `http://localhost:3000/?code=...` au lieu de rester sur votre site.

## ✅ Solution Rapide

### Étape 1 : Ajouter la Variable d'Environnement dans Vercel

1. Allez sur [vercel.com](https://vercel.com)
2. Sélectionnez votre projet **SnapFolio**
3. Allez dans **Settings** → **Environment Variables**
4. Ajoutez cette variable :

```
VITE_APP_URL = https://snapfolioo.com
```

5. **IMPORTANT** : Sélectionnez **Production**, **Preview**, et **Development**
6. Cliquez sur **Save**
7. **Redéployez** votre application (Vercel → Deployments → ... → Redeploy)

### Étape 2 : Vérifier les Redirect URLs dans Supabase

1. Allez sur [app.supabase.com](https://app.supabase.com)
2. Sélectionnez votre projet
3. Allez dans **Authentication** → **URL Configuration**
4. Dans **"Redirect URLs"**, vous DEVEZ avoir **EXACTEMENT** :

```
https://snapfolioo.com/**
https://www.snapfolioo.com/**
https://snapfolioo.vercel.app/**
```

5. Dans **"Site URL"**, mettez :

```
https://snapfolioo.com
```

6. Cliquez sur **"Save"**

### Étape 3 : Vérifier Google Cloud Console

D'après vos images, vous avez déjà configuré les URIs de redirection. Vérifiez aussi les **"Authorized JavaScript origins"** :

1. Allez sur [Google Cloud Console](https://console.cloud.google.com)
2. **APIs & Services** → **Credentials**
3. Cliquez sur votre **OAuth 2.0 Client ID**
4. Dans **"Authorized JavaScript origins"**, vous DEVEZ avoir :

```
https://snapfolioo.com
https://www.snapfolioo.com
https://snapfolioo.vercel.app
```

5. Dans **"Authorized redirect URIs"**, vous DEVEZ avoir :

```
https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback
https://snapfolioo.com/auth/callback
https://www.snapfolioo.com/auth/callback
```

6. Cliquez sur **"Save"**

### Étape 4 : Attendre et Tester

1. **Attendez 5-10 minutes** après les modifications (propagation)
2. **Videz le cache du navigateur** (Ctrl+Shift+R ou Cmd+Shift+R)
3. Testez la connexion Google sur **https://snapfolioo.com**

## 🔍 Vérification

### Comment vérifier que ça fonctionne

1. Ouvrez la console du navigateur (F12)
2. Allez dans l'onglet **Console**
3. Cliquez sur "Continuer avec Google"
4. Vous devriez voir un log : `OAuth redirect URL` avec l'URL correcte

### Si vous voyez toujours localhost:3000

1. Vérifiez que `VITE_APP_URL` est bien définie dans Vercel
2. Vérifiez que vous avez **redéployé** après avoir ajouté la variable
3. Vérifiez que les Redirect URLs dans Supabase incluent `https://snapfolioo.com/**`
4. Videz complètement le cache du navigateur

## ⚠️ Points Critiques

1. **VITE_APP_URL doit être `https://snapfolioo.com`** (avec https://, sans slash à la fin)
2. **Supabase Redirect URLs doivent inclure `https://snapfolioo.com/**`** (avec /** à la fin)
3. **Vous DEVEZ redéployer** après avoir ajouté/modifié une variable d'environnement dans Vercel
4. **Attendez 5-10 minutes** après modification dans Google Cloud Console

## 🚀 Checklist Finale

- [ ] Variable `VITE_APP_URL=https://snapfolioo.com` ajoutée dans Vercel
- [ ] Application redéployée sur Vercel
- [ ] Redirect URLs dans Supabase incluent `https://snapfolioo.com/**`
- [ ] Site URL dans Supabase = `https://snapfolioo.com`
- [ ] Authorized JavaScript origins dans Google Cloud incluent `https://snapfolioo.com`
- [ ] Authorized redirect URIs dans Google Cloud incluent `https://snapfolioo.com/auth/callback`
- [ ] Attendu 5-10 minutes après modifications
- [ ] Cache du navigateur vidé
- [ ] Test de connexion Google effectué

## 🆘 Si ça ne marche toujours pas

1. Ouvrez la console (F12) → onglet **Network**
2. Cliquez sur "Continuer avec Google"
3. Cherchez la requête vers `supabase.co/auth/v1/authorize`
4. Cliquez dessus et regardez l'onglet **Payload** ou **Query String Parameters**
5. Vérifiez le paramètre `redirect_to` - il devrait être `https://snapfolioo.com/`
6. Partagez-moi ce que vous voyez si ce n'est pas le cas

