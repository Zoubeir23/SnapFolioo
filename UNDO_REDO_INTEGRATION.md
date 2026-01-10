# Guide d'intégration Undo/Redo

Ce document explique comment intégrer le système Undo/Redo dans les éditeurs de Snapfolioo.

## Fichiers créés

- `src/hooks/useUndoRedo.ts` - Hook principal pour gérer l'historique
- `src/components/common/UndoRedoControls.tsx` - Composant UI des boutons Undo/Redo

## Intégration dans l'éditeur de Portfolio

### Étape 1: Importer le hook et le composant

```typescript
import { useUndoRedo } from '../../hooks/useUndoRedo';
import { UndoRedoControls } from '../common/UndoRedoControls';
```

### Étape 2: Initialiser le hook dans le composant

```typescript
// Dans EditorStudio.tsx ou Editor.tsx

// Remplacer le useState existant pour portfolio
// const [portfolio, setPortfolio] = useState<Portfolio>(initialPortfolio);

// Par le hook useUndoRedo
const {
  state: portfolio,
  setState: setPortfolio,
  undo,
  redo,
  canUndo,
  canRedo,
  historySize,
  futureSize
} = useUndoRedo({
  initialState: initialPortfolio,
  maxHistorySize: 50, // Limite de 50 états dans l'historique
  debounceDelay: 500, // 500ms de délai pour fusionner les changements rapides
  onChange: (newState) => {
    // Callback optionnel quand l'état change
    console.log('Portfolio mis à jour:', newState);
  },
  enableKeyboardShortcuts: true, // Activer Ctrl+Z / Ctrl+Y
  showToasts: false // Pas de toasts pour ne pas polluer l'UX
});
```

### Étape 3: Ajouter les contrôles UI dans la barre d'outils

```typescript
// Dans le header/toolbar de l'éditeur

<div className="flex items-center gap-4">
  {/* Autres boutons existants */}

  {/* Contrôles Undo/Redo */}
  <UndoRedoControls
    canUndo={canUndo}
    canRedo={canRedo}
    onUndo={undo}
    onRedo={redo}
    historySize={historySize}
    futureSize={futureSize}
    showCounts={false}
    variant="compact" // ou "default" ou "minimal"
  />
</div>
```

### Étape 4: Utiliser setState normalement

```typescript
// Toutes les modifications de portfolio fonctionnent comme avant
setPortfolio({
  ...portfolio,
  title: newTitle
});

// Ou avec une fonction
setPortfolio(prev => ({
  ...prev,
  title: newTitle
}));

// Pour forcer un commit immédiat (sans debounce)
setPortfolio(newState, { immediate: true });
```

## Intégration dans l'éditeur de CV

### Exemple complet pour ResumeEditorEnhanced.tsx

```typescript
import { useUndoRedo } from '../../hooks/useUndoRedo';
import { UndoRedoControls } from '../common/UndoRedoControls';
import type { Resume } from '../../types/resume.types';

export function ResumeEditorEnhanced() {
  // État initial du CV
  const initialResume: Resume = {
    // ... données initiales
  };

  // Hook Undo/Redo
  const {
    state: resume,
    setState: setResume,
    undo,
    redo,
    canUndo,
    canRedo,
    historySize,
    futureSize,
    clearHistory
  } = useUndoRedo<Resume>({
    initialState: initialResume,
    maxHistorySize: 50,
    debounceDelay: 500,
    onChange: (newResume) => {
      // Auto-save optionnel
      debouncedSave(newResume);
    }
  });

  // Fonction pour sauvegarder
  const handleSave = async () => {
    try {
      await saveResumeToDatabase(resume);
      // Optionnel: vider l'historique après sauvegarde réussie
      // clearHistory();
    } catch (error) {
      console.error('Erreur de sauvegarde:', error);
    }
  };

  return (
    <div className="editor-container">
      {/* Toolbar */}
      <div className="toolbar flex items-center justify-between p-4">
        <div className="flex items-center gap-4">
          {/* Boutons existants */}
          <button onClick={handleSave}>Sauvegarder</button>

          {/* Contrôles Undo/Redo */}
          <UndoRedoControls
            canUndo={canUndo}
            canRedo={canRedo}
            onUndo={undo}
            onRedo={redo}
            variant="compact"
          />
        </div>
      </div>

      {/* Contenu de l'éditeur */}
      <div className="editor-content">
        <input
          type="text"
          value={resume.title}
          onChange={(e) => setResume({ ...resume, title: e.target.value })}
        />
        {/* Autres champs... */}
      </div>
    </div>
  );
}
```

## Variantes des contrôles UI

### Variant "default" (complet)
```tsx
<UndoRedoControls
  canUndo={canUndo}
  canRedo={canRedo}
  onUndo={undo}
  onRedo={redo}
  historySize={historySize}
  futureSize={futureSize}
  showCounts={true}
  variant="default"
/>
```

### Variant "compact" (recommandé)
```tsx
<UndoRedoControls
  canUndo={canUndo}
  canRedo={canRedo}
  onUndo={undo}
  onRedo={redo}
  variant="compact"
/>
```

### Variant "minimal" (icônes uniquement)
```tsx
<UndoRedoControls
  canUndo={canUndo}
  canRedo={canRedo}
  onUndo={undo}
  onRedo={redo}
  variant="minimal"
/>
```

## Raccourcis clavier

Le hook active automatiquement les raccourcis suivants:

- **Windows/Linux:**
  - `Ctrl + Z` = Annuler (Undo)
  - `Ctrl + Y` = Refaire (Redo)

- **macOS:**
  - `Cmd + Z` = Annuler (Undo)
  - `Cmd + Shift + Z` = Refaire (Redo)

Pour désactiver les raccourcis:

```typescript
const undoRedo = useUndoRedo({
  // ...
  enableKeyboardShortcuts: false
});
```

## Gestion de la mémoire

### Limiter la taille de l'historique

```typescript
const undoRedo = useUndoRedo({
  initialState: data,
  maxHistorySize: 30 // Maximum 30 états
});
```

### Vider l'historique manuellement

```typescript
const { clearHistory } = useUndoRedo({ ... });

// Vider après une sauvegarde réussie
const handleSave = async () => {
  await save();
  clearHistory(); // Libère la mémoire
};
```

### Réinitialiser complètement

```typescript
const { reset } = useUndoRedo({ ... });

// Réinitialiser à un nouvel état
reset(newInitialState);
```

## Hook pour objets profonds

Pour les structures de données complexes, utilisez `useUndoRedoDeep` qui compare les objets en profondeur:

```typescript
import { useUndoRedoDeep } from '../../hooks/useUndoRedo';

const undoRedo = useUndoRedoDeep<ComplexObject>({
  initialState: complexObject,
  // ... autres options
});
```

## Debouncing

Le système fusionne automatiquement les changements rapides pour éviter de polluer l'historique:

```typescript
// Ces trois changements seront fusionnés en un seul état dans l'historique
// si ils arrivent dans les 500ms (debounceDelay par défaut)
setPortfolio({ ...portfolio, title: 'A' });
setPortfolio({ ...portfolio, title: 'Ab' });
setPortfolio({ ...portfolio, title: 'Abc' });
```

Pour forcer un commit immédiat:

```typescript
setPortfolio(newState, { immediate: true });
```

## Intégration avec auto-save

```typescript
const {
  state: portfolio,
  setState: setPortfolio,
  // ...
} = useUndoRedo({
  initialState: initialPortfolio,
  onChange: (newPortfolio) => {
    // Auto-save après chaque changement
    debouncedSave(newPortfolio);
  }
});
```

## Exemple d'intégration complète

Voir les fichiers suivants pour des exemples complets:
- `src/components/editor/EditorStudio.tsx` (Portfolio)
- `src/components/resume/ResumeEditorEnhanced.tsx` (CV)
- `src/components/banner_new/BannerEditor.tsx` (Bannière)

## Notes importantes

1. **État initial**: Le hook crée une copie de `initialState`, ne pas le modifier directement
2. **Immutabilité**: Toujours créer de nouveaux objets avec spread operator
3. **Performance**: Utiliser `debounceDelay` approprié selon le type d'éditeur
4. **Mémoire**: Définir `maxHistorySize` selon la complexité des données
5. **Raccourcis**: Les raccourcis sont gérés automatiquement par le hook
