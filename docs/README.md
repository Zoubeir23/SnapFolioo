# Documentation SnapFolioo

Ce dossier contient la documentation technique et les guides de configuration pour SnapFolioo.

## 📚 Documents Disponibles

### [Guide de Configuration OAuth](./OAUTH_CONFIGURATION_GUIDE.md)

Guide complet pour configurer l'écran de consentement OAuth avec Google Cloud Platform.

### [Installation Google Tag Manager](./GOOGLE_TAG_MANAGER_SETUP.md)

Documentation complète pour l'installation et la configuration de Google Tag Manager sur SnapFolioo.

**Contenu :**
- Configuration de l'écran de consentement OAuth
- Création des identifiants OAuth 2.0
- Configuration des domaines autorisés
- Association des pages légales (accueil, confidentialité, conditions)
- Configuration des notifications développeur
- Vérification et tests
- Passage en production

**Spécifications SnapFolioo :**
- Nom de l'application : SnapFolioo
- Email de support : zoubeiribrahima@gmail.com
- Email développeur : zoubeiribrahima@gmail.com
- Logo : 120x120px, < 1 Mo, JPG/PNG/BMP

## 🌐 Pages Légales

Les pages légales suivantes ont été créées dans l'application :

- **Page d'accueil** : `/` (Landing Page)
- **Politique de Confidentialité** : `/privacy`
- **Conditions d'Utilisation** : `/terms`

### Structure des Composants

```
src/components/
├── landing/
│   └── LandingPage.tsx          # Page d'accueil avec liens légaux
└── legal/
    ├── PrivacyPolicy.tsx         # Politique de confidentialité
    ├── TermsOfService.tsx        # Conditions d'utilisation
    └── index.ts                  # Export des composants légaux
```

## 🔐 Configuration OAuth

### URLs à Configurer dans Google Cloud Console

| Type | URL |
|------|-----|
| **Application home page** | `https://snapfolioo.com/` |
| **Privacy policy URL** | `https://snapfolioo.com/privacy` |
| **Terms of service URL** | `https://snapfolioo.com/terms` |

### Domaines Autorisés

- `snapfolioo.com`
- `www.snapfolioo.com`

### Origines JavaScript Autorisées

```
Développement :
http://localhost:5173
http://localhost:3000

Production :
https://snapfolioo.com
https://www.snapfolioo.com
```

### URIs de Redirection Autorisés

```
Développement :
http://localhost:5173/auth/callback
http://localhost:5173/

Production :
https://snapfolioo.com/auth/callback
https://snapfolioo.com/
https://www.snapfolioo.com/auth/callback
https://www.snapfolioo.com/
```

## ✅ Checklist de Validation

Avant de passer en production, vérifiez :

- [ ] Écran de consentement OAuth configuré
- [ ] Logo 120x120px uploadé (< 1 Mo, JPG/PNG/BMP)
- [ ] Nom de l'application : SnapFolioo
- [ ] Email de support : zoubeiribrahima@gmail.com
- [ ] Email développeur : zoubeiribrahima@gmail.com
- [ ] Page d'accueil configurée : https://snapfolioo.com/
- [ ] Politique de confidentialité : https://snapfolioo.com/privacy
- [ ] Conditions d'utilisation : https://snapfolioo.com/terms
- [ ] Domaines autorisés configurés
- [ ] Domaine vérifié via Google Search Console
- [ ] Scopes configurés (openid, email, profile)
- [ ] Utilisateurs de test ajoutés
- [ ] Notifications développeur activées
- [ ] Client OAuth 2.0 créé
- [ ] URIs de redirection configurés
- [ ] Test local réussi
- [ ] Test production réussi

## 📞 Support

Pour toute question ou problème, contactez :

- **Email** : zoubeiribrahima@gmail.com
- **Documentation** : https://snapfolioo.com/docs

## 📝 Notes de Version

### Version 1.1 (29 janvier 2026)

- Installation de Google Tag Manager (GTM-WG4L5NQ2)
- Ajout du script GTM dans la section <head> de index.html
- Ajout du noscript GTM après la balise <body>
- Documentation complète pour la configuration GTM
- Guide d'événements personnalisés pour SnapFolioo

### Version 1.0 (29 janvier 2026)

- Création du guide de configuration OAuth
- Création des composants légaux (PrivacyPolicy, TermsOfService)
- Mise à jour de la landing page avec liens légaux
- Documentation complète pour la configuration Google Cloud

---

**Document créé pour SnapFolioo**  
**Date** : 29 janvier 2026  
**Version** : 1.0  
**Contact** : zoubeiribrahima@gmail.com
