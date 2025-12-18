# 🚀 Studio Quick Start - Guide de Démarrage Rapide

## ⚡ En 5 Minutes

### 1. Structure de Base

```tsx
import {
  StudioLayout,
  StudioSidebar,
  StudioEditorPanel,
  EditorFieldGroup,
  StudioTextarea,
  GridBackground,
  StudioTopBar,
  StudioPreviewCanvas,
} from './components/studio';

export function MyStudioEditor() {
  return (
    <StudioLayout>
      <StudioSidebar {...} />
      <StudioEditorPanel {...}>
        {/* Vos contrôles */}
      </StudioEditorPanel>
      <GridBackground>
        <StudioTopBar {...} />
        <StudioPreviewCanvas>
          {/* Votre preview */}
        </StudioPreviewCanvas>
      </GridBackground>
    </StudioLayout>
  );
}
```

---

## 📝 Composants Essentiels

### StudioSidebar - Navigation

```tsx
<StudioSidebar
  activeSection="hero"
  onSectionChange={(section) => console.log(section)}
/>
```

**Résultat**: Sidebar de 64px avec icônes + tooltips

---

### StudioEditorPanel - Panneau d'édition

```tsx
<StudioEditorPanel
  title="Accueil & Hero"
  lastSaved={new Date()}
  onBack={() => navigate(-1)}
>
  <EditorFieldGroup label="Titre">
    <StudioTextarea
      value={title}
      onChange={setTitle}
      rows={3}
    />
  </EditorFieldGroup>
</StudioEditorPanel>
```

**Résultat**: Panneau glassmorphism de 320px

---

### StudioTopBar - Barre d'outils

```tsx
<StudioTopBar
  viewport="desktop"
  onViewportChange={(v) => setViewport(v)}
  darkMode={false}
  onDarkModeToggle={() => setDark(!dark)}
  saving={false}
  onPublish={() => publish()}
/>
```

**Résultat**: Barre de 64px avec contrôles

---

### StudioPreviewCanvas - Zone de preview

```tsx
<GridBackground>
  <StudioTopBar {...} />
  <StudioPreviewCanvas showSectionBorder>
    <YourContent />
  </StudioPreviewCanvas>
</GridBackground>
```

**Résultat**: Canvas avec fenêtre Chrome + grille

---

## 🎨 Inputs Stylés

### Textarea

```tsx
<StudioTextarea
  value={text}
  onChange={setText}
  rows={4}
  placeholder="Votre texte..."
/>
```

Style: `bg-slate-700 text-white focus:border-indigo-500`

---

### Input Simple

```tsx
<StudioInput
  value={url}
  onChange={setUrl}
  placeholder="https://..."
/>
```

Style: `bg-slate-800 text-slate-400`

---

### Bouton AI

```tsx
<AIButton onClick={generateAI}>
  Générer avec l'IA
</AIButton>
```

Icône Sparkles automatique

---

## 🎯 Exemple Complet Minimal

```tsx
import { useState } from 'react';
import {
  StudioLayout,
  StudioSidebar,
  StudioEditorPanel,
  EditorFieldGroup,
  StudioTextarea,
  GridBackground,
  StudioTopBar,
  StudioPreviewCanvas,
} from './components/studio';

export function MinimalStudio() {
  const [section, setSection] = useState('hero');
  const [title, setTitle] = useState('Mon Titre');
  const [viewport, setViewport] = useState('desktop');
  const [dark, setDark] = useState(false);

  return (
    <StudioLayout>
      {/* Sidebar */}
      <StudioSidebar
        activeSection={section}
        onSectionChange={setSection}
      />

      {/* Panel */}
      <StudioEditorPanel title="Édition" lastSaved={new Date()}>
        <EditorFieldGroup label="Titre">
          <StudioTextarea value={title} onChange={setTitle} />
        </EditorFieldGroup>
      </StudioEditorPanel>

      {/* Canvas */}
      <GridBackground>
        <StudioTopBar
          viewport={viewport}
          onViewportChange={setViewport}
          darkMode={dark}
          onDarkModeToggle={() => setDark(!dark)}
          onPublish={() => console.log('Publier')}
        />
        <StudioPreviewCanvas>
          <div className="p-8">
            <h1>{title}</h1>
          </div>
        </StudioPreviewCanvas>
      </GridBackground>
    </StudioLayout>
  );
}
```

---

## 🎨 Couleurs à Utiliser

```tsx
// Background
className="bg-slate-900"

// Panel
className="bg-slate-900/95 backdrop-blur-sm"

// Input
className="bg-slate-700 text-white"

// Button
className="bg-slate-800"

// Accent
className="bg-indigo-500"

// Border
className="border-white/10"

// Text
className="text-white"          // Primaire
className="text-slate-400"      // Secondaire
```

---

## ⚙️ Configuration Requise

### 1. Tailwind Config

```javascript
// tailwind.config.js
extend: {
  colors: {
    brand: {
      500: '#6366f1',
      600: '#4f46e5',
    },
  },
  fontFamily: {
    sans: ['Inter', 'system-ui', 'sans-serif'],
  },
}
```

### 2. CSS Global

```css
/* index.css */
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #334155;
  border-radius: 3px;
}

.bg-grid-pattern {
  background-image: radial-gradient(#334155 1px, transparent 1px);
  background-size: 20px 20px;
}
```

---

## 🔥 Tips & Astuces

### 1. Hover Effects

```tsx
// Bouton avec hover
className="hover:bg-white/5 hover:text-white transition"

// Scale au hover
className="hover:scale-[1.005] transition-all"
```

### 2. Glassmorphism

```tsx
className="bg-slate-900/95 backdrop-blur-sm border border-white/10"
```

### 3. Ring Active State

```tsx
className="ring-1 ring-white/20 bg-white/10"
```

### 4. Tooltip Pattern

```tsx
<button className="group relative">
  <Icon />
  <span className="absolute left-14 opacity-0 group-hover:opacity-100 bg-slate-800 px-2 py-1 rounded text-xs">
    Tooltip
  </span>
</button>
```

---

## 📦 Import Rapide

```tsx
// Tout en un
import {
  StudioLayout,
  StudioSidebar,
  StudioEditorPanel,
  EditorFieldGroup,
  StudioTextarea,
  StudioInput,
  AIButton,
  StudioPreviewCanvas,
  GridBackground,
  StudioTopBar,
} from './components/studio';

// Ou exemple complet
import { StudioEditorExample } from './components/studio';
```

---

## ✅ Checklist de Migration

- [ ] Importer les composants Studio
- [ ] Remplacer le layout par `<StudioLayout>`
- [ ] Changer la sidebar par `<StudioSidebar>`
- [ ] Wrapper le panel dans `<StudioEditorPanel>`
- [ ] Utiliser `<StudioTextarea>` pour les inputs
- [ ] Wrapper la preview dans `<GridBackground>` + `<StudioPreviewCanvas>`
- [ ] Ajouter `<StudioTopBar>` en haut de la preview
- [ ] Tester le dark mode toggle
- [ ] Vérifier les tooltips
- [ ] Valider le responsive

---

## 🚨 Erreurs Courantes

### ❌ Mauvais

```tsx
// Pas de wrapper Layout
<div>
  <StudioSidebar />
  <StudioEditorPanel />
</div>
```

### ✅ Correct

```tsx
<StudioLayout>
  <StudioSidebar />
  <StudioEditorPanel />
</StudioLayout>
```

---

### ❌ Mauvais

```tsx
// Oubli du GridBackground
<StudioTopBar />
<StudioPreviewCanvas />
```

### ✅ Correct

```tsx
<GridBackground>
  <StudioTopBar />
  <StudioPreviewCanvas />
</GridBackground>
```

---

### ❌ Mauvais

```tsx
// Input vanilla
<textarea className="bg-white" />
```

### ✅ Correct

```tsx
<StudioTextarea value={v} onChange={setV} />
```

---

## 🎯 Prochaine Étape

Consultez [STUDIO-ARCHITECTURE.md](./STUDIO-ARCHITECTURE.md) pour:
- Architecture complète
- Design tokens
- Patterns avancés
- Migration détaillée

---

**Temps de setup**: ~10 minutes
**Complexité**: 🟢 Facile
**Impact visuel**: 🔥 Énorme

✨ **Votre interface Studio est prête!**
