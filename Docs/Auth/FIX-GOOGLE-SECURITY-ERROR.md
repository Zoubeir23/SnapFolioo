# 🔒 Résolution : "Ce navigateur ou cette application peut ne pas être sécurisé(e)"

## 🚨 Problème

Lors de la connexion Google, vous voyez le message :
> "Ce navigateur ou cette application peut ne pas être sécurisé(e). En savoir plus
> Essayez d'utiliser un autre navigateur."

## ✅ Solutions (à essayer dans l'ordre)

### Solution 1 : Ajouter votre email aux utilisateurs de test (PRIORITÉ)

**C'est la cause la plus fréquente !**

1. Allez sur [Google Cloud Console](https://console.cloud.google.com)
2. Sélectionnez votre projet
3. Allez dans **APIs et services** > **Écran de consentement OAuth**
4. Scrollez jusqu'à la section **"Utilisateurs de test"**
5. Cliquez sur **"+ ADD USERS"**
6. Ajoutez votre email : `Zoubeiribrahima@gmail.com`
7. Cliquez sur **"ADD"**
8. **Attendez 2-3 minutes** pour la propagation
9. Réessayez la connexion

### Solution 2 : Vérifier les origines JavaScript autorisées

1. Allez sur [Google Cloud Console - Identifiants](https://console.cloud.google.com/apis/credentials)
2. Cliquez sur votre ID client OAuth : `39391372540-i9u66ul2g42qgfm9ju5dmf823k6ea5d9`
3. Dans **"Origines JavaScript autorisées"**, assurez-vous d'avoir :
   ```
   http://localhost:5173
   http://localhost:5173/
   ```
   (Les deux versions avec et sans slash final)
4. Cliquez sur **"Enregistrer"**
5. Attendez 2-3 minutes

### Solution 3 : Vérifier l'URI de redirection

1. Dans la même page de l'ID client OAuth
2. Dans **"URI de redirection autorisés"**, vérifiez que vous avez EXACTEMENT :
   ```
   https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback
   ```
   - Pas d'espace au début ou à la fin
   - Pas de slash à la fin
   - HTTPS (pas HTTP)
3. Cliquez sur **"Enregistrer"**

### Solution 4 : Vérifier le mode de l'écran de consentement

1. Allez dans **APIs et services** > **Écran de consentement OAuth**
2. Vérifiez que vous êtes en mode **"En test"** (pour le développement)
3. Si vous êtes en mode **"En production"**, vous devez :
   - Soit revenir en mode "En test"
   - Soit soumettre l'application pour vérification Google (long processus)

### Solution 5 : Utiliser un navigateur différent

Parfois, certains navigateurs sont bloqués par Google. Essayez :
- Chrome (recommandé)
- Firefox
- Edge
- Safari

### Solution 6 : Vider le cache et les cookies

1. Ouvrez les outils de développement (F12)
2. Allez dans l'onglet **Application** (Chrome) ou **Stockage** (Firefox)
3. Cliquez sur **"Clear storage"** ou **"Vider le stockage"**
4. Cochez tout
5. Cliquez sur **"Clear site data"**
6. Fermez et rouvrez le navigateur
7. Réessayez

### Solution 7 : Vérifier la configuration Supabase

1. Allez sur [Supabase Dashboard](https://app.supabase.com/project/vifwjazwfiysucvuffri/auth/providers)
2. Vérifiez que Google est **ACTIVÉ** (toggle vert)
3. Vérifiez les identifiants :
   - Client ID : `39391372540-i9u66ul2g42qgfm9ju5dmf823k6ea5d9.apps.googleusercontent.com`
   - Client Secret : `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`
4. Cliquez sur **"Save"** même si rien n'a changé (force la synchronisation)

## 🔍 Vérification rapide

### Checklist complète :

- [ ] Email `Zoubeiribrahima@gmail.com` ajouté aux utilisateurs de test
- [ ] Origines JavaScript : `http://localhost:5173` et `http://localhost:5173/`
- [ ] URI de redirection : `https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback`
- [ ] Écran de consentement en mode "En test"
- [ ] Google activé dans Supabase
- [ ] Identifiants corrects dans Supabase
- [ ] Cache du navigateur vidé
- [ ] Attente de 2-3 minutes après modifications

## 🎯 Solution la plus probable

**Dans 90% des cas, c'est la Solution 1** : Votre email n'est pas dans la liste des utilisateurs de test.

Ajoutez `Zoubeiribrahima@gmail.com` dans Google Cloud Console > OAuth > Utilisateurs de test.

## 📞 Si rien ne fonctionne

1. Ouvrez la console du navigateur (F12)
2. Allez dans l'onglet **Network**
3. Cliquez sur "Continuer avec Google"
4. Cherchez une requête vers `accounts.google.com` ou `supabase.co`
5. Cliquez dessus et regardez l'erreur dans la réponse
6. Partagez-moi l'erreur exacte

## 🔗 Liens utiles

- [Google Cloud Console - OAuth](https://console.cloud.google.com/apis/credentials)
- [Google Cloud Console - Écran de consentement](https://console.cloud.google.com/apis/credentials/consent)
- [Supabase Dashboard - Auth Providers](https://app.supabase.com/project/vifwjazwfiysucvuffri/auth/providers)


