# Guide de Test Responsivité - SnapFolioo Dashboard

## Table des Matières
1. [Tests par Taille d'Écran](#tests-par-taille-décran)
2. [Checklist de Validation](#checklist-de-validation)
3. [Screenshots à Prendre](#screenshots-à-prendre)
4. [Tests Fonctionnels](#tests-fonctionnels)
5. [Tests Accessibilité](#tests-accessibilité)

---

## Tests par Taille d'Écran

### 1. Mobile Small (320px - 480px)

#### 320px - iPhone SE, Galaxy Fold
```bash
# Chrome DevTools
- Ouvrir DevTools (F12)
- Cliquer sur Toggle Device Toolbar (Ctrl+Shift+M)
- Sélectionner "Responsive"
- Définir : 320 x 568
```

**Checklist 320px :**
- [ ] Sidebar mobile s'ouvre en overlay
- [ ] Sidebar largeur max 272px (85% de 320px)
- [ ] Overlay visible (48px = 15%)
- [ ] Bouton X fermeture visible et cliquable (40x40px)
- [ ] Logo + texte "SnapFolioo" lisible
- [ ] Boutons navigation full-width (Accueil, Nouveau, Settings, Logout)
- [ ] Pas de scroll horizontal
- [ ] Header : Toggle button 44px minimum
- [ ] Titre "Mes Portfolios" lisible (30px)
- [ ] Sous-titre lisible (14px)
- [ ] Barre de recherche full-width
- [ ] Bouton "Nouveau Portfolio" 44px height
- [ ] Filtres stack vertical (2 selects)
- [ ] Chaque select 44px height
- [ ] Grid portfolio: 1 colonne
- [ ] Card height 48px (image)
- [ ] Card padding 16px
- [ ] Titre portfolio lisible (16px)
- [ ] Bouton "Éditer" full-width (2 colonnes)
- [ ] Boutons secondaires grid 2x3 (44x44px chacun)
- [ ] Pagination stack vertical
- [ ] Boutons Previous/Next full-width
- [ ] Numéros pages 44x44px
- [ ] Pas de texte coupé

#### 375px - iPhone X/11/12/13
```bash
# Dimensions : 375 x 812
```

**Checklist 375px :**
- [ ] Sidebar 319px max (85%)
- [ ] Overlay 56px (15%)
- [ ] Même checklist que 320px
- [ ] Meilleur espacement (plus de room)
- [ ] Cards légèrement plus grandes

#### 414px - iPhone Pro Max
```bash
# Dimensions : 414 x 896
```

**Checklist 414px :**
- [ ] Sidebar 352px max (85%)
- [ ] Overlay 62px (15%)
- [ ] Plus d'espace pour le contenu
- [ ] Cards images 52px height
- [ ] Typography plus confortable

### 2. Mobile Large / Tablet Portrait (481px - 768px)

#### 640px - Breakpoint SM (Tailwind)
```bash
# Dimensions : 640 x 1136
```

**Checklist 640px :**
- [ ] Sidebar toujours overlay sur mobile/tablet
- [ ] Filtres passent en horizontal (flex-row)
- [ ] Grid portfolio: **2 colonnes**
- [ ] Gap entre cards 20px
- [ ] Card image height 52px
- [ ] Typography augmente (text-sm → text-base)
- [ ] Pagination horizontal
- [ ] Boutons Previous/Next inline

#### 768px - iPad Portrait
```bash
# Dimensions : 768 x 1024
```

**Checklist 768px :**
- [ ] Grid portfolio: 2 colonnes bien espacées
- [ ] Cards plus grandes (gap 20px)
- [ ] Typography confortable (text-base)
- [ ] Filtres côte à côte avec max-width
- [ ] Hero title 48px (text-5xl md:)

### 3. Tablet Landscape / Laptop (769px - 1024px)

#### 1024px - Breakpoint LG (Tailwind)
```bash
# Dimensions : 1024 x 768 (landscape) / 1024 x 1366 (iPad Pro)
```

**Checklist 1024px :**
- [ ] **Sidebar devient permanente (visible desktop)**
- [ ] Sidebar expanded par défaut (288px)
- [ ] Content area margin-left 288px
- [ ] Toggle collapse/expand visible (top-right sidebar)
- [ ] Grid portfolio: **3 colonnes** (sidebar expanded)
- [ ] Gap cards 24px
- [ ] Card image height 56px
- [ ] Typography desktop (text-lg)
- [ ] Hero title 60px (text-6xl)
- [ ] Overlay mobile DISPARU (lg:hidden)
- [ ] Toggle mobile button DISPARU (lg:hidden)

### 4. Desktop (1025px - 1440px)

#### 1280px - Breakpoint XL (Tailwind)
```bash
# Dimensions : 1280 x 720 / 1280 x 800
```

**Checklist 1280px (Sidebar Expanded) :**
- [ ] Sidebar 288px fixe
- [ ] Content area width: 992px (1280 - 288)
- [ ] Grid portfolio: **3 colonnes**
- [ ] Max cards par ligne: 3
- [ ] Cards bien proportionnées
- [ ] Pas d'espace vide excessif
- [ ] Tout le contenu visible sans scroll horizontal

**Checklist 1280px (Sidebar Collapsed) :**
- [ ] Sidebar 80px fixe
- [ ] Content area width: 1200px (1280 - 80)
- [ ] Grid portfolio: **4 colonnes** ✓
- [ ] Max cards par ligne: 4
- [ ] Utilisation optimale de l'espace
- [ ] Cards légèrement plus petites mais bien lisibles

#### 1440px - MacBook Pro 14"
```bash
# Dimensions : 1440 x 900
```

**Checklist 1440px (Sidebar Expanded) :**
- [ ] Sidebar 288px
- [ ] Content area: 1152px
- [ ] Grid: 3 colonnes (confortable)
- [ ] Cards images 56px
- [ ] Espacement généreux

**Checklist 1440px (Sidebar Collapsed) :**
- [ ] Sidebar 80px
- [ ] Content area: 1360px
- [ ] Grid: **4 colonnes**
- [ ] Max-width container 1280px (7xl)
- [ ] Cards bien espacées

### 5. Desktop Large (1441px+)

#### 1920px - Full HD
```bash
# Dimensions : 1920 x 1080
```

**Checklist 1920px (Sidebar Expanded) :**
- [ ] Sidebar 288px
- [ ] Content area: 1632px
- [ ] Max-width container: 1280px (centré)
- [ ] Grid: 3 colonnes dans container
- [ ] Cards grandes et confortables
- [ ] Espacement généreux (gap 24px)

**Checklist 1920px (Sidebar Collapsed) :**
- [ ] Sidebar 80px
- [ ] Content area: 1840px
- [ ] Max-width container: 1280px (centré)
- [ ] Grid: **4 colonnes** dans container
- [ ] Utilisation optimale de l'espace

#### 2560px - 4K / iMac 27"
```bash
# Dimensions : 2560 x 1440
```

**Checklist 2560px :**
- [ ] Container max-width 1280px (centré)
- [ ] Pas de scaling excessif
- [ ] Typography lisible
- [ ] Images de qualité
- [ ] Pas d'espace vide excessif

---

## Checklist de Validation Détaillée

### A. Sidebar Mobile

**État : Fermée (par défaut)**
- [ ] Sidebar hors écran (translate-x-[-100%])
- [ ] Overlay invisible (opacity-0)
- [ ] Toggle button visible (hamburger icon)
- [ ] Pas d'impact sur contenu principal

**État : Ouverte (après clic toggle)**
- [ ] Sidebar slide-in depuis la gauche (300ms)
- [ ] Largeur max 85vw (max-width 320px sur sm:)
- [ ] Overlay visible (opacity-100, bg-black/50)
- [ ] Bouton X fermeture top-left (40x40px)
- [ ] Logo + texte visible
- [ ] Boutons navigation visibles et cliquables
- [ ] Scroll vertical si nécessaire
- [ ] Pas de scroll horizontal
- [ ] Z-index correct (sidebar: 998, overlay: 999)

**Fermeture Sidebar :**
- [ ] Clic sur bouton X
- [ ] Clic sur overlay (en dehors sidebar)
- [ ] Clic sur lien navigation
- [ ] Animation slide-out fluide (300ms)

### B. Sidebar Desktop

**État : Expanded (défaut)**
- [ ] Largeur fixe 288px (w-72)
- [ ] Toujours visible (translate-x-0)
- [ ] Border-right visible
- [ ] Toggle collapse/expand visible (top-right)
- [ ] Logo + texte visible
- [ ] Labels boutons visibles ("Accueil", etc.)
- [ ] Tooltips CACHÉS (pas nécessaires)

**État : Collapsed (après toggle)**
- [ ] Largeur fixe 80px (w-20)
- [ ] Icons seules visibles (centrées)
- [ ] Labels CACHÉS
- [ ] Tooltips visibles au hover (left side)
- [ ] Logo seule (icon) visible
- [ ] Transition fluide 300ms
- [ ] Content area s'adapte (ml-20 au lieu de ml-72)

**Toggle Collapse/Expand :**
- [ ] Bouton visible uniquement desktop (lg:block)
- [ ] Icon change (chevron left ↔ chevron right)
- [ ] Animation rotation icon (transform)
- [ ] État sauvegardé localStorage
- [ ] Pas de layout shift brutal

### C. Grid Portfolio Cards

**Mobile (< 640px) :**
- [ ] 1 colonne (grid-cols-1)
- [ ] Gap 16px (gap-4)
- [ ] Full-width cards
- [ ] Pas de débordement

**Tablet (640px - 1024px) :**
- [ ] 2 colonnes (grid-cols-2)
- [ ] Gap 20px (gap-5)
- [ ] Cards équilibrées
- [ ] Espacement cohérent

**Desktop Sidebar Expanded (1024px+) :**
- [ ] 3 colonnes (lg:grid-cols-3)
- [ ] Gap 24px (lg:gap-6)
- [ ] Cards proportionnées
- [ ] Pas d'espace vide excessif

**Desktop Sidebar Collapsed (1280px+ XL) :**
- [ ] **4 colonnes** (xl:grid-cols-4 si collapsed)
- [ ] Gap 24px
- [ ] Utilisation optimale espace
- [ ] Cards légèrement plus petites mais lisibles

### D. Cards Portfolio - Détails

**Image :**
- [ ] Height responsive (h-48 sm:h-52 lg:h-56)
- [ ] Gradient overlay visible
- [ ] Image cover sans distorsion
- [ ] Hover scale 1.1 smooth (500ms)
- [ ] Badge "Publié" visible si applicable

**Content :**
- [ ] Padding responsive (p-4 sm:p-5)
- [ ] Titre lisible (text-base sm:text-lg)
- [ ] Slug visible (text-xs)
- [ ] Pas de texte coupé (line-clamp-1)
- [ ] Hover color change (brand-400)

**Boutons :**
- [ ] Éditer : full-width 2 colonnes (col-span-2)
- [ ] Éditer : icon + label visible
- [ ] Éditer : min-height 44px
- [ ] Secondaires : grid 2 colonnes
- [ ] Secondaires : 44x44px minimum chacun
- [ ] Secondaires : icons centrées
- [ ] Secondaires : tooltips au hover
- [ ] Tous : hover scale 1.05
- [ ] Tous : shadow-md → shadow-lg
- [ ] Tous : focus ring visible

### E. Filtres & Recherche

**Barre de Recherche :**
- [ ] Width full (w-full)
- [ ] Height 56px (py-3.5)
- [ ] Icon search left (left-4)
- [ ] Padding left 48px (pl-12)
- [ ] Border-radius 12px (rounded-xl)
- [ ] Focus border-brand-500
- [ ] Placeholder visible

**Filtres :**
- [ ] Stack vertical mobile (flex-col)
- [ ] Horizontal tablet+ (sm:flex-row)
- [ ] Full-width mobile (w-full)
- [ ] Max-width tablet (sm:max-w-xs)
- [ ] Height 44px minimum
- [ ] Icons left aligned
- [ ] Padding généreux
- [ ] Custom arrow select

### F. Pagination

**Layout :**
- [ ] Stack vertical mobile (flex-col)
- [ ] Horizontal desktop (sm:flex-row)
- [ ] Centered alignment
- [ ] Gap responsive (gap-3 sm:gap-2)

**Boutons Previous/Next :**
- [ ] Full-width mobile (w-full sm:w-auto)
- [ ] Min-height 44px
- [ ] Icon + label
- [ ] Disabled state visible
- [ ] Cursor not-allowed si disabled

**Numéros Pages :**
- [ ] Min 44x44px
- [ ] Centered text
- [ ] Active state clair (bg-brand-500)
- [ ] Hover state visible
- [ ] Max 5 boutons (responsive)

### G. Modal Suppression

**Layout :**
- [ ] Centré écran
- [ ] Max-width 448px (max-w-md)
- [ ] Padding responsive (p-5 sm:p-6)
- [ ] Rounded corners 16px
- [ ] Shadow 2xl
- [ ] Overlay bg-black/60

**Content :**
- [ ] Icon trash 56px/64px (responsive)
- [ ] Titre text-lg/xl (responsive)
- [ ] Message text-sm/base (responsive)
- [ ] Margin-bottom responsive

**Boutons :**
- [ ] Stack vertical mobile (flex-col)
- [ ] Horizontal desktop (sm:flex-row)
- [ ] Full-width mobile (flex-1)
- [ ] Min-height 44px
- [ ] Gap 12px
- [ ] Hover effects

### H. Typography Responsive

**Hero Title :**
- [ ] 30px mobile (text-3xl)
- [ ] 36px small (sm:text-4xl)
- [ ] 48px medium (md:text-5xl)
- [ ] 60px large (lg:text-6xl)
- [ ] Line-height tight (leading-tight)
- [ ] Pas de wrap bizarre

**Body Text :**
- [ ] 14px mobile (text-sm)
- [ ] 16px tablet (sm:text-base)
- [ ] 18px desktop (lg:text-lg)
- [ ] Line-height normal (leading-normal)

**Small Text :**
- [ ] 12px (text-xs)
- [ ] Line-height relaxed
- [ ] Color muted (neutral-500)

---

## Screenshots à Prendre

### Format de Nommage
```
snapfolioo-dashboard-[device]-[width]px-[state]-[date].png

Exemples :
- snapfolioo-dashboard-mobile-320px-sidebar-open-2025-12-30.png
- snapfolioo-dashboard-desktop-1440px-sidebar-collapsed-2025-12-30.png
```

### Liste Screenshots Requis

**Mobile :**
1. [ ] 320px - Sidebar fermée
2. [ ] 320px - Sidebar ouverte
3. [ ] 320px - Grid 1 colonne
4. [ ] 375px - Sidebar ouverte (meilleure vue)
5. [ ] 375px - Filtres stack vertical
6. [ ] 375px - Card détail boutons
7. [ ] 414px - Pagination vertical

**Tablet :**
8. [ ] 640px - Grid 2 colonnes
9. [ ] 768px - Filtres horizontal
10. [ ] 768px - Pagination horizontal

**Desktop :**
11. [ ] 1024px - Sidebar expanded (3 colonnes)
12. [ ] 1024px - Sidebar collapsed (4 colonnes)
13. [ ] 1280px - Sidebar expanded (3 colonnes)
14. [ ] 1280px - Sidebar collapsed (4 colonnes)
15. [ ] 1440px - Vue complète
16. [ ] 1920px - Container centré

**Dark Mode :**
17. [ ] Mobile dark (375px)
18. [ ] Desktop dark (1440px)

**States :**
19. [ ] Modal suppression (375px)
20. [ ] Modal suppression (1440px)
21. [ ] Hover state buttons
22. [ ] Focus state inputs

---

## Tests Fonctionnels

### 1. Navigation Sidebar

**Mobile :**
```
✓ Cliquer toggle hamburger → Sidebar s'ouvre
✓ Cliquer overlay → Sidebar se ferme
✓ Cliquer bouton X → Sidebar se ferme
✓ Cliquer "Accueil" → Sidebar se ferme + scroll top
✓ Cliquer "Nouveau Portfolio" → Sidebar se ferme + modal s'ouvre
✓ Cliquer "Paramètres" → Sidebar se ferme + page settings
✓ Cliquer "Déconnexion" → Confirm dialog + déconnexion
```

**Desktop :**
```
✓ Cliquer toggle collapse → Sidebar collapse (80px)
✓ Cliquer toggle expand → Sidebar expand (288px)
✓ Hover icons collapsed → Tooltips apparaissent
✓ État sauvegardé dans localStorage
✓ Grid s'adapte (3 col ↔ 4 col)
✓ Pas de layout shift brutal
```

### 2. Grid & Filtres

**Recherche :**
```
✓ Taper texte → Filtrage en temps réel (debounce 300ms)
✓ Résultats affichés instantanément
✓ Compteur mis à jour ("X portfolios trouvés")
✓ Message si aucun résultat
✓ Clear input → Tous portfolios réaffichés
```

**Filtres :**
```
✓ Sélectionner "Tous" → Tous portfolios
✓ Sélectionner "Publiés" → Seulement publiés
✓ Sélectionner "Brouillons" → Seulement brouillons
✓ Sélectionner "Plus récents" → Tri DESC updated_at
✓ Sélectionner "Plus anciens" → Tri ASC updated_at
✓ Sélectionner "Titre A-Z" → Tri alphabétique
✓ Sélectionner "Titre Z-A" → Tri inverse
```

**Grid Responsive :**
```
✓ Resize 320px → 1 colonne
✓ Resize 640px → 2 colonnes
✓ Resize 1024px → 3 colonnes (sidebar expanded)
✓ Resize 1280px + collapse sidebar → 4 colonnes
✓ Pas de layout shift brutal
✓ Smooth transitions
```

### 3. Actions Portfolio

**Bouton Éditer :**
```
✓ Cliquer → Ouvre éditeur
✓ Portfolio chargé correctement
✓ Retour → Dashboard rechargé
```

**Bouton Analytics :**
```
✓ Cliquer → Affiche analytics
✓ Données chargées
✓ Retour → Dashboard
```

**Bouton Voir (si publié) :**
```
✓ Cliquer → Ouvre portfolio publié
✓ Nouvel onglet
✓ URL correcte
```

**Bouton Télécharger :**
```
✓ Cliquer → Download JSON
✓ Fichier téléchargé
✓ Contenu correct
```

**Bouton Partager :**
```
✓ Cliquer → Lien copié dans clipboard
✓ Toast success affiché
✓ Lien valide
```

**Bouton Supprimer :**
```
✓ Cliquer → Modal confirmation s'ouvre
✓ Cliquer "Annuler" → Modal se ferme
✓ Cliquer "Supprimer" → Portfolio supprimé
✓ Grid mis à jour immédiatement
✓ Toast success affiché
✓ Pas de rechargement brutal
```

### 4. Pagination

**Navigation :**
```
✓ Cliquer "Suivant" → Page suivante
✓ Cliquer "Précédent" → Page précédente
✓ Cliquer numéro → Va à la page
✓ Disabled states corrects
✓ Active state clair
✓ Scroll top automatique
```

---

## Tests Accessibilité

### 1. Keyboard Navigation

**Général :**
```
✓ Tab → Focus se déplace logiquement
✓ Shift+Tab → Focus recule
✓ Enter → Active button/link
✓ Espace → Active button
✓ Esc → Ferme modal/sidebar
✓ Pas de keyboard trap
```

**Sidebar :**
```
✓ Tab → Focus boutons navigation
✓ Enter → Active navigation
✓ Esc → Ferme sidebar (mobile)
```

**Filtres :**
```
✓ Tab → Focus input recherche
✓ Tab → Focus select filtres
✓ Arrows → Change sélection
✓ Enter → Applique filtre
```

**Grid Cards :**
```
✓ Tab → Focus boutons actions
✓ Enter → Execute action
✓ Focus visible (ring)
```

### 2. Screen Reader

**Landmarks :**
```
✓ <aside> avec aria-label="Navigation principale"
✓ <nav> pour header
✓ <main> pour content area (implicite)
```

**Buttons :**
```
✓ aria-label sur tous les icon-only buttons
✓ aria-current="page" sur bouton actif
✓ title attribute pour tooltips
```

**Form Controls :**
```
✓ Labels associés (visually-hidden si nécessaire)
✓ Placeholder descriptif
✓ aria-label sur inputs
```

**Live Regions :**
```
✓ Toast messages avec role="alert"
✓ Loading states annoncés
```

### 3. Contraste & Couleurs

**Light Mode :**
```
✓ Text/Background: >4.5:1 (AA)
✓ Headings/Background: >4.5:1
✓ Buttons/Background: >3:1
✓ Icons/Background: >3:1
```

**Dark Mode :**
```
✓ Text/Background: >4.5:1
✓ Mêmes ratios que light mode
✓ Pas de couleurs inversées problématiques
```

### 4. Touch Targets

**Mesures :**
```
✓ Tous boutons: ≥ 44x44px
✓ Tous inputs: ≥ 44px height
✓ Tous selects: ≥ 44px height
✓ Tous links cliquables: ≥ 44px
```

**Espacement :**
```
✓ Gap entre touch targets: ≥ 8px
✓ Pas de boutons collés
```

---

## Outils de Test

### Browser DevTools
```bash
# Chrome
F12 → Toggle Device Toolbar (Ctrl+Shift+M)
# Resize to specific dimensions
# Test responsive breakpoints

# Accessibility Tab
Elements → Accessibility
# Check ARIA attributes
# Check contrast ratios
# Check keyboard navigation
```

### Extensions Recommandées

1. **axe DevTools** (Accessibility)
   - Scan complet accessibilité
   - Détection automatique problèmes
   - Suggestions corrections

2. **WAVE** (WebAIM)
   - Analyse visuelle accessibilité
   - Contraste couleurs
   - Structure sémantique

3. **Responsive Viewer**
   - Test multiple screens simultanément
   - Screenshots automatiques

4. **Lighthouse** (Chrome built-in)
   - Performance
   - Accessibility
   - Best Practices
   - SEO

### Tests Manuels

**Devices Physiques :**
- [ ] iPhone SE (320px)
- [ ] iPhone 12 Pro (390px)
- [ ] iPad (768px)
- [ ] iPad Pro (1024px)
- [ ] MacBook (1280px)
- [ ] iMac (1920px)

**Browsers :**
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

---

## Rapport de Test Template

```markdown
# Test Report - SnapFolioo Dashboard Responsivité

**Date:** YYYY-MM-DD
**Testeur:** Nom
**Version:** 1.0.0

## Résumé
- Tests réussis: X/Y
- Tests échoués: Z
- Taux de réussite: XX%

## Tests par Catégorie

### 1. Responsivité Mobile
- [x] 320px : Passed
- [x] 375px : Passed
- [ ] 414px : Failed - [Description problème]

### 2. Grid Portfolio
- [x] 1 colonne mobile : Passed
- [x] 2 colonnes tablet : Passed
- [x] 3 colonnes desktop : Passed
- [ ] 4 colonnes collapsed : Failed - [Description]

### 3. Accessibilité
- [x] Keyboard navigation : Passed
- [x] Screen reader : Passed
- [x] Contraste : Passed
- [x] Touch targets : Passed

## Problèmes Identifiés

### Problème 1
- **Severity:** High/Medium/Low
- **Description:** [Détails]
- **Steps to Reproduce:**
  1. [Étape 1]
  2. [Étape 2]
- **Expected:** [Comportement attendu]
- **Actual:** [Comportement actuel]
- **Screenshot:** [Lien]

## Recommandations
1. [Recommandation 1]
2. [Recommandation 2]

## Screenshots
[Inclure tous les screenshots requis]
```

---

## Conclusion

Ce guide de test couvre tous les aspects de la responsivité et de l'accessibilité du Dashboard SnapFolioo. Suivre ces tests garantit :

1. **Responsivité totale** sur toutes les tailles d'écran
2. **Accessibilité WCAG AAA** complète
3. **UX cohérente** sur tous les devices
4. **Performance optimale** sans bugs visuels

**Prochaines étapes :**
1. Exécuter tous les tests listés
2. Prendre tous les screenshots requis
3. Documenter les problèmes identifiés
4. Corriger les bugs
5. Re-tester
6. Valider final

---

**Créé le :** 2025-12-30
**Version :** 1.0.0
**Statut :** Prêt pour test
