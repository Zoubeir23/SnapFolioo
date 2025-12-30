# 🚨 URGENT : Erreur 500 sur le Callback OAuth

## 🐛 Problème

Le callback OAuth arrive correctement avec le code (`?code=4/0ATX87lN...`), mais Supabase retourne une erreur **500** lors de l'échange du code contre un token.

## ✅ Solution Immédiate

### Étape 1 : Vérifier le Client Secret dans Supabase (PRIORITAIRE)

1. Allez sur [app.supabase.com](https://app.supabase.com)
2. **Authentication** → **Providers** → **Google**
3. **Vérifiez que le Client Secret est EXACTEMENT** :
   ```
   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
   ```
   - Pas d'espaces avant ou après
   - Exactement comme ci-dessus
4. Si le secret est différent ou masqué, **régénérez-le** :
   - Allez dans **Google Cloud Console** → **APIs & Services** → **Credentials**
   - Cliquez sur votre OAuth Client ID
   - Cliquez sur **"Add Secret"** ou **"Regenerate Secret"**
   - **Copiez le nouveau secret**
   - Collez-le dans Supabase
5. Cliquez sur **"Save"** dans Supabase

### Étape 2 : Vérifier l'URI de Redirection dans Google Cloud

1. **Google Cloud Console** → **APIs & Services** → **Credentials**
2. Cliquez sur votre **OAuth 2.0 Client ID**
3. Dans **"Authorized redirect URIs"**, vérifiez que vous avez **EXACTEMENT** :
   ```
   https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback
   ```
   - **Pas de slash à la fin**
   - **Pas d'espaces**
   - **Exactement comme ci-dessus**
4. Cliquez sur **"Save"**

### Étape 3 : Vérifier les Logs Supabase

1. Allez dans **Logs** → **API Logs**
2. Cherchez les erreurs avec le path `/auth/v1/callback`
3. Cliquez sur l'erreur 500
4. Regardez le message d'erreur exact
5. Partagez-moi le message d'erreur si vous le voyez

## 🔍 Causes Possibles

1. **Client Secret incorrect** dans Supabase (le plus probable)
2. **URI de redirection ne correspond pas** exactement
3. **Code d'autorisation expiré** (mais peu probable, le code vient d'arriver)
4. **Problème de configuration** dans Supabase

## ⚠️ Actions Immédiates

1. ✅ **Régénérer le Client Secret** dans Google Cloud Console
2. ✅ **Mettre à jour le Client Secret** dans Supabase
3. ✅ **Vérifier l'URI de redirection** dans Google Cloud Console
4. ✅ **Attendre 5-10 minutes** (propagation)
5. ✅ **Vider le cache** du navigateur
6. ✅ **Tester à nouveau**

## 📝 Informations à Me Fournir

Si ça ne marche toujours pas après ces étapes, j'ai besoin de :

1. **Le message d'erreur exact** des logs Supabase (Logs → API Logs → erreur 500)
2. **Confirmation** que le Client Secret a été régénéré et mis à jour
3. **Confirmation** que l'URI de redirection est exacte dans Google Cloud Console

