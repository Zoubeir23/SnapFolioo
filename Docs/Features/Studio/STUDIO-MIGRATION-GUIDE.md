# 🔄 Guide de Migration vers Studio Architecture

## 🎯 Objectif

Migrer progressivement l'interface actuelle de [Editor.tsx](src/components/Editor.tsx) vers la nouvelle architecture Studio **sans casser l'existant**.

---

## 📋 Stratégie de Migration

### Option A: Migration Complète (Recommandé)

Remplacer entièrement Editor.tsx par la nouvelle architecture.

**Avantages**:
- ✅ Interface moderne immédiatement
- ✅ Code propre et modulaire
- ✅ Meilleure maintenance

**Inconvénients**:
- ⚠️ Nécessite quelques heures de travail
- ⚠️ Tests complets requis

### Option B: Cohabitation Temporaire

Garder Editor.tsx et ajouter un toggle pour basculer entre les deux interfaces.

**Avantages**:
- ✅ Migration progressive
- ✅ Rollback facile
- ✅ A/B testing possible

**Inconvénients**:
- ⚠️ Duplication de code temporaire
- ⚠️ Maintenance double

---

## 🚀 Migration Pas à Pas (Option A)

### Étape 1: Backup

```bash
# Sauvegarder l'ancien Editor
cp src/components/Editor.tsx src/components/EditorLegacy.tsx.bak
```

### Étape 2: Créer le Nouveau Fichier

Créer `src/components/EditorStudio.tsx`:

```tsx
import { useState } from 'react';
import { Portfolio, supabase } from '../lib/supabase';
import {
  StudioLayout,
  StudioSidebar,
  StudioEditorPanel,
  EditorFieldGroup,
  StudioTextarea,
  StudioInput,
  AIButton,
  GridBackground,
  StudioTopBar,
  StudioPreviewCanvas,
} from './studio';
import { PortfolioPreview } from './PortfolioPreview';
import { Upload } from 'lucide-react';

type Section = 'hero' | 'profile' | 'services' | 'projects' | 'experience' | 'testimonials' | 'blog' | 'style';
type Viewport = 'desktop' | 'mobile';

interface EditorStudioProps {
  portfolio: Portfolio;
  onBack: () => void;
  onUpdate: (portfolio: Portfolio) => void;
}

export function EditorStudio({ portfolio, onBack, onUpdate }: EditorStudioProps) {
  const [activeSection, setActiveSection] = useState<Section>('hero');
  const [viewport, setViewport] = useState<Viewport>('desktop');
  const [portfolioDarkMode, setPortfolioDarkMode] = useState(false);
  const [data, setData] = useState(portfolio);
  const [lastSaved, setLastSaved] = useState<Date | null>(new Date());
  const [saving, setSaving] = useState(false);

  // Fonction de sauvegarde automatique
  const savePortfolio = async () => {
    setSaving(true);
    try {
      const { error } = await supabase
        .from('portfolios')
        .update({
          data,
          updated_at: new Date().toISOString(),
        })
        .eq('id', portfolio.id);

      if (error) throw error;
      setLastSaved(new Date());
    } catch (error) {
      console.error('Erreur de sauvegarde:', error);
    } finally {
      setSaving(false);
    }
  };

  // Update des données hero
  const updateHeroData = (field: string, value: string) => {
    setData(prev => ({
      ...prev,
      hero_data: {
        ...prev.hero_data,
        [field]: value,
      },
    }));
  };

  const sectionTitles: Record<Section, string> = {
    hero: 'Accueil & Hero',
    profile: 'Profil & Bio',
    services: 'Services & Skills',
    projects: 'Portfolio',
    experience: 'Expérience',
    testimonials: 'Témoignages',
    blog: 'Blog',
    style: 'Style & Couleurs',
  };

  return (
    <StudioLayout>
      {/* Sidebar */}
      <StudioSidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />

      {/* Panel d'édition */}
      <StudioEditorPanel
        title={sectionTitles[activeSection]}
        lastSaved={lastSaved}
        onBack={onBack}
      >
        {/* Section Hero */}
        {activeSection === 'hero' && (
          <>
            <EditorFieldGroup label="Titre Principal">
              <StudioTextarea
                value={data.hero_data.title}
                onChange={(value) => updateHeroData('title', value)}
                rows={3}
              />
            </EditorFieldGroup>

            <EditorFieldGroup label="Sous-titre">
              <StudioTextarea
                value={data.hero_data.subtitle}
                onChange={(value) => updateHeroData('subtitle', value)}
                rows={4}
              />
            </EditorFieldGroup>

            <EditorFieldGroup label="Image de Fond">
              <div className="group relative w-full h-32 rounded-lg border-2 border-dashed border-slate-600 hover:border-indigo-500 hover:bg-white/5 transition flex flex-col items-center justify-center cursor-pointer overflow-hidden">
                {data.hero_data.bgImage && (
                  <img
                    src={data.hero_data.bgImage}
                    alt="Background"
                    className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-20 transition"
                  />
                )}
                <div className="relative z-10 flex flex-col items-center">
                  <Upload size={24} className="text-slate-300 group-hover:text-indigo-500 transition mb-1" />
                  <span className="text-xs text-slate-300">Changer l'image</span>
                </div>
              </div>

              <div className="flex gap-2">
                <StudioInput
                  value={data.hero_data.bgImage || ''}
                  onChange={(value) => updateHeroData('bgImage', value)}
                  placeholder="URL de l'image..."
                />
              </div>
            </EditorFieldGroup>

            <div className="pt-4 border-t border-white/5">
              <AIButton onClick={() => console.log('Générer avec IA')}>
                Générer avec l'IA
              </AIButton>
            </div>
          </>
        )}

        {/* TODO: Ajouter les autres sections */}
        {activeSection !== 'hero' && (
          <div className="text-slate-400 text-sm text-center py-8">
            Section "{sectionTitles[activeSection]}" - À migrer depuis l'ancien Editor
          </div>
        )}
      </StudioEditorPanel>

      {/* Canvas Preview */}
      <GridBackground>
        <StudioTopBar
          viewport={viewport}
          onViewportChange={setViewport}
          darkMode={portfolioDarkMode}
          onDarkModeToggle={() => setPortfolioDarkMode(!portfolioDarkMode)}
          saving={saving}
          onPublish={() => {
            onUpdate(data);
            console.log('Publication...');
          }}
        />

        <StudioPreviewCanvas showSectionBorder={true}>
          <PortfolioPreview
            portfolio={data}
            forceDarkMode={portfolioDarkMode}
          />
        </StudioPreviewCanvas>
      </GridBackground>
    </StudioLayout>
  );
}
```

### Étape 3: Remplacer dans App.tsx

```tsx
// Avant
import { Editor } from './components/Editor';

// Après
import { EditorStudio as Editor } from './components/EditorStudio';
```

### Étape 4: Migrer Section par Section

#### Hero Section ✅ (Déjà fait)

#### Profile Section

Copier depuis `Editor.tsx` lignes ~250-350:

```tsx
{activeSection === 'profile' && (
  <>
    <EditorFieldGroup label="Nom Complet">
      <StudioInput
        value={data.profile_data.name}
        onChange={(v) => updateProfileData('name', v)}
      />
    </EditorFieldGroup>

    <EditorFieldGroup label="Rôle">
      <StudioInput
        value={data.profile_data.role}
        onChange={(v) => updateProfileData('role', v)}
      />
    </EditorFieldGroup>

    <EditorFieldGroup label="Bio">
      <StudioTextarea
        value={data.profile_data.bio}
        onChange={(v) => updateProfileData('bio', v)}
        rows={5}
      />
    </EditorFieldGroup>
  </>
)}
```

#### Services Section

```tsx
{activeSection === 'services' && (
  <>
    {data.services.map((service, index) => (
      <EditorFieldGroup key={index} label={`Service ${index + 1}`}>
        <StudioInput
          value={service.title}
          onChange={(v) => updateService(index, 'title', v)}
          placeholder="Titre du service"
        />
        <StudioTextarea
          value={service.desc}
          onChange={(v) => updateService(index, 'desc', v)}
          rows={3}
          placeholder="Description"
        />
      </EditorFieldGroup>
    ))}
  </>
)}
```

### Étape 5: Tester

```bash
npm run dev
```

Vérifier:
- [ ] Navigation entre sections
- [ ] Édition des champs
- [ ] Sauvegarde automatique
- [ ] Preview en temps réel
- [ ] Toggle dark mode
- [ ] Switch desktop/mobile

---

## 🔀 Migration Progressive (Option B)

### Créer un Toggle

Dans `App.tsx`:

```tsx
function App() {
  const [useStudioUI, setUseStudioUI] = useState(false);

  return (
    <div>
      {/* Toggle UI */}
      <button
        onClick={() => setUseStudioUI(!useStudioUI)}
        className="fixed top-4 right-4 z-50 bg-indigo-500 text-white px-4 py-2 rounded"
      >
        {useStudioUI ? 'Ancienne UI' : 'Studio UI'}
      </button>

      {/* Rendu conditionnel */}
      {useStudioUI ? (
        <EditorStudio {...editorProps} />
      ) : (
        <EditorLegacy {...editorProps} />
      )}
    </div>
  );
}
```

### Avantages

- ✅ Basculer facilement entre les deux
- ✅ Comparer les performances
- ✅ Migration section par section
- ✅ Rollback immédiat si problème

---

## 📊 Checklist de Migration

### Préparation

- [ ] Backup de l'ancien code
- [ ] Créer `EditorStudio.tsx`
- [ ] Tester les composants Studio isolément

### Migration des Sections

- [ ] Hero Section (titre, sous-titre, image)
- [ ] Profile Section (nom, rôle, bio, avatar)
- [ ] Services Section (liste des services)
- [ ] Projects Section (portfolio)
- [ ] Experience Section (timeline)
- [ ] Testimonials Section
- [ ] Blog Section
- [ ] Style Section (couleurs, polices)

### Fonctionnalités

- [ ] Sauvegarde automatique
- [ ] Indicateur de sauvegarde
- [ ] Navigation entre sections
- [ ] Preview temps réel
- [ ] Toggle dark mode portfolio
- [ ] Switch desktop/mobile
- [ ] Bouton "Publier"
- [ ] Export HTML

### Tests

- [ ] Édition de tous les champs
- [ ] Sauvegarde fonctionne
- [ ] Preview se met à jour
- [ ] Dark mode fonctionne
- [ ] Responsive design OK
- [ ] Build réussi
- [ ] Pas d'erreur console

---

## 🎨 Mapping des Composants

| Ancien | Nouveau Studio |
|--------|----------------|
| `<textarea>` vanilla | `<StudioTextarea>` |
| `<input>` vanilla | `<StudioInput>` |
| Container de champ | `<EditorFieldGroup>` |
| Bouton AI | `<AIButton>` |
| Layout général | `<StudioLayout>` |
| Sidebar navigation | `<StudioSidebar>` |
| Panel édition | `<StudioEditorPanel>` |
| Preview zone | `<StudioPreviewCanvas>` |
| Top bar | `<StudioTopBar>` |

---

## 🚨 Pièges à Éviter

### ❌ Mauvais

```tsx
// Oublier le wrapper Layout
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
// Input vanilla au lieu de Studio
<input className="bg-white" />
```

### ✅ Correct

```tsx
<StudioInput value={v} onChange={setV} />
```

---

### ❌ Mauvais

```tsx
// Pas de GridBackground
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

## 💡 Conseils

### 1. Migrer Section par Section

Ne pas tout faire d'un coup. Commencer par Hero, tester, puis Profile, etc.

### 2. Garder la Logique Métier

Seuls les composants UI changent. La logique de sauvegarde, validation, etc. reste identique.

### 3. Utiliser TypeScript

Les types vous guideront pour les props obligatoires.

### 4. Tester Régulièrement

Après chaque section migrée, tester l'édition et la sauvegarde.

---

## 🔧 Dépannage

### Problème: Styles cassés

**Solution**: Vérifier que tailwind.config.js a bien les couleurs `brand`

```javascript
colors: {
  brand: {
    500: '#6366f1',
    600: '#4f46e5',
  },
}
```

### Problème: Scrollbar pas stylisée

**Solution**: Ajouter la classe `custom-scrollbar`

```tsx
<StudioEditorPanel>
  {/* La classe est déjà dans le composant */}
</StudioEditorPanel>
```

### Problème: Sauvegarde ne fonctionne pas

**Solution**: Vérifier que la fonction `savePortfolio` est appelée

```tsx
useEffect(() => {
  const timer = setTimeout(() => {
    savePortfolio();
  }, 2000);
  return () => clearTimeout(timer);
}, [data]);
```

---

## 📈 Roadmap de Migration

### Semaine 1

- Jour 1-2: Hero Section
- Jour 3-4: Profile Section
- Jour 5: Services Section

### Semaine 2

- Jour 1-2: Projects Section
- Jour 3: Experience + Testimonials
- Jour 4: Blog Section
- Jour 5: Style Section

### Semaine 3

- Tests complets
- Corrections de bugs
- Optimisations

---

## ✅ Validation Finale

Avant de déployer:

- [ ] Toutes les sections migrées
- [ ] Tous les tests passent
- [ ] Build sans erreur
- [ ] Performance OK
- [ ] Responsive vérifié
- [ ] Accessibilité validée
- [ ] Documentation à jour

---

## 🎉 Après la Migration

### Nettoyage

```bash
# Supprimer l'ancien fichier
rm src/components/EditorLegacy.tsx.bak

# Renommer si nécessaire
mv src/components/EditorStudio.tsx src/components/Editor.tsx
```

### Célébration

Vous avez maintenant une interface Studio moderne! 🎨✨

---

**Temps estimé**: 3-5 jours (migration complète)
**Difficulté**: 🟡 Moyenne
**Impact**: 🚀 Énorme

🎯 **Bon courage pour la migration!**
