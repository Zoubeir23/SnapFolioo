# 📱 Amélioration du Preview iPhone pour les Templates

## 🎯 Objectif

Améliorer le design du preview iPhone dans `TemplateSelector` pour afficher les templates dans un mockup iPhone réaliste et attrayant, similaire à celui utilisé dans `EditorStudio`.

## 📋 Plan d'Implémentation

### 1. Créer le Composant `iPhoneTemplatePreview`
- **Fichier**: `src/components/iPhoneTemplatePreview.tsx`
- **Fonctionnalités**:
  - Mockup iPhone avec encoche (notch)
  - Bordures arrondies réalistes
  - Ombres et reflets métalliques
  - Dimensions adaptées pour les templates (plus compact)
  - Support du mode sombre

### 2. Intégrer dans `TemplateSelector`
- Remplacer l'image thumbnail simple par le composant `iPhoneTemplatePreview`
- Afficher le portfolio dans le mockup iPhone
- Conserver les animations hover existantes

### 3. Améliorations de Design
- **Encoche**: Design moderne type iPhone 14 Pro
- **Bordures**: Arrondies avec effet 3D
- **Ombres**: Ombres portées réalistes
- **Reflets**: Reflets métalliques subtils
- **Boutons latéraux**: Simulation des boutons physiques

### 4. Responsive Design
- Adapté pour mobile, tablette et desktop
- Dimensions proportionnelles
- Scroll optimisé

## 🎨 Spécifications de Design

### Dimensions
- **Largeur**: ~280px (compact pour les cartes)
- **Hauteur**: ~580px (ratio iPhone)
- **Padding**: 12px autour de l'écran

### Couleurs
- **Châssis**: Gradient slate-800 à slate-950
- **Écran**: Blanc (mode clair) / Slate-800 (mode sombre)
- **Encoche**: Slate-900 / Black

### Effets
- **Ombre**: `shadow-[0_20px_60px_rgba(0,0,0,0.6)]`
- **Reflet**: Gradient blanc/transparent
- **Bordure**: Rounded-[3rem]

## ✅ Checklist

- [ ] Créer le composant `iPhoneTemplatePreview`
- [ ] Intégrer dans `TemplateSelector`
- [ ] Tester le responsive
- [ ] Vérifier les animations
- [ ] Tester le mode sombre
- [ ] Optimiser les performances

