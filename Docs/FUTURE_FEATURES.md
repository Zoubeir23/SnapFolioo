# 🚀 Fonctionnalités Futures - SnapFolioo

## 📋 Vue d'ensemble

Ce document répertorie les fonctionnalités planifiées pour les prochaines mises à jour de SnapFolioo, avec des références aux sites inspirants.

---

## 🎨 1. Création de Bannières LinkedIn

### 📚 Référence
- **Site de référence** : [LinkRefine - Canva](https://www.linkrefine.com/fr/canva?from=serahabijo)
- **Type** : Générateur de bannières LinkedIn professionnelles

### ✨ Fonctionnalités à implémenter

#### Interface utilisateur
- Formulaire rapide pour saisir les coordonnées/informations
- Sélection de modèles de bannières prédéfinis
- Prévisualisation en temps réel
- Personnalisation des couleurs, polices, et éléments graphiques
- Export rapide (PNG, JPG)

#### Caractéristiques techniques
- Dimensions standard LinkedIn : 1584 x 396 px
- Templates adaptables avec zones de texte personnalisables
- Éditeur visuel simplifié (drag & drop)
- Export haute qualité (PNG, JPG)
- Option de téléchargement direct

#### Structure de données proposée
```typescript
interface Banner {
  id: string;
  user_id: string;
  title: string;
  template_id: string;
  data: {
    name?: string;
    role?: string;
    tagline?: string;
    contact?: {
      email?: string;
      phone?: string;
      website?: string;
    };
    socials?: {
      linkedin?: string;
      twitter?: string;
    };
    custom_elements?: Array<{
      type: 'text' | 'image' | 'icon';
      content: string;
      position: { x: number; y: number };
      style: {
        fontSize?: number;
        color?: string;
        fontFamily?: string;
      };
    }>;
  };
  style_config: {
    background_color?: string;
    background_image?: string;
    primary_color?: string;
    font_head?: string;
    font_body?: string;
  };
  created_at: string;
  updated_at: string;
}
```

#### Intégration avec l'architecture existante
- Réutiliser le système de templates (comme `PortfolioTemplate`)
- Utiliser l'éditeur visuel similaire à `EditorStudio`
- Partager le système d'authentification et de stockage Supabase
- Intégrer avec le dashboard existant

---

## 📄 2. Création de CV Professionnel

### 📚 Référence
- **Site de référence** : [CV.fr](https://www.cv.fr/)
- **Type** : Constructeur de CV en ligne

### ✨ Fonctionnalités à implémenter

#### Interface utilisateur
- Formulaire structuré par sections :
  - Informations personnelles
  - Expérience professionnelle
  - Formation
  - Compétences
  - Langues
  - Centres d'intérêt
  - Références
- Sélection de modèles de CV professionnels
- Éditeur WYSIWYG avec prévisualisation
- Personnalisation du style (couleurs, polices, mise en page)
- Export en PDF haute qualité

#### Caractéristiques techniques
- Format A4 standard (210 x 297 mm)
- Plusieurs templates professionnels
- Système de sections réorganisables (drag & drop)
- Export PDF optimisé pour ATS (Applicant Tracking Systems)
- Version imprimable

#### Structure de données proposée
```typescript
interface Resume {
  id: string;
  user_id: string;
  title: string;
  template_id: string;
  personal_info: {
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    address?: string;
    city?: string;
    postal_code?: string;
    country?: string;
    website?: string;
    linkedin?: string;
    github?: string;
    photo?: string;
  };
  professional_summary?: string;
  experience: Array<{
    id: string;
    company: string;
    position: string;
    location?: string;
    start_date: string;
    end_date?: string;
    current: boolean;
    description: string;
    achievements?: string[];
  }>;
  education: Array<{
    id: string;
    institution: string;
    degree: string;
    field?: string;
    start_date: string;
    end_date?: string;
    grade?: string;
    description?: string;
  }>;
  skills: Array<{
    id: string;
    name: string;
    category?: string;
    level?: number; // 1-5
  }>;
  languages: Array<{
    id: string;
    language: string;
    level: string; // Débutant, Intermédiaire, Avancé, Natif
  }>;
  certifications?: Array<{
    id: string;
    name: string;
    issuer: string;
    date: string;
    expiry_date?: string;
    credential_id?: string;
  }>;
  projects?: Array<{
    id: string;
    name: string;
    description: string;
    technologies?: string[];
    url?: string;
    date?: string;
  }>;
  interests?: string[];
  references?: Array<{
    id: string;
    name: string;
    position: string;
    company: string;
    email?: string;
    phone?: string;
  }>;
  style_config: {
    template: string;
    primary_color?: string;
    secondary_color?: string;
    font_head?: string;
    font_body?: string;
    spacing?: 'compact' | 'normal' | 'spacious';
    photo_style?: 'round' | 'square' | 'none';
  };
  created_at: string;
  updated_at: string;
}
```

#### Fonctionnalités avancées (futures)
- Lettres de motivation associées
- Gestion des candidatures
- Partage de CV via lien public
- Statistiques de visualisation
- Suggestions d'amélioration basées sur les meilleures pratiques ATS

#### Intégration avec l'architecture existante
- Réutiliser le système de templates
- Adapter `EditorStudio` pour l'édition de CV
- Utiliser `htmlExporter` pour générer le PDF
- Intégrer avec le dashboard (nouvelle section "Mes CV")
- Partager le système d'authentification

---

## 🏗️ Architecture Proposée

### Nouvelle structure de tables Supabase

```sql
-- Table pour les bannières
CREATE TABLE banners (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  template_id text NOT NULL,
  data jsonb DEFAULT '{}'::jsonb,
  style_config jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Table pour les CV
CREATE TABLE resumes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  template_id text NOT NULL,
  personal_info jsonb DEFAULT '{}'::jsonb,
  professional_summary text,
  experience jsonb DEFAULT '[]'::jsonb,
  education jsonb DEFAULT '[]'::jsonb,
  skills jsonb DEFAULT '[]'::jsonb,
  languages jsonb DEFAULT '[]'::jsonb,
  certifications jsonb DEFAULT '[]'::jsonb,
  projects jsonb DEFAULT '[]'::jsonb,
  interests jsonb DEFAULT '[]'::jsonb,
  references jsonb DEFAULT '[]'::jsonb,
  style_config jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
```

### Nouveaux composants à créer

1. **BannerEditor** (`src/components/banner/BannerEditor.tsx`)
   - Éditeur de bannière avec prévisualisation
   - Formulaire de saisie rapide
   - Sélection de templates

2. **BannerPreview** (`src/components/banner/BannerPreview.tsx`)
   - Prévisualisation de la bannière en temps réel
   - Dimensions LinkedIn standard

3. **ResumeEditor** (`src/components/resume/ResumeEditor.tsx`)
   - Éditeur de CV avec sections modulaires
   - Formulaire structuré
   - Prévisualisation

4. **ResumePreview** (`src/components/resume/ResumePreview.tsx`)
   - Prévisualisation du CV format A4
   - Export PDF

5. **BannerTemplateSelector** (`src/components/banner/BannerTemplateSelector.tsx`)
   - Sélection de templates de bannières

6. **ResumeTemplateSelector** (`src/components/resume/ResumeTemplateSelector.tsx`)
   - Sélection de templates de CV

### Nouveaux fichiers de données

1. **Banner Templates** (`src/data/bannerTemplates.ts`)
   - Collection de templates de bannières LinkedIn

2. **Resume Templates** (`src/data/resumeTemplates.ts`)
   - Collection de templates de CV professionnels

---

## 📝 Notes d'implémentation

### Priorités
1. **Phase 1** : Création de CV (fonctionnalité la plus demandée)
2. **Phase 2** : Création de bannières (complémentaire)

### Points d'attention
- Réutiliser au maximum l'infrastructure existante
- Maintenir la cohérence de l'UI/UX avec le reste de l'application
- Optimiser l'export PDF pour les CV (qualité, taille de fichier)
- Assurer la compatibilité ATS pour les CV
- Gérer les dimensions spécifiques (bannières LinkedIn : 1584x396px)

### Références techniques
- **Canva API** : Pour intégration éventuelle d'outils de design
- **PDF Generation** : Utiliser `jsPDF` ou `pdfmake` pour les exports
- **Image Export** : Utiliser `html2canvas` pour exporter les bannières en PNG

---

## 🎯 Objectifs utilisateur

### Pour les bannières
- Créer une bannière LinkedIn professionnelle en < 2 minutes
- Personnaliser facilement sans compétences en design
- Exporter en haute qualité pour LinkedIn

### Pour les CV
- Créer un CV professionnel complet
- Choisir parmi plusieurs templates adaptés
- Exporter en PDF optimisé pour les candidatures
- Facilement modifiable et réutilisable

---

*Document créé le : 2025-01-XX*  
*Dernière mise à jour : 2025-01-XX*

