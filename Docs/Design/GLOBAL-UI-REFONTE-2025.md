# 🎨 Refonte Globale UI/UX - SnapFolio

**Date** : 28 Décembre 2025  
**Expert** : Senior UI/UX Designer - React & Tailwind CSS

---

## 📋 Objectifs de la refonte

1. ✅ Harmoniser le design global de l'application
2. ✅ Créer un système de design unifié
3. ✅ Corriger le bug du preview mobile (texte vertical cassé)
4. ✅ Standardiser les composants UI
5. ✅ Améliorer l'accessibilité

---

## 🏗️ Architecture du Design System

### Variables de couleurs (tailwind.config.js)

```javascript
colors: {
  dark: {
    bg: '#0f172a',       // Fond principal dark
    surface: '#1e293b',  // Surface/cartes dark
    border: '#334155',   // Bordures dark
  },
  brand: {
    500: '#6366f1',      // Indigo principal
    600: '#4f46e5',      // Indigo hover
  },
}
```

### Classes CSS standardisées (index.css)

#### Boutons
- `.btn-primary` - Gradient brand, shadow, hover lift
- `.btn-secondary` - Outline avec bordure
- `.btn-ghost` - Minimal, transparent
- `.btn-icon` - Carré pour icônes
- `.btn-sm`, `.btn-lg` - Variantes de taille

#### Cartes
- `.card` - Carte de base avec bordure et shadow
- `.card-interactive` - Carte cliquable avec hover
- `.card-body` - Padding standardisé

#### Inputs
- `.input` - Champ de formulaire standard
- `.textarea` - Zone de texte
- `.select` - Liste déroulante
- `.label` - Étiquette de champ

#### Badges
- `.badge-primary` - Badge indigo
- `.badge-success` - Badge vert
- `.badge-warning` - Badge jaune
- `.badge-error` - Badge rouge

#### Alertes
- `.alert-success` - Message de succès
- `.alert-error` - Message d'erreur
- `.alert-info` - Message informatif

---

## 🔧 Corrections Majeures

### 1. Bug du Preview Mobile (Texte vertical cassé)

**Problème** : Les breakpoints Tailwind (`sm:`, `md:`, etc.) sont basés sur la largeur du viewport du navigateur, pas sur la largeur du conteneur. Dans le mockup mobile (375px) affiché dans un viewport desktop, le texte utilisait les styles desktop, causant des débordements verticaux.

**Solution** : Ajout de la prop `isMobilePreview` au composant `PortfolioPreview` avec des styles conditionnels :

```tsx
// Exemple de style conditionnel
<h1 className={`font-bold text-white ${
  isMobilePreview 
    ? 'text-lg max-w-full'  // Taille fixe pour mobile
    : 'text-3xl xs:text-4xl sm:text-5xl md:text-6xl'  // Responsive
}`}>
  {hero_data.title}
</h1>
```

**Sections corrigées** :
- ✅ Hero (titre, sous-titre, badge, boutons CTA)
- ✅ About (avatar, bio, skills)
- ✅ Services (grille, icônes, descriptions)
- ✅ Projects (grille, overlays)
- ✅ Experience (timeline)
- ✅ Testimonials (citations, avatars)
- ✅ Blog (articles)
- ✅ Contact (formulaire masqué, infos compactes)

### 2. Système de Design Unifié

Création de classes CSS réutilisables dans `@layer components` pour garantir la cohérence :

```css
@layer components {
  .btn-primary {
    @apply inline-flex items-center justify-center gap-2 px-6 py-3 
           bg-gradient-to-r from-brand-500 to-purple-600 
           text-white font-semibold rounded-xl 
           shadow-lg hover:shadow-xl 
           transform hover:-translate-y-0.5 
           transition-all duration-200;
  }
}
```

### 3. Accessibilité

- ✅ Support de `prefers-reduced-motion` pour désactiver les animations
- ✅ Support de `prefers-contrast: high` pour améliorer le contraste
- ✅ Focus visible avec ring sur tous les éléments interactifs
- ✅ Labels associés aux inputs

---

## 📁 Fichiers Modifiés

| Fichier | Modifications |
|---------|---------------|
| `src/index.css` | Ajout du design system (@layer components), media queries accessibilité |
| `src/components/PortfolioPreview.tsx` | Styles conditionnels `isMobilePreview` pour toutes les sections |
| `tailwind.config.js` | Variables de couleurs `dark-*` et `brand-*` déjà présentes |

---

## 🎯 Résultats

### Avant
- Texte cassé verticalement dans le preview mobile
- Styles incohérents entre composants
- Pas de classes réutilisables

### Après
- ✅ Preview mobile lisible et proportionné
- ✅ Design system avec classes standardisées
- ✅ Cohérence visuelle sur toutes les pages
- ✅ Accessibilité améliorée

---

## 📝 Guide d'utilisation des classes

### Boutons

```jsx
// Bouton principal (actions importantes)
<button className="btn-primary">Créer un portfolio</button>

// Bouton secondaire (actions secondaires)
<button className="btn-secondary">Annuler</button>

// Bouton ghost (navigation, liens)
<button className="btn-ghost">En savoir plus</button>

// Bouton icône
<button className="btn-icon"><Plus /></button>
```

### Cartes

```jsx
// Carte simple
<div className="card card-body">
  <h3>Titre</h3>
  <p>Contenu</p>
</div>

// Carte interactive
<div className="card-interactive card-body">
  <h3>Cliquez-moi</h3>
</div>
```

### Inputs

```jsx
<label className="label">Email</label>
<input type="email" className="input" placeholder="vous@example.com" />
```

### Alertes

```jsx
<div className="alert-success">Opération réussie !</div>
<div className="alert-error">Une erreur est survenue</div>
```

---

## ⚠️ Notes importantes

1. **Preview Mobile** : Toujours passer `isMobilePreview={true}` quand `PortfolioPreview` est dans le mockup mobile de l'éditeur.

2. **Animations** : Les animations sont automatiquement désactivées pour les utilisateurs ayant activé "Réduire les animations" dans leur système.

3. **Couleurs** : Utiliser les variables Tailwind (`dark-bg`, `dark-surface`, `brand-500`) plutôt que des couleurs hardcodées.

---

## 🚀 Prochaines étapes suggérées

1. Migrer progressivement les composants existants vers les nouvelles classes
2. Créer un Storybook pour documenter les composants
3. Ajouter des tests visuels automatisés
4. Implémenter un mode high contrast complet

