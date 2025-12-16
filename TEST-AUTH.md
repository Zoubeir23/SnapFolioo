# TEST AUTHENTIFICATION - DIAGNOSTIC COMPLET

## ✅ Ce qui est vérifié :

1. **Variables d'environnement** : ✅ OK
   - VITE_SUPABASE_URL : présent
   - VITE_SUPABASE_ANON_KEY : présent

2. **Google OAuth dans Supabase** : ✅ VERT (activé)

3. **Redirect URI dans Google Cloud** : ✅ OK
   - `https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback`

## ❌ CE QUI MANQUE - ÉTAPE CRITIQUE

Allez sur **Supabase Dashboard** et vérifiez ces 2 choses :

### 1. Email Auth activé ?

https://app.supabase.com/project/vifwjazwfiysucvuffri/auth/providers

- Cherchez **"Email"** dans la liste
- Le toggle est-il **VERT** ?
- "Confirm email" est-il **DÉSACTIVÉ** (pour les tests) ?

### 2. URL du site configurée ?

https://app.supabase.com/project/vifwjazwfiysucvuffri/auth/url-configuration

- **Site URL** doit être : `http://localhost:5173`
- **Redirect URLs** doit contenir : `http://localhost:5173/**`

## 🧪 TEST SIMPLE

1. Ouvrez la console du navigateur (F12)
2. Collez ce code :

```javascript
const { data, error } = await supabase.auth.signUp({
  email: 'test@test.com',
  password: 'test123456'
});
console.log('Résultat:', { data, error });
```

3. Si vous voyez une erreur, copiez-la ENTIÈREMENT

## 🚨 SI RIEN NE MARCHE

Il y a 3 possibilités :

1. **Email provider pas activé** → Activez-le dans Supabase
2. **Confirmation email obligatoire** → Désactivez-la temporairement
3. **Site URL mal configuré** → Corrigez dans URL Configuration

Vérifiez ces 3 points et dites-moi lesquels sont corrects.
