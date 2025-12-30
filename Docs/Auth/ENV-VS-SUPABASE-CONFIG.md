# 🔐 Configuration OAuth : .env vs Supabase

## 📋 Situation Actuelle

### Ce que le Code Utilise

Le code utilise **uniquement** :
- `VITE_SUPABASE_URL` - URL de votre projet Supabase
- `VITE_SUPABASE_ANON_KEY` - Clé anonyme Supabase
- `VITE_APP_URL` - URL de production (pour la redirection)

### Ce que le Code N'Utilise PAS

Le code **ne lit PAS** :
- `GOOGLE_CLIENT_SECRET` - Cette variable n'est pas utilisée dans le code
- `GOOGLE_CLIENT_ID` - Cette variable n'est pas utilisée dans le code

## 🔍 Pourquoi ?

Avec Supabase, le flux OAuth fonctionne ainsi :

1. **Votre code** appelle `supabase.auth.signInWithOAuth({ provider: 'google' })`
2. **Supabase** redirige vers Google (utilise le Client ID/Secret configuré dans son dashboard)
3. **Google** authentifie l'utilisateur
4. **Google** redirige vers Supabase avec un code
5. **Supabase** échange le code contre un token (utilise le Client Secret configuré dans son dashboard)
6. **Votre code** reçoit la session

**Le Client Secret Google n'est jamais utilisé dans votre code frontend !**

## ✅ Configuration Requise

### Dans Supabase (OBLIGATOIRE)
- ✅ Client ID Google
- ✅ Client Secret Google (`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`)

### Dans .env (Optionnel pour Google OAuth)

Si vous voulez garder une trace dans `.env` (même si non utilisée) :

```env
# Supabase (OBLIGATOIRE)
VITE_SUPABASE_URL=https://vifwjazwfiysucvuffri.supabase.co
VITE_SUPABASE_ANON_KEY=votre_clé_anonyme
VITE_APP_URL=https://snapfolioo.com

# Google OAuth (OPTIONNEL - juste pour référence, non utilisé par le code)
GOOGLE_CLIENT_SECRET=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
```

⚠️ **Mais attention** :
- Cette variable ne sera **jamais utilisée** par le code
- Le Client Secret doit **TOUJOURS** être dans Supabase
- Si vous mettez dans `.env`, c'est juste pour référence personnelle

## 🎯 Recommandation

### Option 1 : Ne pas mettre dans .env (Recommandé)
- Le Client Secret reste uniquement dans Supabase (plus sécurisé)
- Pas de risque d'exposition accidentelle
- Le code n'en a pas besoin de toute façon

### Option 2 : Mettre dans .env (Pour référence)
- Si vous voulez garder une trace locale
- **Mais** : Vous devez quand même le mettre dans Supabase
- **Et** : Assurez-vous que `.env` est dans `.gitignore`

## ⚠️ Important

**Même si vous mettez dans `.env`, vous DEVEZ aussi le mettre dans Supabase !**

Le code utilise Supabase, et Supabase utilise le Client Secret configuré dans son dashboard, pas celui du `.env`.

## 📝 Action Immédiate

1. **Supabase** → **Authentication** → **Providers** → **Google**
2. Coller le Client Secret : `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`
3. Cliquer sur **"Save"**

**C'est la seule action nécessaire pour que ça fonctionne !**

