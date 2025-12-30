# ✅ Checklist de Sécurité Pré-Déploiement

Utilisez cette checklist avant chaque déploiement en production.

## 🔴 Actions Critiques (OBLIGATOIRE)

### 1. Secrets et Variables d'Environnement
- [ ] **Régénérer le Client Secret Google OAuth** (si exposé)
  - [ ] Aller dans [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
  - [ ] Régénérer le Client Secret
  - [ ] Mettre à jour dans Supabase Dashboard
  - [ ] Vérifier que le secret n'est plus dans la documentation

- [ ] **Vérifier les variables d'environnement**
  - [ ] `VITE_SUPABASE_URL` est définie et pointe vers HTTPS
  - [ ] `VITE_SUPABASE_ANON_KEY` est définie et valide
  - [ ] Aucun secret n'est commité dans le code
  - [ ] Le fichier `.env` est dans `.gitignore`

- [ ] **Exécuter le script de vérification**
  ```bash
  # Le script s'exécute automatiquement en développement
  # Vérifiez la console du navigateur pour le rapport
  ```

### 2. Base de Données
- [ ] **Appliquer toutes les migrations**
  ```bash
  # Vérifier que toutes les migrations sont appliquées
  # Migration 006: Validation des données
  # Migration 007: Amélioration des politiques RLS
  ```

- [ ] **Vérifier les politiques RLS**
  - [ ] RLS est activé sur toutes les tables
  - [ ] Les politiques sont correctement configurées
  - [ ] Tester l'accès avec un utilisateur anonyme

- [ ] **Vérifier les triggers de validation**
  - [ ] Le trigger `validate_portfolio_trigger` est actif
  - [ ] Tester l'insertion de données invalides

### 3. Configuration Supabase
- [ ] **Activer le rate limiting**
  - [ ] Aller dans Supabase Dashboard > Settings > API
  - [ ] Configurer le rate limiting pour l'authentification
  - [ ] Configurer le rate limiting pour les requêtes API

- [ ] **Configurer les domaines autorisés**
  - [ ] Ajouter votre domaine de production
  - [ ] Retirer localhost en production (ou garder pour tests)

- [ ] **Vérifier les providers OAuth**
  - [ ] Google OAuth est configuré avec les nouveaux secrets
  - [ ] Les URLs de redirection sont correctes

### 4. HTTPS et Headers de Sécurité
- [ ] **Forcer HTTPS**
  - [ ] L'application redirige HTTP vers HTTPS
  - [ ] Tous les liens utilisent HTTPS

- [ ] **Configurer les headers de sécurité** (au niveau du serveur/CDN)
  - [ ] Content-Security-Policy (CSP)
  - [ ] X-Frame-Options: DENY
  - [ ] X-Content-Type-Options: nosniff
  - [ ] Referrer-Policy: strict-origin-when-cross-origin
  - [ ] Strict-Transport-Security (HSTS)

## 🟡 Actions Recommandées

### 5. Tests de Sécurité
- [ ] **Tests d'authentification**
  - [ ] Tester la connexion avec email/password
  - [ ] Tester la connexion avec Google OAuth
  - [ ] Tester la déconnexion
  - [ ] Tester la récupération de session

- [ ] **Tests d'autorisation**
  - [ ] Un utilisateur ne peut pas voir les portfolios d'un autre
  - [ ] Un utilisateur ne peut pas modifier les portfolios d'un autre
  - [ ] Les portfolios publiés sont accessibles publiquement
  - [ ] Les portfolios non publiés ne sont pas accessibles publiquement

- [ ] **Tests de validation**
  - [ ] Tester l'insertion de données invalides
  - [ ] Tester l'insertion de slugs invalides
  - [ ] Tester l'insertion de données JSONB malformées

### 6. Monitoring
- [ ] **Configurer les logs**
  - [ ] Les erreurs sont loggées
  - [ ] Les tentatives d'authentification sont loggées
  - [ ] Les erreurs de validation sont loggées

- [ ] **Configurer les alertes**
  - [ ] Alertes pour les tentatives de connexion suspectes
  - [ ] Alertes pour les erreurs critiques
  - [ ] Alertes pour les problèmes de performance

### 7. Documentation
- [ ] **Mettre à jour la documentation**
  - [ ] Supprimer tous les secrets de la documentation
  - [ ] Documenter les variables d'environnement requises
  - [ ] Documenter les procédures de déploiement

## 🟢 Vérifications Finales

### 8. Tests en Production
- [ ] **Tests fonctionnels**
  - [ ] Créer un portfolio
  - [ ] Modifier un portfolio
  - [ ] Publier un portfolio
  - [ ] Supprimer un portfolio

- [ ] **Tests de performance**
  - [ ] Les pages se chargent rapidement
  - [ ] Pas d'erreurs dans la console
  - [ ] Pas d'erreurs dans les logs serveur

- [ ] **Tests de sécurité**
  - [ ] Exécuter le script de vérification de sécurité
  - [ ] Vérifier qu'aucune erreur n'est affichée
  - [ ] Tester avec différents navigateurs

### 9. Rollback Plan
- [ ] **Préparer un plan de rollback**
  - [ ] Savoir comment revenir à la version précédente
  - [ ] Avoir une sauvegarde de la base de données
  - [ ] Documenter les étapes de rollback

## 📋 Commandes Utiles

### Vérifier les migrations
```sql
-- Dans Supabase SQL Editor
SELECT * FROM supabase_migrations.schema_migrations 
ORDER BY version DESC;
```

### Vérifier les politiques RLS
```sql
-- Vérifier les politiques sur portfolios
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual
FROM pg_policies
WHERE tablename = 'portfolios';
```

### Tester la validation
```sql
-- Tester avec un slug invalide (devrait échouer)
INSERT INTO portfolios (user_id, slug, title)
VALUES (auth.uid(), 'INVALID SLUG!', 'Test');
```

## ⚠️ En Cas de Problème

1. **Ne pas déployer** si des erreurs critiques sont détectées
2. **Consulter** `SECURITY_AUDIT.md` pour plus de détails
3. **Tester** en environnement de staging avant la production
4. **Documenter** tous les problèmes rencontrés

## ✅ Signature

Une fois toutes les cases cochées, l'application est prête pour le déploiement.

**Date**: _______________  
**Signé par**: _______________  
**Version déployée**: _______________

---

**Note**: Cette checklist doit être complétée avant chaque déploiement en production.

