# Guide de Configuration OAuth pour SnapFolioo

Ce guide détaillé explique comment configurer l'écran de consentement OAuth pour SnapFolioo avec Google Cloud Platform, en respectant strictement les spécifications fournies.

## 📋 Table des Matières

1. [Prérequis](#prérequis)
2. [Configuration de l'Écran de Consentement OAuth](#configuration-de-lécran-de-consentement-oauth)
3. [Création des Identifiants OAuth](#création-des-identifiants-oauth)
4. [Configuration des Domaines Autorisés](#configuration-des-domaines-autorisés)
5. [Association des Pages Légales](#association-des-pages-légales)
6. [Configuration des Notifications Développeur](#configuration-des-notifications-développeur)
7. [Vérification et Test](#vérification-et-test)

---

## 🔑 Prérequis

Avant de commencer, assurez-vous d'avoir :

- Un compte Google Cloud actif
- Accès à la console Google Cloud Platform (https://console.cloud.google.com)
- Un projet Google Cloud créé pour SnapFolioo
- L'adresse e-mail de support : **zoubeiribrahima@gmail.com**
- Le logo SnapFolioo préparé (120x120px, < 1 Mo, JPG/PNG/BMP)

---

## 🎨 Configuration de l'Écran de Consentement OAuth

### Étape 1 : Accéder à la Configuration

1. Connectez-vous à [Google Cloud Console](https://console.cloud.google.com)
2. Sélectionnez votre projet SnapFolioo
3. Dans le menu de gauche, naviguez vers :
   - **APIs & Services** → **OAuth consent screen**

### Étape 2 : Choix du Type d'Utilisateur

Sélectionnez l'option appropriée pour votre application :

- **External** : Pour les applications accessibles à tout utilisateur Google
- **Internal** : Pour les applications limitées aux utilisateurs de votre organisation

> **Pour SnapFolioo**, sélectionnez **External** car l'application est destinée au public.

Cliquez sur **CREATE**.

### Étape 3 : Configuration des Informations de l'Application

Remplissez les champs suivants avec les informations exactes :

#### Informations Obligatoires

| Champ | Valeur | Description |
|-------|--------|-------------|
| **Application name** | `SnapFolioo` | Nom de l'application tel qu'il apparaîtra sur l'écran de consentement |
| **User support email** | `zoubeiribrahima@gmail.com` | Adresse e-mail pour le support utilisateur |
| **Developer contact email** | `zoubeiribrahima@gmail.com` | Adresse e-mail pour contacter le développeur |

#### Informations de l'Application (App information)

```
Application name: SnapFolioo
Application logo: [Upload votre logo 120x120px]
Application home page: https://snapfolioo.com
Authorized domains: snapfolioo.com
```

#### Spécifications du Logo

Le logo doit respecter les spécifications suivantes :

- **Dimensions** : 120x120 pixels (carré)
- **Taille maximale** : 1 Mo
- **Formats acceptés** : JPG, PNG, BMP
- **Style** : Fond blanc ou transparent recommandé
- **Qualité** : Haute résolution pour une clarté optimale

> **Note** : Le logo apparaîtra sur l'écran de consentement OAuth et doit être clairement identifiable comme SnapFolioo.

### Étape 4 : Configuration des Scopes

Sélectionnez les scopes nécessaires pour votre application. Pour SnapFolioo, vous aurez besoin de :

- `openid` : Pour l'authentification OpenID Connect
- `email` : Pour accéder à l'adresse e-mail de l'utilisateur
- `profile` : Pour accéder aux informations de base du profil

Cliquez sur **ADD OR REMOVE SCOPES** et ajoutez ces scopes.

### Étape 5 : Configuration des Utilisateurs de Test

Pour la phase de développement, ajoutez votre adresse e-mail comme utilisateur de test :

1. Cliquez sur **ADD USERS**
2. Entrez : `zoubeiribrahima@gmail.com`
3. Cliquez sur **ADD**

> **Important** : En mode de test, seuls les utilisateurs ajoutés pourront utiliser l'application. Pour passer en production, vous devrez soumettre votre application pour vérification.

### Étape 6 : Révision et Publication

1. Vérifiez toutes les informations saisies
2. Cliquez sur **SAVE AND CONTINUE**
3. Passez en revue chaque section (Scopes, Test Users)
4. Cliquez sur **BACK TO DASHBOARD**

---

## 🔐 Création des Identifiants OAuth

### Étape 1 : Créer un Client OAuth 2.0

1. Naviguez vers **APIs & Services** → **Credentials**
2. Cliquez sur **+ CREATE CREDENTIALS**
3. Sélectionnez **OAuth client ID**

### Étape 2 : Configuration du Client

#### Type d'Application

Sélectionnez **Web application**.

#### Nom du Client

```
Name: SnapFolioo Web Client
```

#### Origines JavaScript Autorisées (Authorized JavaScript origins)

Ajoutez les origines suivantes selon votre environnement :

```
Développement (Local) :
http://localhost:5173
http://localhost:3000

Production :
https://snapfolioo.com
https://www.snapfolioo.com
```

#### URIs de Redirection Autorisés (Authorized redirect URIs)

Ajoutez les URIs de redirection correspondantes :

```
Développement (Local) :
http://localhost:5173/auth/callback
http://localhost:5173/

Production :
https://snapfolioo.com/auth/callback
https://snapfolioo.com/
https://www.snapfolioo.com/auth/callback
https://www.snapfolioo.com/
```

> **Note** : Les URIs de redirection doivent correspondre exactement à ceux configurés dans votre application Supabase.

### Étape 3 : Sauvegarde

1. Cliquez sur **CREATE**
2. **IMPORTANT** : Sauvegardez le **Client ID** et le **Client Secret** qui s'affichent
3. Ces identifiants seront nécessaires pour configurer Supabase

---

## 🌐 Configuration des Domaines Autorisés

### Étape 1 : Vérification du Propriétaire de Domaine

Pour utiliser votre domaine avec OAuth, vous devez le vérifier via Google Search Console.

#### Accéder à Google Search Console

1. Allez sur [Google Search Console](https://search.google.com/search-console)
2. Connectez-vous avec votre compte Google (zoubeiribrahima@gmail.com)

#### Ajouter un Nouveau Domaine

1. Cliquez sur **Ajouter une propriété** (Add a property)
2. Choisissez l'une des options :

   **Option A : Prefixe d'URL (URL prefix)**
   ```
   https://snapfolioo.com/
   ```

   **Option B : Domaine (Domain)**
   ```
   snapfolioo.com
   ```

> **Recommandation** : Utilisez l'option "Domaine" pour une couverture complète de tous les sous-domaines.

### Étape 2 : Vérification du Domaine

#### Méthode 1 : Enregistrement DNS (Recommandée)

1. Sélectionnez **Enregistrement DNS** (DNS record)
2. Google vous fournira un enregistrement TXT à ajouter à votre DNS :
   ```
   Type: TXT
   Host: @
   Value: google-site-verification=XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
   ```

3. Ajoutez cet enregistrement via votre fournisseur de DNS (Vercel, Cloudflare, etc.)
4. Attendez la propagation DNS (généralement quelques minutes à quelques heures)
5. Cliquez sur **Vérifier** (Verify)

#### Méthode 2 : Fichier HTML

1. Sélectionnez **Fichier HTML** (HTML file)
2. Téléchargez le fichier fourni par Google
3. Uploadez-le à la racine de votre site : `https://snapfolioo.com/googleXXXXXXXXXXXXX.html`
4. Cliquez sur **Vérifier** (Verify)

#### Méthode 3 : Balise Meta HTML

1. Sélectionnez **Balise meta HTML** (HTML tag)
2. Copiez la balise meta fournie
3. Ajoutez-la à la section `<head>` de votre fichier `index.html` :
   ```html
   <meta name="google-site-verification" content="XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX" />
   ```
4. Cliquez sur **Vérifier** (Verify)

### Étape 3 : Confirmation de Vérification

Une fois le domaine vérifié, vous verrez un message de confirmation :

✅ **Propriété vérifiée** (Ownership verified)

### Étape 4 : Ajout des Domaines Autorisés dans OAuth

1. Retournez à [Google Cloud Console](https://console.cloud.google.com)
2. Naviguez vers **APIs & Services** → **OAuth consent screen**
3. Cliquez sur **EDIT APP**
4. Dans la section **Authorized domains**, ajoutez :
   ```
   snapfolioo.com
   www.snapfolioo.com
   ```
5. Cliquez sur **SAVE AND CONTINUE**

---

## 📄 Association des Pages Légales

### Étape 1 : Préparer les URLs des Pages

Assurez-vous que les pages suivantes sont accessibles et publiées :

- **Page d'accueil** : `https://snapfolioo.com/`
- **Politique de confidentialité** : `https://snapfolioo.com/privacy`
- **Conditions d'utilisation** : `https://snapfolioo.com/terms`

### Étape 2 : Configuration dans l'Écran de Consentement

1. Naviguez vers **APIs & Services** → **OAuth consent screen**
2. Cliquez sur **EDIT APP**
3. Dans la section **App information**, remplissez les champs :

| Champ | URL | Description |
|-------|-----|-------------|
| **Application home page** | `https://snapfolioo.com/` | Page d'accueil principale |
| **Privacy policy URL** | `https://snapfolioo.com/privacy` | Politique de confidentialité |
| **Terms of service URL** | `https://snapfolioo.com/terms` | Conditions d'utilisation |

### Étape 3 : Vérification de l'Accessibilité

Avant de sauvegarder, vérifiez que :

- ✅ Chaque URL est accessible publiquement
- ✅ Les pages retournent un code HTTP 200
- ✅ Le contenu est complet et lisible
- ✅ Les pages sont responsives (mobile-friendly)
- ✅ Les pages respectent les guidelines de Google

### Étape 4 : Sauvegarde

1. Cliquez sur **SAVE AND CONTINUE**
2. Vérifiez que les URLs apparaissent correctement dans la récapitulation

---

## 📧 Configuration des Notifications Développeur

### Étape 1 : Configuration des Alertes

1. Naviguez vers **APIs & Services** → **OAuth consent screen**
2. Cliquez sur **EDIT APP**
3. Dans la section **Developer contact information**, configurez :

#### Adresse E-mail Principale

```
Developer contact email: zoubeiribrahima@gmail.com
```

#### Configuration des Notifications

1. Allez dans **APIs & Services** → **Dashboard**
2. Cliquez sur l'icône d'engrenage ⚙️ (Settings)
3. Dans la section **Notifications**, configurez :

| Type de Notification | Description | Recommandation |
|---------------------|-------------|----------------|
| **Alertes de quota** | Notifications quand les limites sont atteintes | Activé |
| **Alertes de sécurité** | Notifications pour les problèmes de sécurité | Activé |
| **Alertes de facturation** | Notifications pour les factures | Activé |
| **Alertes de maintenance** | Notifications pour les maintenances planifiées | Activé |

### Étape 2 : Configuration des Alertes OAuth

1. Naviguez vers **APIs & Services** → **Credentials**
2. Cliquez sur l'onglet **OAuth consent screen**
3. Configurez les alertes pour :

- **Demandes d'accès non autorisées** : Recevoir des alertes quand des tentatives d'accès suspectes sont détectées
- **Utilisation excessive** : Recevoir des alertes quand l'utilisation dépasse les seuils normaux
- **Erreurs d'authentification** : Recevoir des alertes pour les erreurs fréquentes

### Étape 3 : Vérification des Emails de Test

Testez que les emails sont bien reçus sur `zoubeiribrahima@gmail.com` :

1. Effectuez une tentative de connexion OAuth
2. Vérifiez que vous recevez les notifications appropriées
3. Vérifiez votre dossier spam si nécessaire

---

## ✅ Vérification et Test

### Étape 1 : Test de Configuration

#### Test Local

1. Lancez votre application en local :
   ```bash
   npm run dev
   ```

2. Accédez à `http://localhost:5173`
3. Cliquez sur **Commencer** ou **Se connecter**
4. Vérifiez que :
   - L'écran de consentement OAuth s'affiche
   - Le logo SnapFolioo est visible
   - Les informations de l'application sont correctes
   - Les liens vers les pages légales fonctionnent

#### Test Production

1. Déployez votre application en production
2. Accédez à `https://snapfolioo.com`
3. Effectuez le même test que pour l'environnement local

### Étape 2 : Vérification des Pages Légales

Testez l'accessibilité des pages légales :

```bash
# Test avec curl
curl -I https://snapfolioo.com/privacy
curl -I https://snapfolioo.com/terms
```

Vérifiez que :
- ✅ Le code de réponse est `HTTP/2 200`
- ✅ Le contenu est accessible
- ✅ Les pages sont bien indexées par Google

### Étape 3 : Vérification du Domaine

1. Allez sur [Google Search Console](https://search.google.com/search-console)
2. Vérifiez que le domaine `snapfolioo.com` apparaît comme **Vérifié**
3. Vérifiez que les pages sont indexées

### Étape 4 : Test de l'Écran de Consentement

Effectuez un test complet du flux OAuth :

1. Cliquez sur le bouton de connexion
2. Vérifiez l'écran de consentement :
   - Nom de l'application : **SnapFolioo**
   - Logo : Visible et correct
   - Email de support : **zoubeiribrahima@gmail.com**
   - Liens légaux : Fonctionnels
3. Acceptez les permissions
4. Vérifiez que vous êtes redirigé correctement

### Étape 5 : Checklist de Validation

Avant de passer en production, vérifiez :

- [ ] Écran de consentement OAuth configuré
- [ ] Logo 120x120px uploadé (< 1 Mo, JPG/PNG/BMP)
- [ ] Nom de l'application : **SnapFolioo**
- [ ] Email de support : **zoubeiribrahima@gmail.com**
- [ ] Email développeur : **zoubeiribrahima@gmail.com**
- [ ] Page d'accueil configurée : `https://snapfolioo.com/`
- [ ] Politique de confidentialité : `https://snapfolioo.com/privacy`
- [ ] Conditions d'utilisation : `https://snapfolioo.com/terms`
- [ ] Domaines autorisés : `snapfolioo.com`, `www.snapfolioo.com`
- [ ] Domaine vérifié via Google Search Console
- [ ] Scopes configurés (openid, email, profile)
- [ ] Utilisateurs de test ajoutés
- [ ] Notifications développeur activées
- [ ] Client OAuth 2.0 créé
- [ ] URIs de redirection configurés
- [ ] Test local réussi
- [ ] Test production réussi

---

## 🚀 Passage en Production

### Étape 1 : Soumission pour Vérification

Une fois tous les tests réussis, vous pouvez soumettre votre application pour vérification :

1. Naviguez vers **APIs & Services** → **OAuth consent screen**
2. Cliquez sur **PUBLISH APP**
3. Remplissez le formulaire de vérification :
   - Description de l'application
   - Cas d'utilisation
   - Capture d'écran de l'écran de consentement
4. Soumettez pour examen

### Étape 2 : Attente de la Vérification

Google examinera votre application. Le processus peut prendre de quelques jours à quelques semaines.

### Étape 3 : Notification d'Approbation

Vous recevrez un email sur `zoubeiribrahima@gmail.com` une fois l'application approuvée.

---

## 📚 Ressources Supplémentaires

### Documentation Officielle

- [Google OAuth 2.0 Documentation](https://developers.google.com/identity/protocols/oauth2)
- [Google Cloud Console Documentation](https://cloud.google.com/docs)
- [Google Search Console Help](https://support.google.com/webmasters/)

### Guidelines de Google

- [OAuth App Verification Guidelines](https://support.google.com/cloud/answer/9110914)
- [Privacy Policy Guidelines](https://support.google.com/websearch/answer/146795)

### Support

Pour toute question ou problème, contactez :

- **Email** : zoubeiribrahima@gmail.com
- **Documentation SnapFolioo** : https://snapfolioo.com/docs

---

## 🔄 Maintenance et Mises à Jour

### Mises à Jour des Pages Légales

Si vous modifiez les URLs des pages légales :

1. Mettez à jour les pages dans votre application
2. Mettez à jour les URLs dans l'écran de consentement OAuth
3. Vérifiez que les nouvelles URLs sont accessibles
4. Testez le flux OAuth

### Mises à Jour du Logo

Si vous changez le logo :

1. Préparez le nouveau logo (120x120px, < 1 Mo, JPG/PNG/BMP)
2. Uploadez-le dans l'écran de consentement OAuth
3. Vérifiez l'affichage sur l'écran de consentement
4. Testez le flux OAuth

### Mises à Jour des Emails

Si vous changez l'adresse e-mail de support :

1. Mettez à jour l'email dans l'écran de consentement OAuth
2. Mettez à jour les notifications développeur
3. Vérifiez que les emails sont bien reçus
4. Testez le flux OAuth

---

## 🎯 Conclusion

Ce guide vous a permis de configurer complètement l'écran de consentement OAuth pour SnapFolioo avec :

- ✅ Configuration de l'application SnapFolioo
- ✅ Upload du logo respectant les spécifications
- ✅ Configuration des emails de support et développeur
- ✅ Association des pages légales (accueil, confidentialité, conditions)
- ✅ Vérification des domaines autorisés via Google Search Console
- ✅ Configuration des notifications développeur
- ✅ Tests complets de validation

Votre application est maintenant prête pour une utilisation sécurisée et conforme aux exigences OAuth de Google.

---

**Document créé pour SnapFolioo**  
**Date** : 29 janvier 2026  
**Version** : 1.0  
**Contact** : zoubeiribrahima@gmail.com
