# 🔒 Résolution : "Ce navigateur ou cette application peut ne pas être sécurisé(e)"

## 🎯 Problème

Lors de la connexion Google, vous voyez ce message :
> "Ce navigateur ou cette application peut ne pas être sécurisé(e). En savoir plus. Essayez d'utiliser un autre navigateur."

## ✅ Solutions

### Solution 1 : Ajouter votre email aux utilisateurs test (RECOMMANDÉ)

**C'est la solution la plus simple et la plus rapide.**

1. Allez sur [Google Cloud Console](https://console.cloud.google.com)
2. Sélectionnez votre projet
3. Allez dans **APIs et services** > **Écran de consentement OAuth**
4. Scrollez jusqu'à la section **"Utilisateurs test"**
5. Cliquez sur **"+ ADD USERS"**
6. Ajoutez votre email : `Zoubeiribrahima@gmail.com`
7. Cliquez sur **"SAVE"**
8. Attendez 2-3 minutes pour la propagation
9. Réessayez la connexion

### Solution 2 : Vérifier l'écran de consentement OAuth

1. Dans Google Cloud Console, allez dans **APIs et services** > **Écran de consentement OAuth**
2. Vérifiez que :
   - **Type d'utilisateur** : "Externe" (pour permettre à tout le monde de se connecter)
   - **Statut de publication** : "En test" (normal en développement)
   - **E-mail d'assistance utilisateur** : Votre email est renseigné
3. Si vous avez fait des modifications, cliquez sur **"ENREGISTRER ET CONTINUER"**

### Solution 3 : Vérifier les URI de redirection

1. Allez dans **APIs et services** > **Identifiants**
2. Cliquez sur votre ID client OAuth
3. Vérifiez que **"URI de redirection autorisés"** contient EXACTEMENT :
   ```
   https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback
   ```
   > ⚠️ Remplacez `vifwjazwfiysucvuffri` par l'ID de votre projet Supabase
4. Vérifiez que **"Origines JavaScript autorisées"** contient :
   ```
   http://localhost:5173
   ```
5. Cliquez sur **"ENREGISTRER"**

### Solution 4 : Utiliser Chrome (si vous utilisez un autre navigateur)

Google recommande Chrome pour les applications OAuth en développement. Essayez de vous connecter avec Chrome.

### Solution 5 : Activer "Accès moins sécurisé" (TEMPORAIRE - Non recommandé)

⚠️ **Cette solution n'est plus disponible depuis 2022**. Google a supprimé cette option.

## 🔍 Vérification étape par étape

### Checklist complète :

- [ ] Votre email `Zoubeiribrahima@gmail.com` est dans la liste des **"Utilisateurs test"**
- [ ] L'écran de consentement OAuth est configuré avec votre email d'assistance
- [ ] L'URI de redirection est correcte : `https://VOTRE-PROJET-ID.supabase.co/auth/v1/callback`
- [ ] L'origine JavaScript `http://localhost:5173` est ajoutée
- [ ] Google OAuth est activé dans Supabase
- [ ] Les identifiants (Client ID et Secret) sont corrects dans Supabase

## 🚀 Après avoir appliqué les solutions

1. **Attendez 2-3 minutes** pour que les changements se propagent
2. **Videz le cache du navigateur** : `Ctrl+Shift+R` (Windows) ou `Cmd+Shift+R` (Mac)
3. **Redémarrez votre serveur** : `npm run dev`
4. **Réessayez la connexion Google**

## 📝 Notes importantes

### Pourquoi ce message apparaît ?

- Google bloque les applications OAuth non vérifiées par défaut
- En mode "En test", seuls les utilisateurs test peuvent se connecter
- C'est une mesure de sécurité de Google

### En production

Quand vous déployez votre application :
1. Soumettez votre application pour vérification Google
2. Retirez le mode "En test" de l'écran de consentement
3. Tous les utilisateurs pourront se connecter

## 🐛 Si ça ne marche toujours pas

### Vérifiez les logs dans la console du navigateur (F12) :

1. Ouvrez la console (F12)
2. Allez dans l'onglet **Console**
3. Cliquez sur "Continuer avec Google"
4. Regardez les erreurs en rouge
5. Partagez-moi les messages d'erreur exacts

### Vérifiez l'onglet Network :

1. Ouvrez la console (F12)
2. Allez dans l'onglet **Network**
3. Cliquez sur "Continuer avec Google"
4. Cherchez une requête vers `supabase.co/auth/v1/authorize`
5. Cliquez dessus et regardez la **Response**
6. Partagez-moi l'erreur exacte

## 📚 Ressources

- [Documentation Google OAuth](https://developers.google.com/identity/protocols/oauth2)
- [Guide Supabase OAuth](https://supabase.com/docs/guides/auth/social-login/auth-google)
- [Google Cloud Console](https://console.cloud.google.com)

---

**La solution la plus rapide est d'ajouter votre email aux utilisateurs test (Solution 1).**

