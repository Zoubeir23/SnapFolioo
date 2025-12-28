# 📱 Plan d'Amélioration du Preview Mobile

**Date**: 17 Décembre 2025

## 🔍 Problèmes Identifiés

### 1. **Texte trop grand et coupé**
- Le titre hero utilise des classes responsive (`text-3xl` à `text-7xl`) qui s'adaptent à la taille de l'écran réel
- Dans le mockup mobile (395px), le texte est trop grand et se coupe
- Les breakpoints Tailwind ne correspondent pas à la largeur du mockup

### 2. **Overflow et scroll**
- Le conteneur de scroll peut avoir des problèmes d'affichage
- La hauteur calculée (`calc(100% - 2.5rem)`) peut être incorrecte
- Le texte peut déborder du conteneur

### 3. **Espacements inadaptés**
- Les espacements (`space-y-6`, `px-4`) sont conçus pour de vrais écrans mobiles
- Dans le mockup, ces espacements sont trop grands

### 4. **Responsive breakpoints**
- Les classes `xs:`, `sm:`, `md:`, `lg:` ne fonctionnent pas correctement dans un conteneur fixe
- Le mockup a une largeur fixe de 395px, mais les breakpoints Tailwind sont:
  - `xs`: 475px
  - `sm`: 640px
  - `md`: 768px
  - `lg`: 1024px

## ✅ Solutions Proposées

### Solution 1: Wrapper avec classes CSS personnalisées
Créer un wrapper qui force les styles mobile pour le preview dans l'éditeur.

**Avantages:**
- Pas de modification du composant PortfolioPreview
- Contrôle total sur l'affichage dans l'éditeur
- Ne casse pas l'affichage réel du portfolio

**Implémentation:**
```tsx
<div className="mobile-preview-wrapper">
  <PortfolioPreview portfolio={data} />
</div>
```

Avec CSS:
```css
.mobile-preview-wrapper {
  max-width: 375px; /* Largeur iPhone standard */
}

.mobile-preview-wrapper h1 {
  font-size: 1.875rem; /* text-3xl */
  line-height: 2.25rem;
}

.mobile-preview-wrapper p {
  font-size: 1rem; /* text-base */
}
```

### Solution 2: Props pour forcer le mode mobile
Ajouter une prop `isMobilePreview` au composant PortfolioPreview.

**Avantages:**
- Contrôle précis du rendu
- Pas besoin de CSS externe
- Plus maintenable

**Implémentation:**
```tsx
<PortfolioPreview
  portfolio={data}
  isMobilePreview={true}
  mobileWidth={375}
/>
```

### Solution 3: Composant wrapper dédié
Créer un composant `MobilePortfolioPreview` qui wrap PortfolioPreview avec des styles spécifiques.

**Avantages:**
- Séparation claire des responsabilités
- Réutilisable
- Facile à tester

## 🎯 Plan d'Implémentation Choisi

**Solution hybride**: Utiliser une combinaison de Solution 1 et 2
1. Ajouter une prop `isMobilePreview` à PortfolioPreview
2. Utiliser des classes CSS conditionnelles basées sur cette prop
3. Ajuster les tailles de police et espacements pour le mode preview
4. Améliorer le conteneur de scroll

### Étapes Détaillées

#### Étape 1: Modifier PortfolioPreview
- Ajouter prop `isMobilePreview?: boolean`
- Ajouter prop `containerWidth?: number`
- Conditionner les classes responsive basées sur ces props

#### Étape 2: Ajuster les tailles de police
- Pour `isMobilePreview`, utiliser des tailles fixes au lieu de responsive
- Titre: `text-2xl` ou `text-3xl` max
- Sous-titre: `text-sm` ou `text-base`
- Espacements réduits

#### Étape 3: Améliorer le conteneur
- Corriger la hauteur du conteneur de scroll
- Ajouter `overflow-x-hidden` pour éviter le débordement horizontal
- Ajuster les paddings

#### Étape 4: Optimiser les espacements
- Réduire `space-y-6` à `space-y-4` en mode preview
- Réduire les paddings horizontaux
- Ajuster les marges

#### Étape 5: Tester
- Vérifier l'affichage dans le navigateur
- Tester avec différents contenus (titres courts/longs)
- Vérifier le scroll
- Tester le dark mode

## 📝 Modifications de Code

### Fichiers à Modifier

1. **`src/components/PortfolioPreview.tsx`**
   - Ajouter props `isMobilePreview` et `containerWidth`
   - Conditionner les classes CSS
   - Ajuster les tailles de police

2. **`src/components/EditorStudio.tsx`**
   - Passer `isMobilePreview={true}` au PortfolioPreview
   - Passer `containerWidth={375}` (ou la largeur réelle du mockup)
   - Améliorer le conteneur de scroll

## 🧪 Tests à Effectuer

1. **Affichage du texte**
   - [ ] Titre long s'affiche correctement sans coupure
   - [ ] Sous-titre long s'affiche correctement
   - [ ] Texte ne déborde pas horizontalement

2. **Scroll**
   - [ ] Scroll vertical fonctionne
   - [ ] Pas de scroll horizontal
   - [ ] Contenu complet accessible

3. **Responsive**
   - [ ] Affichage correct dans le mockup 395px
   - [ ] Pas d'impact sur l'affichage réel du portfolio

4. **Dark mode**
   - [ ] Affichage correct en dark mode
   - [ ] Contrastes suffisants

## 📊 Métriques de Succès

- ✅ Texte lisible et complet dans le mockup
- ✅ Pas de débordement horizontal
- ✅ Scroll fluide
- ✅ Performance maintenue
- ✅ Pas de régression sur l'affichage réel

---

**Status**: 📋 Plan créé - Prêt pour implémentation

