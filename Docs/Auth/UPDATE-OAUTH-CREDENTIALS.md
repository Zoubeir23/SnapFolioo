# 🔑 Mise à Jour des Identifiants OAuth Google

## ⚠️ Important : Sécurité

**NE COMMITEZ JAMAIS** le Client Secret dans le code ! Il doit rester uniquement dans Supabase.

## 📝 Identifiants à Configurer

### Client Secret (ce que vous avez fourni)
```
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
```

### Client ID (à récupérer)
Le Client ID devrait ressembler à :
```
123456789-abcdefghijklmnop.apps.googleusercontent.com
```

## ✅ Étapes de Configuration

### Étape 1 : Récupérer le Client ID

1. Allez sur [Google Cloud Console](https://console.cloud.google.com)
2. **APIs & Services** → **Credentials**
3. Cliquez sur votre **OAuth 2.0 Client ID**
4. **Copiez le Client ID** (pas le secret, juste l'ID)
5. Il devrait ressembler à : `123456789-xxxxx.apps.googleusercontent.com`

### Étape 2 : Mettre à Jour dans Supabase

1. Allez sur [app.supabase.com](https://app.supabase.com)
2. Sélectionnez votre projet **SnapFolio**
3. **Authentication** → **Providers** → **Google**
4. Vérifiez que **"Enable Sign in with Google"** est **ACTIVÉ** (toggle vert)
5. Dans **"Client ID (for OAuth)"** :
   - Collez votre **Client ID** (celui qui ressemble à `xxx.apps.googleusercontent.com`)
6. Dans **"Client Secret (for OAuth)"** :
   - Collez : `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`
   - **Vérifiez qu'il n'y a pas d'espaces** avant ou après
7. Cliquez sur **"Save"**

### Étape 3 : Vérifier l'URI de Redirection

Dans la même page Supabase, vérifiez que **"Redirect URL"** est :
```
https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback
```

### Étape 4 : Vérifier dans Google Cloud Console

1. **Google Cloud Console** → **APIs & Services** → **Credentials**
2. Cliquez sur votre **OAuth 2.0 Client ID**
3. Dans **"Authorized redirect URIs"**, vérifiez que vous avez **EXACTEMENT** :
   ```
   https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback
   ```
   - Pas de slash à la fin
   - Pas d'espaces
4. Cliquez sur **"Save"** si vous avez fait des modifications

## 🧪 Test

1. **Attendez 5-10 minutes** après avoir sauvegardé dans Supabase (propagation)
2. Allez sur `https://snapfolioo.com`
3. Cliquez sur **"Continuer avec Google"**
4. Sélectionnez votre compte Google
5. Vous devriez être connecté ! 🎉

## ⚠️ Si ça ne marche toujours pas

1. Vérifiez les **logs Supabase** (Logs → API Logs)
2. Cherchez les erreurs avec path `/auth/v1/callback`
3. Partagez-moi le message d'erreur exact

## 🔒 Sécurité

- ✅ Le Client Secret est maintenant dans Supabase (sécurisé)
- ❌ **NE PAS** mettre le Client Secret dans `.env` ou dans le code
- ❌ **NE PAS** commiter le Client Secret dans Git

