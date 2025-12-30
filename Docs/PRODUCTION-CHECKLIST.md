# ✅ Checklist de Production - SnapFolio

## 🔐 Sécurité

### Variables d'environnement
- [ ] Créer un fichier `.env` avec les variables suivantes :
  ```env
  VITE_SUPABASE_URL=https://votre-projet.supabase.co
  VITE_SUPABASE_ANON_KEY=votre_cle_anonyme
  ```
- [ ] **IMPORTANT** : Ne jamais commiter le fichier `.env` (déjà dans `.gitignore`)
- [ ] Vérifier que les variables sont bien chargées en production

### Supabase Configuration
- [ ] Vérifier que les politiques RLS (Row Level Security) sont activées
- [ ] Vérifier que les politiques RLS sont correctement configurées :
  - [ ] `portfolios` : Les utilisateurs ne peuvent voir/modifier que leurs propres portfolios
  - [ ] `analytics` : Les utilisateurs ne peuvent voir que les analytics de leurs portfolios
  - [ ] `portfolio_versions` : Les utilisateurs ne peuvent voir que les versions de leurs portfolios
  - [ ] `portfolio_collaborators` : Les propriétaires peuvent gérer les collaborateurs
- [ ] Vérifier que le bucket de stockage `portfolio-images` a les bonnes politiques
- [ ] Vérifier que l'authentification Google OAuth est configurée dans Supabase Dashboard
- [ ] Ajouter votre domaine de production dans les "Redirect URLs" de Supabase

### Authentification
- [ ] Tester l'inscription avec email/mot de passe
- [ ] Tester la connexion avec email/mot de passe
- [ ] Tester la connexion avec Google OAuth
- [ ] Vérifier que les erreurs d'authentification sont bien gérées
- [ ] Vérifier que les sessions expirent correctement

## 🚀 Déploiement

### Build de production
- [ ] Exécuter `npm run build` et vérifier qu'il n'y a pas d'erreurs
- [ ] Vérifier la taille du bundle (doit être < 1MB pour le JS principal)
- [ ] Tester le build localement avec `npm run preview`
- [ ] Vérifier que les assets (images, fonts) sont bien chargés

### Configuration du serveur
- [ ] Configurer les variables d'environnement sur votre plateforme de déploiement
- [ ] Configurer les headers de sécurité :
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `X-XSS-Protection: 1; mode=block`
  - `Referrer-Policy: strict-origin-when-cross-origin`
- [ ] Configurer HTTPS (obligatoire pour OAuth)
- [ ] Configurer le cache pour les assets statiques

### Domaines et URLs
- [ ] Mettre à jour `robots.txt` avec votre URL de production
- [ ] Mettre à jour `sitemap.xml` avec votre URL de production
- [ ] Mettre à jour les meta tags Open Graph dans `index.html`
- [ ] Configurer les redirects si nécessaire (www vers non-www ou inversement)

## 📊 Performance

### Optimisations
- [ ] Vérifier que le lazy loading fonctionne (Dashboard, Editor, etc.)
- [ ] Vérifier que les images sont optimisées
- [ ] Vérifier que les fonts sont préchargées
- [ ] Tester avec Lighthouse et viser un score > 90

### Monitoring
- [ ] Configurer un service de monitoring d'erreurs (Sentry, LogRocket, etc.)
- [ ] Configurer Google Analytics ou un autre service d'analytics
- [ ] Configurer des alertes pour les erreurs critiques

## 🧪 Tests

### Tests manuels
- [ ] Tester l'inscription d'un nouvel utilisateur
- [ ] Tester la création d'un portfolio
- [ ] Tester l'édition d'un portfolio
- [ ] Tester l'export HTML
- [ ] Tester la publication d'un portfolio
- [ ] Tester la suppression d'un portfolio
- [ ] Tester la connexion/déconnexion
- [ ] Tester sur mobile (iOS et Android)
- [ ] Tester sur différents navigateurs (Chrome, Firefox, Safari, Edge)

### Tests automatisés
- [ ] Exécuter `npm run test` et vérifier que tous les tests passent
- [ ] Vérifier que les tests Playwright fonctionnent en production

## 🎨 UX/UI

### Responsive Design
- [ ] Tester sur différentes tailles d'écran :
  - [ ] Mobile (< 640px)
  - [ ] Tablette (640px - 1024px)
  - [ ] Desktop (> 1024px)
- [ ] Vérifier que le menu mobile fonctionne
- [ ] Vérifier que les formulaires sont utilisables sur mobile

### Accessibilité
- [ ] Vérifier les contrastes de couleurs (WCAG AA minimum)
- [ ] Tester la navigation au clavier
- [ ] Vérifier que les images ont des alt text
- [ ] Vérifier que les formulaires ont des labels

## 📝 Documentation

### Documentation utilisateur
- [ ] Créer un guide d'utilisation pour les utilisateurs finaux
- [ ] Créer une FAQ
- [ ] Documenter les limitations connues

### Documentation technique
- [ ] Mettre à jour le README avec les instructions de déploiement
- [ ] Documenter l'architecture de la base de données
- [ ] Documenter les APIs utilisées

## 🔄 Post-déploiement

### Vérifications post-déploiement
- [ ] Vérifier que l'application se charge correctement
- [ ] Vérifier que l'authentification fonctionne
- [ ] Vérifier que les portfolios se chargent
- [ ] Vérifier que les exports HTML fonctionnent
- [ ] Vérifier les logs d'erreurs (s'il y en a)

### Plan de rollback
- [ ] Avoir une version précédente prête à déployer
- [ ] Documenter la procédure de rollback
- [ ] Tester la procédure de rollback

## 📧 Support

### Communication
- [ ] Configurer une adresse email de support
- [ ] Créer une page de contact
- [ ] Configurer les notifications d'erreurs critiques

---

## 🚨 Points critiques à vérifier avant la mise en production

1. **Variables d'environnement** : Doivent être configurées sur la plateforme de déploiement
2. **HTTPS** : Obligatoire pour OAuth Google
3. **Politiques RLS** : Doivent être activées et testées
4. **Build** : Doit fonctionner sans erreurs
5. **Tests** : Tous les tests doivent passer
6. **Monitoring** : Configurer pour détecter les erreurs rapidement

---

**Date de dernière mise à jour** : 2025-01-15

