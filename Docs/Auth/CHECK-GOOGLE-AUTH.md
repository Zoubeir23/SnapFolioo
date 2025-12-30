# ✅ Checklist : Vérification Google OAuth

## 🔴 Problème : Connexion Google ne fonctionne pas

### ✅ Étape 1 : Vérifier Supabase
1. Allez sur votre projet Supabase : https://app.supabase.com/project/[VOTRE_PROJECT_ID]/auth/providers
2. Cherchez **Google** dans la liste
3. Vérifiez que le toggle **"Enable Sign in with Google"** est **ACTIVÉ** (vert)
4. Vérifiez que les identifiants sont remplis :
   - Client ID : (vérifiez qu'il est présent)
   - Client Secret : (vérifiez qu'il est présent - **NE PAS EXPOSER EN PUBLIC**)
5. Cliquez sur **Save** si vous avez fait des modifications

### ✅ Étape 2 : Vérifier Google Cloud Console
1. Allez sur : https://console.cloud.google.com/apis/credentials
2. Cliquez sur votre ID client OAuth
3. Dans **"URI de redirection autorisés"**, ajoutez EXACTEMENT :
   ```
   https://[VOTRE_PROJECT_ID].supabase.co/auth/v1/callback
   ```
   Remplacez `[VOTRE_PROJECT_ID]` par votre ID de projet Supabase
4. Dans **"Origines JavaScript autorisées"**, ajoutez :
   ```
   http://localhost:5173
   ```
5. Cliquez sur **Enregistrer**

### ✅ Étape 3 : Ajouter votre email aux utilisateurs test
1. Dans Google Cloud Console, allez dans **Écran de consentement OAuth**
2. Scrollez vers le bas jusqu'à **"Utilisateurs test"**
3. Cliquez sur **"+ ADD USERS"**
4. Ajoutez votre adresse Gmail
5. Cliquez sur **Save**

### ✅ Étape 4 : Tester à nouveau
1. Attendez 2-3 minutes (propagation des changements)
2. Redémarrez votre serveur : `npm run dev`
3. Videz le cache du navigateur (Ctrl+Shift+R)
4. Réessayez la connexion Google

---

## 🐛 Si ça ne marche toujours pas

### Vérifiez dans la console (F12) l'onglet **Network** :
1. Cliquez sur "Continuer avec Google"
2. Cherchez une requête vers `supabase.co/auth/v1/authorize`
3. Cliquez dessus et regardez la **Response**
4. Partagez-moi l'erreur exacte

### Ou vérifiez l'onglet **Console** :
1. Cherchez des erreurs en rouge (pas les warnings gris)
2. Partagez-moi le message d'erreur exact
