# 🎨 Guide Visuel - Studio Interface

## 📸 Vue d'Ensemble

### Interface Complète

```
╔══════════════════════════════════════════════════════════════════════╗
║ SnapFolio - Studio Edition                                          ║
╠══┬═══════════════════┬═══════════════════════════════════════════════╣
║  │                   │ ⚙ [Desktop] [Mobile]  🌙  ✓ Synchro [Publier]║
║  │  Accueil & Hero   ├───────────────────────────────────────────────║
║  │  Sauvegardé • 23:51│                                               ║
║  ├───────────────────┤    ╔═══════════════════════════════════╗      ║
║●││ TITRE PRINCIPAL   │    ║ ○ ○ ○                             ║      ║
║●│├───────────────────┤    ║ ┌─────────────────────────────────┐      ║
║●││ Building The      │    ║ │                                 │      ║
║●││ Future. One Line  │    ║ │                                 │      ║
║●││ At A Time.        │    ║ │   Building The Future.         │      ║
║ │└───────────────────┘    ║ │   One Line At A Time.          │      ║
║●│                          ║ │                                 │      ║
║●│ SOUS-TITRE               ║ │   Full-Stack Engineer...        │      ║
║●│┌───────────────────┐    ║ │                                 │      ║
║ ││ Full-Stack        │    ║ │   [Voir mes projets] →         │      ║
║●││ Engineer...       │    ║ │                                 │      ║
║ │└───────────────────┘    ║ │                                 │      ║
║●│                          ║ │                                 │      ║
║●│ IMAGE DE FOND            ║ └─────────────────────────────────┘      ║
║ │┌─ ─ ─ ─ ─ ─ ─ ─ ─┐    ╚═══════════════════════════════════╝      ║
║●││  [📸 Image]       │                                               ║
║ ││  Changer l'image  │                                               ║
║●│└─ ─ ─ ─ ─ ─ ─ ─ ─┘                                               ║
║ │                                                                    ║
║●│┌───────────────────┐                                               ║
║⚙││ unsplash.com/...  │                                               ║
║ │└───────────────────┘                                               ║
║  │                                                                    ║
║  │ ✨ Générer avec IA                                                ║
║  │                                                                    ║
║  │ [🏠 Retour]                                                       ║
║  │ [📤 Export HTML]                                                  ║
╚══╧═══════════════════╧════════════════════════════════════════════════╝
   64px    320px                  Canvas Infini
```

---

## 🎯 Zones Détaillées

### 1. Micro-Sidebar (64px)

```
┌──┐
│▓▓│  Logo (gradient Indigo/Purple)
└──┘
 ↓
┌──┐
│● │  Home (actif: bg-white/10)
└──┘
 ↓
┌──┐
│  │  User (hover: bg-white/5)
└──┘
 ↓
┌──┐
│  │  Services
└──┘
 ↓
┌──┐
│  │  Portfolio
└──┘
 ↓
┌──┐
│  │  Experience
└──┘
 ↓
┌──┐
│  │  Testimonials
└──┘
 ↓
┌──┐
│  │  Blog
└──┘

 ...

┌──┐
│ ⚙│  Settings (bas)
└──┘
```

**Features**:
- Icônes seules (gain d'espace)
- Tooltip au survol
- État actif visible
- Ring effect sur actif

---

### 2. Editor Panel (320px)

```
╔══════════════════════════════════╗
║ Accueil & Hero        [←]        ║
║ Sauvegardé • 23:51               ║
╠══════════════════════════════════╣
║                                  ║
║ TITRE PRINCIPAL            [T]   ║
║ ┌──────────────────────────────┐ ║
║ │ Building The Future. One     │ ║
║ │ Line At A Time.              │ ║
║ └──────────────────────────────┘ ║
║                                  ║
║ SOUS-TITRE                       ║
║ ┌──────────────────────────────┐ ║
║ │ Full-Stack Engineer          │ ║
║ │ specialized in AI,           │ ║
║ │ Blockchain & Cloud           │ ║
║ │ Architecture...              │ ║
║ └──────────────────────────────┘ ║
║                                  ║
║ IMAGE DE FOND                    ║
║ ┌ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─┐ ║
║ │      [📸]                    │ ║
║ │   Changer l'image            │ ║
║ └ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─┘ ║
║ ┌──────────────────────────────┐ ║
║ │ unsplash.com/photo-...       │ ║
║ └──────────────────────────────┘ ║
║                                  ║
║ ─────────────────────────────── ║
║                                  ║
║ [ ✨ Générer avec l'IA ]        ║
║                                  ║
╠══════════════════════════════════╣
║ [ 🏠 Retour ]                    ║
║ [ 📤 Export HTML ]               ║
╚══════════════════════════════════╝
```

**Styles**:
- Background: `bg-slate-900/95 backdrop-blur-sm`
- Inputs: `bg-slate-700 text-white`
- Border: `border-white/10`
- Scrollbar: Fine (6px)

---

### 3. Top Bar

```
╔══════════════════════════════════════════════════════════════════╗
║ ┌─────────┐   │   🌙              ✓ Synchro  [Aperçu] [Publier] ║
║ │ Desktop │Mobile│                                                ║
║ └─────────┘                                                       ║
╚══════════════════════════════════════════════════════════════════╝
```

**Éléments Gauche**:
- Switch Desktop/Mobile (pill style)
- Séparateur vertical
- Toggle Dark Mode portfolio

**Éléments Droite**:
- Indicateur sauvegarde (avec animation)
- Bouton "Aperçu" (secondaire)
- Bouton "Publier" (CTA Indigo)

---

### 4. Canvas Preview

```
┌────────────────────────────────────────────────────┐
│ ╔════════════════════════════════════════════════╗ │
│ ║ ● ● ●            [Barre Chrome]               ║ │
│ ╠════════════════════════════════════════════════╣ │
│ ║                                                ║ │
│ ║  ✨ Bienvenue sur mon portfolio               ║ │
│ ║                                                ║ │
│ ║        Building The Future.                   ║ │
│ ║        One Line At A Time.                    ║ │
│ ║                                                ║ │
│ ║  Full-Stack Engineer specialized in AI...     ║ │
│ ║                                                ║ │
│ ║     [Mon Parcours →]  [Me Contacter]          ║ │
│ ║                                                ║ │
│ ║                                                ║ │
│ ║         ↓                                      ║ │
│ ║                                                ║ │
│ ╚════════════════════════════════════════════════╝ │
└────────────────────────────────────────────────────┘
       Fenêtre flottante avec shadow-2xl
```

**Features**:
- Traffic lights macOS (rouge, jaune, vert)
- Barre d'adresse simulée
- Preview temps réel
- Hover: bordure Indigo + label "Section Active"
- Effet scale au survol

---

## 🎨 Palette de Couleurs Visuelle

### Fond & Surfaces

```
┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│             │  │             │  │             │
│  Slate 900  │  │ Slate 900/95│  │  Slate 800  │
│  #0f172a    │  │ + blur-sm   │  │  #1e293b    │
│             │  │             │  │             │
│ Background  │  │  Panel      │  │  Surface    │
└─────────────┘  └─────────────┘  └─────────────┘
```

### Inputs & Contrôles

```
┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│             │  │             │  │             │
│  Slate 700  │  │  Slate 600  │  │ Indigo 500  │
│  #334155    │  │  #475569    │  │  #6366f1    │
│             │  │             │  │             │
│   Input     │  │  Border     │  │   Accent    │
└─────────────┘  └─────────────┘  └─────────────┘
```

### Texte

```
┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│             │  │             │  │             │
│   White     │  │  Slate 400  │  │  Slate 200  │
│  #ffffff    │  │  #94a3b8    │  │  #e2e8f0    │
│             │  │             │  │             │
│  Primaire   │  │ Secondaire  │  │  Textarea   │
└─────────────┘  └─────────────┘  └─────────────┘
```

---

## 📐 Espacements

### Largeurs

```
64px        320px                      Reste (flex-1)
├──┤        ├─────────┤                ├─────────────────────────┤
│  │        │         │                │                         │
│  │        │  Panel  │                │        Canvas           │
│Sb│        │         │                │                         │
```

### Hauteurs

```
┌────────────────────────────────┐
│  Top Bar (64px)                │  ← h-16
├────────────────────────────────┤
│                                │
│                                │
│  Canvas (flex-1)               │  ← reste
│                                │
│                                │
└────────────────────────────────┘
```

---

## 🖱️ États Interactifs

### Bouton Navigation

```
Normal:
┌────┐
│ 🏠 │  text-slate-400
└────┘

Hover:
┌────┐
│ 🏠 │  text-white bg-white/5
└────┘  + Tooltip à gauche

Actif:
┌────┐
│ 🏠 │  text-white bg-white/10
└────┘  ring-1 ring-white/20
```

### Input

```
Normal:
┌────────────────────────┐
│ Votre texte...         │  bg-slate-700
└────────────────────────┘

Focus:
┌────────────────────────┐
│ Votre texte|           │  border-indigo-500
└────────────────────────┘  ring-1 ring-indigo-500
```

### Canvas Preview

```
Normal:
╔════════════════╗
║ ○ ○ ○          ║
║ ┌────────────┐ ║
║ │  Content   │ ║
║ └────────────┘ ║
╚════════════════╝

Hover:
╔════════════════╗  ← border-indigo-500
║ Section Active ║  ← label en haut
║ ┌────────────┐ ║
║ │  Content   │ ║  + scale-[1.005]
║ └────────────┘ ║
╚════════════════╝
```

---

## 🎬 Animations

### Sauvegarde

```
Sauvegarde en cours:
⏺ Sauvegarde...  ← Point qui pulse

Sauvegardé:
✓ Synchro        ← CheckCheck vert
```

### Tooltip

```
Avant hover:
┌────┐
│ 🏠 │
└────┘

Pendant hover:
┌────┐ ┌─────────────────┐
│ 🏠 │ │ Accueil & Hero  │ ← opacity: 0 → 100
└────┘ └─────────────────┘
```

---

## 🌓 Mode Sombre Portfolio

### Toggle

```
Mode Clair:            Mode Sombre:
🌙 Activer sombre     ☀️ Activer clair
     ↓                      ↓
┌────────────┐        ┌────────────┐
│            │        │▓▓▓▓▓▓▓▓▓▓▓▓│
│  Blanc     │        │▓ Portfolio ▓│
│  Preview   │        │▓ Dark Mode ▓│
│            │        │▓▓▓▓▓▓▓▓▓▓▓▓│
└────────────┘        └────────────┘
```

---

## 📱 Responsive

### Desktop

```
┌──┬──────────┬─────────────────────────────┐
│  │          │                             │
│  │  Panel   │        Canvas               │
│  │          │                             │
└──┴──────────┴─────────────────────────────┘
64px  320px            Reste
```

### Mobile (viewport toggle)

```
┌──┬──────────┬───────────────┐
│  │          │  ╔════════╗   │
│  │  Panel   │  ║ Mobile ║   │
│  │          │  ║ View   ║   │
│  │          │  ╚════════╝   │
└──┴──────────┴───────────────┘
            Centré
```

---

## 🎨 Glassmorphism Effect

### Panel Editor

```
     Vue de côté:

     ┌─────────┐
     │ Opaque  │ ← Sidebar 100%
     └─────────┘
         ┌─────────────┐
         │ Semi-       │ ← Panel 95% + blur
         │ transparent │
         └─────────────┘
                ┌──────────────┐
                │ Background   │ ← Visible à travers
                └──────────────┘
```

CSS:
```css
bg-slate-900/95 backdrop-blur-sm
```

Effet:
- Opacité 95% (léger transparence)
- Flou backdrop (éléments derrière)
- Profondeur visuelle

---

## 🔍 Détails Fins

### Scrollbar

```
Normal scrollbar:        Studio scrollbar:
┌──────────────┐         ┌──────────────┐
│              █         │              ▌ ← 6px fine
│              █         │              ▌ ← #334155
│              █         │              ▌
│              █         │              ▌
└──────────────┘         └──────────────┘
   12px large               Discrète
```

### Bordures

```
Bordures subtiles:
┌─────────────┐
│             │  border-white/10
├─────────────┤  ← Presque invisible
│             │     mais structure
└─────────────┘
```

### Ombres

```
Panel:                Canvas:
┌─────┐               ╔═════╗
│     │ shadow-lg     ║     ║ shadow-2xl
└─────┘               ╚═════╝
Subtile               Forte profondeur
```

---

## 📊 Hiérarchie Visuelle

```
        [Publier]  ← 1. CTA principal (Indigo)
            ↑
            │
        Aperçu     ← 2. Actions secondaires
            ↑
            │
     ✓ Synchro     ← 3. État/Info
            ↑
            │
      🌙 Toggle    ← 4. Contrôles
            ↑
            │
    [Desktop][..]  ← 5. Options
```

Focus visuel guidé par:
- Couleur (Indigo attire l'œil)
- Taille (CTA plus gros)
- Position (en haut à droite)

---

## ✨ Effets Spéciaux

### Gradient Logo

```
┌──────┐
│ ▓▓▓▓ │  gradient-to-br
│ ▓▓▓▓ │  from-indigo-500
│ ▓▓▓▓ │  to-purple-600
└──────┘
+ shadow-indigo-500/30 (lueur)
```

### Motif Grille Canvas

```
. . . . . . . . . . . .
                         ← Radial gradient
. . . . . . . . . . . .    (#334155 dots)

. . . . . . . . . . . .    20px spacing

. . . . . . . . . . . .
```

### Ring Effect

```
Normal:              Actif:
┌────┐               ╔════╗
│ 🏠 │               ║ 🏠 ║ ← ring-1 ring-white/20
└────┘               ╚════╝    (contour subtil)
```

---

## 🎯 Points Clés du Design

### 1. Contraste Réduit
```
❌ Blanc sur noir = 21:1 (trop)
✅ Slate 200 sur Slate 900 = 12:1 (confortable)
```

### 2. Hiérarchie par Opacité
```
white       → Titres
white/90    → Texte important
white/70    → Texte secondaire
white/40    → Désactivé
white/10    → Bordures
```

### 3. Focus Évident
```
Sans focus:           Avec focus:
┌──────────┐          ┌──────────┐
│          │          ┃          ┃ ← Border Indigo
└──────────┘          └──────────┘   + Ring externe
```

---

**Ce design est maintenant actif dans votre SaaS!** 🎉

Pour le voir en action:
```bash
npm run dev
```

Puis créez ou éditez un portfolio.
