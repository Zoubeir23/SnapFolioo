# 🔧 Correction du Problème de Redirection OAuth

## 🐛 Problème

Après la connexion Google, vous êtes redirigé vers `http://localhost:3000/?code=...` au lieu de votre URL de production.

## ✅ Solution

### 1. Vérifier la Variable d'Environnement

Ajoutez dans votre fichier `.env` (pour le développement local) :

```env
VITE_APP_URL=http://localhost:5173
```

⚠️ **Note** : Le port par défaut de Vite est `5173`, pas `3000`. Si vous utilisez un autre port, ajustez en conséquence.

### 2. Configurer Supabase Redirect URLs

1. Allez sur [app.supabase.com](https://app.supabase.com)
2. Sélectionnez votre projet
3. Allez dans **Authentication** → **URL Configuration**
4. Dans **"Redirect URLs"**, ajoutez **TOUTES** ces URLs :

```
http://localhost:5173/**
http://localhost:5173
https://snapfolioo.com/**
https://www.snapfolioo.com/**
https://snapfolioo.vercel.app/**
```

5. Dans **"Site URL"**, mettez :
   - En développement : `http://localhost:5173`
   - En production : `https://snapfolioo.com`

6. Cliquez sur **"Save"**

### 3. Configurer Google Cloud Console

1. Allez sur [Google Cloud Console](https://console.cloud.google.com)
2. **APIs & Services** → **Credentials**
3. Cliquez sur votre **OAuth 2.0 Client ID**
4. Dans **"Authorized JavaScript origins"**, ajoutez :

```
http://localhost:5173
https://snapfolioo.com
https://www.snapfolioo.com
https://snapfolioo.vercel.app
```

5. Dans **"Authorized redirect URIs"**, ajoutez :

```
https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback
https://snapfolioo.com/auth/callback
https://www.snapfolioo.com/auth/callback
```

6. Cliquez sur **"Save"**

### 4. Pour Vercel (Production)

Dans Vercel, ajoutez la variable d'environnement :

```
VITE_APP_URL=https://snapfolioo.com
```

## 🔍 Vérification

### En Développement

1. Vérifiez que votre `.env` contient :
   ```env
   VITE_APP_URL=http://localhost:5173
   ```

2. Redémarrez le serveur de développement :
   ```bash
   npm run dev
   ```

3. Testez la connexion Google

### En Production

1. Vérifiez que Vercel a la variable `VITE_APP_URL=https://snapfolioo.com`
2. Redéployez l'application
3. Testez la connexion Google

## ⚠️ Points Importants

1. **Le port par défaut de Vite est 5173**, pas 3000
2. **Supabase doit avoir TOUTES les URLs** dans "Redirect URLs"
3. **Google Cloud Console doit avoir TOUTES les origines** dans "Authorized JavaScript origins"
4. **Attendez 5-10 minutes** après modification dans Google Cloud Console (propagation)
5. **Videz le cache du navigateur** (Ctrl+Shift+R) après les modifications

## 🐛 Si ça ne marche toujours pas

1. Ouvrez la console du navigateur (F12)
2. Regardez l'onglet **Network**
3. Cherchez les requêtes vers `supabase.co/auth`
4. Vérifiez l'URL de redirection dans les paramètres de la requête
5. Partagez-moi l'erreur exacte si vous en voyez une

