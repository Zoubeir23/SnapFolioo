# Installation de Google Tag Manager pour SnapFolioo

Ce document documente l'installation de Google Tag Manager (GTM) sur SnapFolioo.

## 📋 Informations GTM

- **Container ID** : `GTM-WG4L5NQ2`
- **Date d'installation** : 29 janvier 2026
- **Statut** : ✅ Installé et actif

## 🔧 Installation Effectuée

### 1. Script dans la section `<head>`

Le script GTM a été ajouté au début de la section `<head>` dans [`index.html`](../index.html):

```html
<!-- ========== GOOGLE TAG MANAGER ========== -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-WG4L5NQ2');</script>
<!-- End Google Tag Manager -->
```

**Emplacement** : Juste après la balise `<meta charset="UTF-8" />` (ligne 6-13)

### 2. Noscript après la balise `<body>`

Le noscript GTM a été ajouté juste après la balise d'ouverture `<body>` dans [`index.html`](../index.html):

```html
<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-WG4L5NQ2"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->
```

**Emplacement** : Juste après la balise `<body>` (ligne 335-339)

## ✅ Vérification de l'Installation

### Méthode 1 : Via l'Extension GTM

1. Installez l'extension [Google Tag Assistant](https://chrome.google.com/webstore/detail/tag-assistant-legacy-by-g/kejbdjndbnbjgmefkgdddjlbokphdefk)
2. Naviguez sur https://snapfolioo.com
3. Cliquez sur l'extension GTM
4. Vérifiez que le container `GTM-WG4L5NQ2` est détecté

### Méthode 2 : Via la Console du Navigateur

1. Ouvrez la console du navigateur (F12)
2. Tapez : `window.dataLayer`
3. Vérifiez que `dataLayer` est défini et contient des événements

### Méthode 3 : Via Google Tag Manager

1. Connectez-vous à [Google Tag Manager](https://tagmanager.google.com)
2. Sélectionnez le container `GTM-WG4L5NQ2`
3. Cliquez sur **Preview**
4. Entrez l'URL de votre site : https://snapfolioo.com
5. Vérifiez que le container se charge correctement

## 📊 Événements à Suivre

### Événements de Base

| Événement | Description | Priorité |
|-----------|-------------|----------|
| **Page View** | Navigation entre les pages | 🔴 Haute |
| **User Engagement** | Interactions utilisateur | 🟡 Moyenne |
| **Scroll Depth** | Profondeur de scroll | 🟡 Moyenne |
| **Form Submission** | Soumission de formulaires | 🟢 Basse |
| **Click Events** | Clics sur les boutons CTA | 🟡 Moyenne |

### Événements Spécifiques SnapFolioo

| Événement | Description | Paramètres |
|-----------|-------------|------------|
| **signup_start** | Début du processus d'inscription | `method: 'google'` |
| **signup_complete** | Inscription réussie | `user_id`, `method` |
| **portfolio_create** | Création d'un portfolio | `portfolio_id`, `template` |
| **portfolio_publish** | Publication d'un portfolio | `portfolio_id`, `public_url` |
| **cv_create** | Création d'un CV | `cv_id`, `template` |
| **banner_create** | Création d'une bannière | `banner_id`, `template` |
| **share_portfolio** | Partage d'un portfolio | `portfolio_id`, `platform` |

## 🎯 Configuration Recommandée

### Variables

1. **Page URL** : `{{Page URL}}`
2. **Page Title** : `{{Page Title}}`
3. **Event Name** : `{{Event}}`
4. **User ID** : Variable personnalisée depuis Supabase

### Déclencheurs (Triggers)

1. **All Pages** : Page View sur toutes les pages
2. **Click - CTA Buttons** : Clic sur les boutons "Commencer"
3. **Form Submission** : Soumission de formulaires de contact
4. **Scroll** : Scroll à 25%, 50%, 75%, 100%

### Tags

1. **Google Analytics 4** : Page View et événements
2. **Google Ads** : Conversion tracking
3. **Facebook Pixel** : Page View et événements
4. **LinkedIn Insight Tag** : Page View

## 🔗 Intégration avec Google Analytics 4

### Étape 1 : Créer une propriété GA4

1. Connectez-vous à [Google Analytics](https://analytics.google.com)
2. Créez une nouvelle propriété GA4
3. Copiez le **Measurement ID** (format : `G-XXXXXXXXXX`)

### Étape 2 : Configurer le Tag GA4 dans GTM

1. Allez dans **Tags** → **New**
2. Nommez le tag : "GA4 - Page View"
3. Configuration du tag :
   - **Tag Type** : Google Analytics: GA4 Event
   - **Measurement ID** : `G-XXXXXXXXXX`
   - **Event Name** : `page_view`
4. Déclencheur : **All Pages**
5. Sauvegardez et publiez

### Étape 3 : Configurer les Événements Personnalisés

Pour chaque événement personnalisé (signup, portfolio_create, etc.) :

1. Créez un nouveau tag GA4 Event
2. **Event Name** : Nom de l'événement
3. **Event Parameters** : Paramètres spécifiques
4. Déclencheur : Trigger correspondant
5. Sauvegardez et publiez

## 📈 Rapports et Analyse

### KPIs à Suivre

| KPI | Description | Objectif |
|-----|-------------|----------|
| **Taux de conversion** | Inscriptions / Visiteurs | > 5% |
| **Taux de création** | Portfolios créés / Inscriptions | > 80% |
| **Taux de publication** | Portfolios publiés / Créés | > 60% |
| **Temps sur site** | Durée moyenne de session | > 3 min |
| **Pages par session** | Nombre moyen de pages vues | > 3 |
| **Taux de rebond** | Visiteurs avec une seule page | < 50% |

### Rapports Personnalisés

1. **Funnel d'inscription** : Landing → Signup → Portfolio → Publish
2. **Engagement utilisateur** : Actions par utilisateur
3. **Performance des templates** : Templates les plus utilisés
4. **Sources de trafic** : Acquisition channels

## 🔒 Confidentialité et RGPD

### Consentement Utilisateur

Pour respecter le RGPD, il est recommandé d'implémenter une bannière de consentement :

1. **Cookiebot** : https://www.cookiebot.com/
2. **OneTrust** : https://www.onetrust.com/
3. **Solution personnalisée** : Implémenter votre propre bannière

### Configuration GTM avec Consentement

1. Activez le mode consentement dans GTM
2. Configurez les triggers de consentement
3. Bloquez les tags jusqu'au consentement utilisateur

## 🚀 Déploiement

### Environnement de Développement

Le GTM est actif sur tous les environnements :

- **Local** : http://localhost:5173
- **Staging** : https://staging.snapfolioo.com (si applicable)
- **Production** : https://snapfolioo.com

### Workflow de Publication

1. **Workspace Preview** : Tester les changements en preview
2. **Submit** : Soumettre pour approbation
3. **Publish** : Publier les changements
4. **Version** : Créer une version nommée pour le suivi

## 📞 Support

Pour toute question sur l'installation ou la configuration de GTM :

- **Documentation GTM** : https://support.google.com/tagmanager/
- **Contact** : zoubeiribrahima@gmail.com

---

**Document créé pour SnapFolioo**  
**Date** : 29 janvier 2026  
**Version** : 1.0  
**Container ID** : GTM-WG4L5NQ2
