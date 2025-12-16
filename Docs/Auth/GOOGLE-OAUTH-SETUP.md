# 🔐 Configuration Google OAuth pour Portfoli.io

## Vue d'ensemble

Ce guide vous explique comment configurer l'authentification Google OAuth pour votre application Portfoli.io.

## 📋 Prérequis

- Projet Supabase configuré
- Compte Google Cloud Platform (gratuit)

---

## 🚀 Étape 1 : Créer un projet Google Cloud

### 1.1 Accéder à Google Cloud Console

1. Allez sur [Google Cloud Console](https://console.cloud.google.com)
2. Connectez-vous avec votre compte Google

### 1.2 Créer un nouveau projet

1. Cliquez sur le sélecteur de projet en haut
2. Cliquez sur **"Nouveau projet"**
3. Remplissez les informations :
   - **Nom du projet** : `Portfoli-io` (ou votre choix)
   - **Organisation** : Laissez vide si vous n'en avez pas
4. Cliquez sur **"Créer"**
5. Attendez que le projet soit créé (~30 secondes)
6. Sélectionnez votre nouveau projet

---

## 🔑 Étape 2 : Configurer l'écran de consentement OAuth

### 2.1 Accéder à l'écran de consentement

1. Dans le menu de gauche, allez dans **APIs et services** > **Écran de consentement OAuth**
2. Sélectionnez **"Externe"** (pour permettre à tout le monde de se connecter)
3. Cliquez sur **"Créer"**

### 2.2 Remplir les informations

**Page 1 : Informations sur l'application**
- **Nom de l'application** : `Portfoli.io`
- **E-mail d'assistance utilisateur** : Votre email
- **Logo de l'application** : (Optionnel)
- **Domaines autorisés** : Ajoutez votre domaine de production si vous en avez un
- **E-mail du développeur** : Votre email
- Cliquez sur **"Enregistrer et continuer"**

**Page 2 : Champs d'application**
- Laissez les champs par défaut (email, profile)
- Cliquez sur **"Enregistrer et continuer"**

**Page 3 : Utilisateurs test** (mode développement)
- Ajoutez votre email Google pour tester
- Cliquez sur **"Enregistrer et continuer"**

**Page 4 : Résumé**
- Vérifiez les informations
- Cliquez sur **"Retour au tableau de bord"**

---

## 🎫 Étape 3 : Créer les identifiants OAuth

### 3.1 Créer un ID client OAuth

1. Allez dans **APIs et services** > **Identifiants**
2. Cliquez sur **"+ Créer des identifiants"**
3. Sélectionnez **"ID client OAuth"**

### 3.2 Configurer l'ID client

1. **Type d'application** : Sélectionnez **"Application Web"**
2. **Nom** : `Portfoli.io Web Client`
3. **Origines JavaScript autorisées** :
   ```
   http://localhost:5173
   https://votre-domaine.com (si en production)
   ```

4. **URI de redirection autorisés** - **IMPORTANT** :
   ```
   https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback
   ```

   > ⚠️ Remplacez `vifwjazwfiysucvuffri` par l'ID de votre projet Supabase
   > Trouvez-le dans : **Supabase** > **Settings** > **API** > **Project URL**

5. Cliquez sur **"Créer"**

### 3.3 Copier les identifiants

Une popup s'affiche avec :
- **ID client** : `123456789-abcdefgh.apps.googleusercontent.com`
- **Code secret du client** : `GOCSPX-xxxxxxxxxxxxx`

⚠️ **IMPORTANT** : Copiez ces deux valeurs, vous en aurez besoin !

---

## ⚙️ Étape 4 : Configurer Supabase

### 4.1 Activer Google Auth dans Supabase

1. Allez sur [app.supabase.com](https://app.supabase.com)
2. Ouvrez votre projet : `vifwjazwfiysucvuffri`
3. Dans le menu de gauche, allez dans **Authentication** > **Providers**
4. Cherchez **Google** dans la liste
5. Activez le toggle **"Enable Sign in with Google"**

### 4.2 Ajouter les identifiants Google

Dans la section Google qui s'est ouverte :

1. **Client ID (for OAuth)** :
   ```
   123456789-abcdefgh.apps.googleusercontent.com
   ```
   (Collez votre ID client Google)

2. **Client Secret (for OAuth)** :
   ```
   GOCSPX-xxxxxxxxxxxxx
   ```
   (Collez votre secret client Google)

3. **Redirect URL** :
   ```
   https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback
   ```
   (Pré-rempli par Supabase)

4. Cliquez sur **"Save"**

---

## 🧪 Étape 5 : Tester l'authentification

### 5.1 Démarrer l'application

```bash
npm run dev
```

### 5.2 Tester la connexion Google

1. Ouvrez [http://localhost:5173](http://localhost:5173)
2. Cliquez sur **"Ou continuer avec Google"**
3. Sélectionnez votre compte Google
4. Acceptez les autorisations
5. Vous devriez être redirigé et connecté ! 🎉

---

## 🔧 Résolution de problèmes

### Erreur "redirect_uri_mismatch"

**Problème** : L'URI de redirection ne correspond pas

**Solution** :
1. Vérifiez que dans Google Cloud Console, l'URI de redirection est exactement :
   ```
   https://VOTRE-PROJET-ID.supabase.co/auth/v1/callback
   ```
2. Pas d'espace, pas de slash à la fin
3. Attendez 5 minutes après modification (propagation)

### Erreur "access_denied"

**Problème** : L'application n'est pas vérifiée

**Solutions** :
1. Si en développement : Ajoutez votre email dans les **utilisateurs test** (Google Cloud Console > OAuth > Utilisateurs test)
2. Si en production : Soumettez votre app pour vérification Google

### Le bouton Google ne fait rien

**Problème** : Popup bloquée ou erreur de configuration

**Solutions** :
1. Vérifiez la console du navigateur (F12) pour les erreurs
2. Autorisez les popups pour localhost
3. Vérifiez que Supabase a bien les bons identifiants

### Erreur "Invalid login credentials"

**Problème** : Les identifiants Google sont incorrects dans Supabase

**Solutions** :
1. Retournez dans **Supabase** > **Authentication** > **Providers** > **Google**
2. Vérifiez que Client ID et Client Secret sont corrects
3. Pas d'espaces au début ou à la fin
4. Re-copiez depuis Google Cloud Console si nécessaire

---

## 📝 Checklist de configuration

- [ ] Projet Google Cloud créé
- [ ] Écran de consentement OAuth configuré
- [ ] ID client OAuth créé
- [ ] URI de redirection ajouté : `https://PROJET-ID.supabase.co/auth/v1/callback`
- [ ] Client ID et Client Secret copiés
- [ ] Google activé dans Supabase
- [ ] Identifiants ajoutés dans Supabase
- [ ] Test réussi : connexion avec Google fonctionne

---

## 🎯 Prochaines étapes

Une fois Google OAuth configuré :

1. **En développement** :
   - Ajoutez vos emails de test dans Google Cloud Console
   - Testez avec différents comptes Google

2. **Pour la production** :
   - Ajoutez votre domaine de production dans **Origines JavaScript autorisées**
   - Soumettez l'application pour vérification Google (si nécessaire)
   - Retirez le mode "En test" de l'écran de consentement

---

## 📚 Ressources

- [Documentation Supabase OAuth](https://supabase.com/docs/guides/auth/social-login/auth-google)
- [Google Cloud Console](https://console.cloud.google.com)
- [Guide Google OAuth 2.0](https://developers.google.com/identity/protocols/oauth2)

---

## 🔐 Sécurité

⚠️ **IMPORTANT** :
- Ne commitez JAMAIS vos identifiants Google dans Git
- Les identifiants sont déjà dans Supabase, pas besoin de les mettre dans `.env`
- Gardez votre Client Secret confidentiel
- En production, utilisez HTTPS uniquement

---

**Besoin d'aide ?** Consultez les erreurs dans la console du navigateur (F12) pour plus de détails.
