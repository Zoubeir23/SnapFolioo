# 🏗️ Analyse Architecture - Dashboard & Mes CV

**Date**: 2026-01-07  
**Version**: 1.0  
**Statut**: Analyse initiale

---

## 📊 Vue d'ensemble

L'application Snapfolioo gère 3 types de contenus:
1. **Portfolios** - Sites web complets
2. **Résumés (CV)** - Documents professionnels
3. **Bannières** - Bannières LinkedIn

### État actuel

```
src/
├── components/
│   ├── dashboard/
│   │   └── Dashboard.tsx (1500+ lignes ⚠️)
│   ├── resume/
│   │   ├── ResumeEditor.tsx
│   │   └── ResumeDashboard.tsx (simple UI)
│   └── banner_new/
│       └── BannerEditor.tsx
└── lib/
    └── supabase.ts (types + client)
```

---

## 🔴 PROBLÈMES IDENTIFIÉS

### 1. **God Component** - Dashboard.tsx

**Problème**: Le Dashboard fait TOUT
- ❌ 60+ états locaux
- ❌ Logique CRUD inline (portfolios, CV, bannières)
- ❌ Gestion UI + logique métier mélangées
- ❌ 1500+ lignes dans un seul fichier
- ❌ Pas de séparation des responsabilités

**Impact**:
- Difficile à maintenir
- Tests impossibles
- Bugs fréquents
- Performance impactée (re-renders inutiles)

```typescript
// ❌ ACTUEL - Tout dans Dashboard.tsx
const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
const [resumes, setResumes] = useState<Resume[]>([]);
const [banners, setBanners] = useState<Banner[]>([]);
const [loading, setLoading] = useState(true);
const [selectedPortfolio, setSelectedPortfolio] = useState<Portfolio | null>(null);
const [showEditor, setShowEditor] = useState(false);
const [showResumeEditor, setShowResumeEditor] = useState(false);
// ... 50+ autres états
```

### 2. **Logique métier absente** - CV sans états/statuts

**Problème**: Pas de gestion de cycle de vie
- ❌ Pas de statuts (brouillon, publié, archivé)
- ❌ Pas de versioning
- ❌ Pas de validation métier
- ❌ Pas de logique de duplication
- ❌ Suppression sans confirmation/soft delete

**Impact**:
- Utilisateur peut perdre son travail
- Pas de traçabilité
- UX confuse (quand est-ce qu'un CV est "prêt"?)

```typescript
// ❌ ACTUEL - Interface trop simple
export interface Resume {
  id: string;
  user_id: string;
  title: string;
  // ... champs de contenu
  created_at: string;
  updated_at: string;
  // ❌ Manque: status, is_published, is_template, version, etc.
}
```

### 3. **Pas de couche Service**

**Problème**: Logique CRUD couplée au composant
- ❌ Requêtes Supabase directes dans les composants
- ❌ Pas de cache
- ❌ Pas de retry logic
- ❌ Gestion d'erreur incohérente
- ❌ Code dupliqué (loadPortfolios vs loadResumes vs loadBanners)

```typescript
// ❌ ACTUEL - Dans Dashboard.tsx
const loadResumes = useCallback(async () => {
  const { data, error } = await supabase
    .from('resumes')
    .select('*')
    .eq('user_id', userId)
    .order('updated_at', { ascending: false });
  
  if (error) throw error;
  setResumes(data || []);
}, []);
```

### 4. **Dashboard surchargé**

**Problème**: Trop de responsabilités
- ❌ Gère 3 types de contenu simultanément
- ❌ Navigation complexe (tabs + modals + editors)
- ❌ KPIs manquants (stats, activité récente)
- ❌ Actions rapides limitées

**UX Problems**:
- Utilisateur perdu (où créer quoi?)
- Pas de vue d'ensemble de l'activité
- Pas de raccourcis/actions rapides
- Recherche/tri basiques

### 5. **ResumeDashboard sous-exploité**

**Problème**: Simple wrapper de UI
- ✅ Bonne séparation UI (Grid, Card)
- ❌ Mais pas de logique métier
- ❌ Pas de filtres avancés
- ❌ Pas de vues alternatives (liste/grille)
- ❌ Pas de tri/pagination

### 6. **Pas de validation métier**

**Problème**: Aucune règle métier appliquée
- ❌ Titre vide accepté
- ❌ Données incomplètes sauvegardées
- ❌ Pas de limite (utilisateur peut créer 1000 CV)
- ❌ Pas de quotas/permissions

---

## 📈 MÉTRIQUES ACTUELLES

| Métrique | Valeur | Status |
|----------|---------|---------|
| Lignes Dashboard.tsx | ~1500+ | 🔴 Critique |
| États locaux | 60+ | 🔴 Trop |
| Couches services | 0 | 🔴 Manquant |
| Tests unitaires | 0 | 🔴 Aucun |
| Validation métier | Minimale | 🟡 Insuffisant |
| Gestion erreurs | Incohérente | 🟡 À améliorer |

---

## 🎯 OBJECTIFS D'AMÉLIORATION

### Court terme (Semaine 1-2)
1. ✅ Créer couche Services (ResumeService, etc.)
2. ✅ Extraire logique CRUD du Dashboard
3. ✅ Ajouter états/statuts aux CV
4. ✅ Améliorer gestion erreurs

### Moyen terme (Semaine 3-4)
5. ✅ Refactorer Dashboard (composants plus petits)
6. ✅ Implémenter validation métier
7. ✅ Ajouter KPIs et stats
8. ✅ Tests unitaires critiques

### Long terme (Mois 2+)
9. ✅ Cache et optimisation
10. ✅ Versioning des CV
11. ✅ Templates partagés
12. ✅ Collaboration temps réel

---

## 💡 PRINCIPES DIRECTEURS

### 1. **Separation of Concerns**
- UI ≠ Logique métier ≠ Accès données
- 1 composant = 1 responsabilité

### 2. **Single Source of Truth**
- State centralisé (Context ou Store)
- Pas de duplication d'état

### 3. **Fail Fast, Recover Gracefully**
- Validation au plus tôt
- Erreurs explicites
- UX de récupération

### 4. **Progressive Enhancement**
- Features essentielles d'abord
- Optimisations ensuite
- Pas de sur-ingénierie

---

**Prochaine étape**: Voir `ARCHITECTURE_IMPROVED.md` pour les solutions proposées.
