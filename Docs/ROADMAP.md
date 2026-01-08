# 🗺️ Roadmap - Architecture Service Layer

**Projet** : Refactorisation Dashboard SnapFolioo  
**Date de début** : 2025-02-01  
**Statut actuel** : Phase 1 complète ✅

---

## 📍 Vue d'ensemble

Cette roadmap détaille les phases de migration vers une architecture moderne avec séparation des responsabilités (Service Layer → Hooks → Components).

### Objectifs Globaux

1. **Maintenabilité** : Réduire Dashboard.tsx de 2500 → 500 lignes
2. **Testabilité** : Atteindre 80%+ de couverture de tests
3. **Performance** : Réduire le temps de chargement de 40%
4. **UX** : Workflows métier riches (duplication, publication, archivage)

---

## 🎯 Phase 1 : Foundation (CV Layer) ✅ TERMINÉ

**Durée estimée** : 2-3 jours  
**Statut** : ✅ **100% Complète**  
**Date de fin** : 2025-02-01

### Livrables

- ✅ Types enrichis (`src/types/resume.types.ts`)
  - ResumeStatus, ResumeWithAnalytics, ResumeFilters, ResumePagination
  
- ✅ Service Layer (`src/services/resume.service.ts`)
  - 400+ lignes de logique métier
  - CRUD complet avec validation
  - Gestion des quotas (50 CVs max)
  - Workflows (duplication, publication, archivage)
  - Statistiques utilisateur
  
- ✅ Hooks React (`src/hooks/`)
  - `useResumes.ts` : Hook principal avec actions
  - `useDashboardStats.ts` : Statistiques globales
  
- ✅ Composants UI (`src/components/dashboard/`)
  - `DashboardStats.tsx` : Cartes KPI
  - `RecentActivity.tsx` : Timeline d'activité
  - `QuickActions.tsx` : Actions rapides
  
- ✅ Migration SQL (`supabase/migrations/20250201000000_add_resume_workflow_columns.sql`)
  - Colonnes : status, version, analytics, timestamps
  - Contraintes et validations
  - Triggers pour automation
  - Fonctions pour compteurs
  
- ✅ Documentation complète
  - `IMPLEMENTATION_GUIDE.md`
  - `REFACTORING_SUMMARY.md`
  - `MIGRATION_GUIDE.md`
  - `ROADMAP.md` (ce fichier)
  
- ✅ Tests squelettes (`src/services/__tests__/resume.service.test.ts`)

### Métriques

- **Fichiers créés** : 13
- **Lignes de code** : ~1800
- **Erreurs TypeScript** : 0
- **Tests** : Squelettes prêts

---

## 🔄 Phase 2 : Integration & Testing (1-2 semaines)

**Durée estimée** : 1-2 semaines  
**Statut** : 🟡 **Prêt à démarrer**

### 2.1 Migration SQL en Production

**Priorité** : 🔴 **HAUTE** - Critique pour faire fonctionner les nouveaux composants

#### Actions

1. **Backup de la BDD**
   - Via Supabase Dashboard → Database → Backups
   - Télécharger une copie locale

2. **Appliquer la migration**
   - Suivre `Docs/MIGRATION_GUIDE.md`
   - Via Supabase Dashboard (méthode recommandée)

3. **Vérifications**
   - Colonnes créées (7)
   - Contraintes actives (1)
   - Index créés (4)
   - Triggers actifs (1)
   - Fonctions créées (3)

4. **Tests manuels**
   - Créer un CV → vérifier status='draft'
   - Publier → vérifier published_at
   - Archiver → vérifier archived_at
   - Incrémenter vues/téléchargements

**Temps estimé** : 1-2 heures  
**Risque** : Faible (migration non-destructive)

---

### 2.2 Intégration Dashboard

**Priorité** : 🟡 **MOYENNE** - Amélioration progressive

#### Phase 2.2.1 : Intégration cosmétique (Non-breaking)

**Actions** :

1. ✅ Ajouter `useDashboardStats()` dans Dashboard.tsx (déjà fait)
2. ✅ Afficher `<DashboardStatsComponent />` en haut (déjà fait)
3. ✅ Ajouter `<QuickActions />` (déjà fait)
4. ✅ Ajouter `<RecentActivityComponent />` (déjà fait)

**Status** : ✅ **TERMINÉ**

#### Phase 2.2.2 : Migration fonctionnelle (Breaking changes)

**Actions** :

1. **Remplacer loadResumes() par useResumes()**
   ```typescript
   // Avant
   const loadResumes = useCallback(async () => { /* ... */ }, []);
   
   // Après
   const { resumes, loading, actions } = useResumes(user?.id);
   ```

2. **Migrer les actions de création**
   ```typescript
   // Avant
   const createResume = () => { /* logique complexe */ };
   
   // Après
   const createResume = () => actions.create({ title: 'Mon CV' });
   ```

3. **Simplifier la gestion d'état**
   - Supprimer states locaux redondants
   - Utiliser `actions` du hook

**Temps estimé** : 2-3 jours  
**Risque** : Moyen (nécessite tests approfondis)

---

### 2.3 Tests Unitaires

**Priorité** : 🟢 **NORMALE** - Qualité long terme

#### Configuration

1. **Installer Vitest** (si pas déjà fait)
   ```bash
   npm install -D vitest @vitest/ui
   ```

2. **Configurer vitest.config.ts**
   ```typescript
   import { defineConfig } from 'vitest/config';
   
   export default defineConfig({
     test: {
       environment: 'jsdom',
       coverage: {
         reporter: ['text', 'json', 'html'],
       },
     },
   });
   ```

#### Tests à implémenter

1. **ResumeService** (`src/services/__tests__/resume.service.test.ts`)
   - getUserResumes avec filtres
   - createResume avec quota
   - duplicateResume
   - changeStatus (workflow)
   - getUserStats
   - Gestion d'erreurs

2. **Hooks** (`src/hooks/__tests__/`)
   - useResumes : actions, pagination, filtres
   - useDashboardStats : aggregation

3. **Composants** (`src/components/dashboard/__tests__/`)
   - DashboardStats : affichage données
   - RecentActivity : formatage dates
   - QuickActions : callbacks

**Objectif de couverture** : 80%+  
**Temps estimé** : 3-4 jours

---

### 2.4 Tests E2E (Playwright)

**Priorité** : 🟢 **NORMALE**

#### Scénarios

1. **Workflow complet CV**
   - Login
   - Créer CV
   - Éditer CV
   - Publier CV
   - Dupliquer CV
   - Archiver CV

2. **Quota enforcement**
   - Créer 50 CVs
   - Tenter le 51e → erreur

3. **Analytics**
   - Publier CV
   - Voir CV → vues +1
   - Télécharger CV → downloads +1

**Temps estimé** : 2-3 jours

---

## 🚀 Phase 3 : Extension (Portfolios & Banners) (2-3 semaines)

**Durée estimée** : 2-3 semaines  
**Statut** : ⚪ **À venir**

### 3.1 Portfolio Service Layer

#### Livrables

- [ ] `src/types/portfolio.types.ts`
  - PortfolioStatus, PortfolioWithAnalytics
  - Filtres et pagination

- [ ] `src/services/portfolio.service.ts`
  - Pattern identique à ResumeService
  - Workflows spécifiques aux portfolios

- [ ] `src/hooks/usePortfolios.ts`
  - Hook avec actions

- [ ] Migration SQL pour portfolios
  - Ajouter colonnes workflow

**Temps estimé** : 1 semaine

---

### 3.2 Banner Service Layer

#### Livrables

- [ ] `src/types/banner.types.ts`
- [ ] `src/services/banner.service.ts`
- [ ] `src/hooks/useBanners.ts`
- [ ] Migration SQL pour banners

**Temps estimé** : 1 semaine

---

### 3.3 Refactoring Dashboard complet

**Objectif** : Passer de 2500 → 500 lignes

#### Actions

1. **Extraire logique métier**
   - Tout déplacer vers services
   - Utiliser hooks uniquement

2. **Simplifier composants**
   - Garder seulement UI
   - Pas de logique dans JSX

3. **Optimiser structure**
   - Lazy loading intelligent
   - Code splitting
   - Suspense boundaries

**Temps estimé** : 3-4 jours

---

## 🎨 Phase 4 : Polish & Advanced Features (2-3 semaines)

**Durée estimée** : 2-3 semaines  
**Statut** : ⚪ **À venir**

### 4.1 UI/UX Enhancements

- [ ] Animations fluides (Framer Motion)
- [ ] Skeleton loaders
- [ ] Optimistic UI updates
- [ ] Drag & drop pour réorganisation
- [ ] Filtres avancés (multi-select)
- [ ] Recherche en temps réel

**Temps estimé** : 1 semaine

---

### 4.2 Advanced Workflows

- [ ] **Versioning avancé**
  - Historique des versions
  - Comparaison version A vs B
  - Restauration d'une version

- [ ] **Collaboration**
  - Partage de CVs avec lien
  - Commentaires
  - Permissions (view/edit)

- [ ] **Templates dynamiques**
  - Marketplace de templates
  - Import/export de templates
  - Preview en temps réel

**Temps estimé** : 1-2 semaines

---

### 4.3 Analytics & Reporting

- [ ] Dashboard analytics détaillé
  - Graphiques (Chart.js ou Recharts)
  - Tendances temporelles
  - Comparaisons

- [ ] Export de rapports
  - PDF
  - CSV
  - Excel

**Temps estimé** : 1 semaine

---

## 📊 Phase 5 : Performance & Optimization (1-2 semaines)

**Durée estimée** : 1-2 semaines  
**Statut** : ⚪ **À venir**

### 5.1 Backend Optimizations

- [ ] **Cache stratégique**
  - Redis pour stats (si dispo)
  - React Query pour cache frontend
  - Stale-While-Revalidate

- [ ] **Query optimizations**
  - Analyse des slow queries
  - Index supplémentaires si nécessaire
  - Dénormalisation partielle

- [ ] **Pagination intelligente**
  - Cursor-based pagination
  - Infinite scroll
  - Prefetching

**Temps estimé** : 1 semaine

---

### 5.2 Frontend Optimizations

- [ ] **Code splitting**
  - Route-based splitting
  - Component-based splitting
  - Dynamic imports

- [ ] **Bundle size**
  - Tree shaking
  - Élimination de dépendances inutiles
  - Compression (Gzip, Brotli)

- [ ] **Performance monitoring**
  - Web Vitals tracking
  - Error monitoring (Sentry)
  - Analytics (Plausible ou alternatives)

**Temps estimé** : 1 semaine

---

## 🧪 Phase 6 : Testing & Documentation (1 semaine)

**Durée estimée** : 1 semaine  
**Statut** : ⚪ **À venir**

### 6.1 Test Coverage

**Objectifs** :
- Unit tests : 80%+ coverage
- Integration tests : 60%+ coverage
- E2E tests : Scénarios critiques couverts

### 6.2 Documentation

- [ ] **User Guide**
  - Comment utiliser les nouveaux workflows
  - Screenshots et vidéos

- [ ] **Developer Guide**
  - Architecture détaillée
  - Patterns et best practices
  - Contribution guidelines

- [ ] **API Documentation**
  - Services
  - Hooks
  - Types

**Temps estimé** : 1 semaine

---

## 📈 Métriques de Succès

### Performance

| Métrique | Avant | Objectif | Actuel |
|----------|-------|----------|--------|
| Dashboard Load Time | 2.5s | 1.5s | À mesurer |
| Time to Interactive | 3.2s | 2.0s | À mesurer |
| Bundle Size | 850KB | 600KB | À mesurer |
| Lighthouse Score | 75 | 90+ | À mesurer |

### Code Quality

| Métrique | Avant | Objectif | Actuel |
|----------|-------|----------|--------|
| Dashboard LOC | 2519 | 500 | 2550 (temporaire) |
| Test Coverage | 0% | 80% | 0% (tests prêts) |
| TypeScript Errors | 15+ | 0 | 0 ✅ |
| ESLint Warnings | 50+ | 10 | À mesurer |

### UX

| Métrique | Avant | Objectif | Actuel |
|----------|-------|----------|--------|
| Workflows disponibles | 2 | 10+ | 6 ✅ |
| Actions par page | 3 | 1-2 | À mesurer |
| User satisfaction | ? | 90%+ | À mesurer |

---

## ⏱️ Timeline Globale

```
Phase 1: Foundation (CV) ........................... ✅ 2025-02-01 (Terminé)
Phase 2: Integration & Testing ..................... 🟡 2025-02-02 → 2025-02-15
  ├─ 2.1 Migration SQL ............................ 🔴 2025-02-02 (1 jour)
  ├─ 2.2 Dashboard Integration .................... 🟡 2025-02-03 → 2025-02-07
  ├─ 2.3 Unit Tests ............................... 🟢 2025-02-08 → 2025-02-12
  └─ 2.4 E2E Tests ................................ 🟢 2025-02-13 → 2025-02-15
Phase 3: Extension (Portfolio & Banner) ............ ⚪ 2025-02-16 → 2025-03-07
Phase 4: Polish & Advanced Features ............... ⚪ 2025-03-08 → 2025-03-28
Phase 5: Performance & Optimization ............... ⚪ 2025-03-29 → 2025-04-11
Phase 6: Testing & Documentation .................. ⚪ 2025-04-12 → 2025-04-18
────────────────────────────────────────────────────────────────────────────
Release 2.0 ........................................ 🎉 2025-04-19
```

**Durée totale estimée** : 10-11 semaines (2.5 mois)

---

## 🚦 Prochaines Actions Immédiates

### Cette Semaine (2025-02-01 → 2025-02-07)

1. **Vendredi 2025-02-01** (Aujourd'hui)
   - [x] Terminer Phase 1 ✅
   - [x] Créer documentation complète ✅
   - [ ] Review de code avec l'équipe

2. **Lundi 2025-02-04**
   - [ ] **CRITIQUE** : Appliquer migration SQL en production
   - [ ] Vérifier que tout fonctionne
   - [ ] Tester nouveaux composants

3. **Mardi-Mercredi 2025-02-05-06**
   - [ ] Intégrer `useResumes()` dans Dashboard
   - [ ] Simplifier logique de création
   - [ ] Tests manuels approfondis

4. **Jeudi-Vendredi 2025-02-07-08**
   - [ ] Commencer tests unitaires
   - [ ] Configurer Vitest
   - [ ] Tests ResumeService

---

## 📞 Support & Communication

### Équipe

- **Lead Dev** : À définir
- **Backend** : À définir
- **Frontend** : À définir
- **QA** : À définir

### Outils

- **Gestion de projet** : GitHub Projects / Jira
- **Communication** : Slack / Discord
- **Documentation** : GitHub Wiki / Notion
- **CI/CD** : GitHub Actions / Vercel

### Meetings

- **Daily Standup** : 9h30 (15min)
- **Weekly Review** : Vendredi 16h (1h)
- **Sprint Planning** : Tous les 2 semaines

---

## 🎯 Conclusion

Cette roadmap fournit un plan clair et actionnable pour moderniser l'architecture de SnapFolioo. La Phase 1 est terminée avec succès, établissant les fondations solides pour les phases suivantes.

**Prochaine étape critique** : Appliquer la migration SQL en production (Phase 2.1).

---

**Créé le** : 2025-02-01  
**Dernière mise à jour** : 2025-02-01  
**Version** : 1.0.0
