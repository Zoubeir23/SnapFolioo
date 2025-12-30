# ✅ Checklist de Test Ultime - Avant Déploiement

## 🚀 Tests Rapides (5 minutes)

### 1. Authentification
- [ ] Connexion par email/mot de passe fonctionne
- [ ] Connexion Google OAuth fonctionne (sur snapfolioo.com)
- [ ] Déconnexion fonctionne
- [ ] Redirection après connexion fonctionne

### 2. Dashboard
- [ ] Liste des portfolios s'affiche
- [ ] Création d'un nouveau portfolio fonctionne
- [ ] Édition d'un portfolio fonctionne
- [ ] Suppression d'un portfolio fonctionne
- [ ] Sidebar toggle fonctionne (mobile)
- [ ] Mode clair/sombre fonctionne

### 3. Éditeur
- [ ] Éditeur s'ouvre correctement
- [ ] Prévisualisation fonctionne (desktop/tablette/mobile)
- [ ] Sauvegarde automatique fonctionne
- [ ] Modifications sont persistées

### 4. Production (snapfolioo.com)
- [ ] Site se charge correctement
- [ ] Pas d'erreurs dans la console (F12)
- [ ] OAuth Google redirige vers snapfolioo.com (pas localhost)
- [ ] Variables d'environnement sont correctes dans Vercel

## 🔍 Vérifications Techniques

### Console du Navigateur
- [ ] Pas d'erreurs rouges dans la console
- [ ] Pas d'erreurs 500 dans l'onglet Network
- [ ] Les requêtes Supabase réussissent (200)

### Configuration
- [ ] `VITE_APP_URL=https://snapfolioo.com` dans Vercel
- [ ] `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY` dans Vercel
- [ ] Redirect URLs configurées dans Supabase
- [ ] Google OAuth configuré dans Supabase et Google Cloud

## ⚠️ Points Critiques

1. **OAuth Google** : Vérifier que la redirection se fait vers snapfolioo.com, pas localhost
2. **Mode clair/sombre** : Vérifier que le toggle fonctionne
3. **Sidebar** : Vérifier que le toggle fonctionne sur mobile
4. **Sauvegarde** : Vérifier que les modifications sont bien sauvegardées

## 🐛 Si Problème

1. Vérifier les logs Supabase (Logs → API Logs)
2. Vérifier la console du navigateur (F12)
3. Vérifier les variables d'environnement dans Vercel
4. Vider le cache du navigateur (Ctrl+Shift+R)

