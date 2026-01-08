# Guide d'utilisation de l'Éditeur de Bannières (LinkedIn)

SnapFolioo intègre désormais un éditeur de bannières LinkedIn complet, fidèle au design system "LinkRefine".

## Architecture du module

Le code source se trouve dans `src/components/banner_new/` :

- **`BannerEditor.tsx`** : Le composant principal qui gère l'état de la bannière et orchestre les panneaux.
- **`BannerTemplateSelector.tsx`** : La modale de sélection de modèle au démarrage.
- **`layout/`** : Contient les composants structurels :
  - `Sidebar.tsx` : La barre de navigation gauche.
  - `Canvas.tsx` : La zone de prévisualisation centrale.
  - `TopBar.tsx` : La barre d'action supérieure.
- **`panels/`** : Les panneaux d'édition pour chaque onglet :
  - `ProfilePanel.tsx` : Édition des textes (Titre, Sous-titre).
  - `BackgroundPanel.tsx` : Choix du fond (Couleurs unies, Dégradés).
  - `ImagesPanel.tsx` : Galerie et upload d'images.
  - `IconsPanel.tsx` : Bibliothèques d'icônes / stickers.
  - `LayersPanel.tsx` : Gestion des calques (suppression).
  - `TemplatesPanel.tsx` : Changement de modèle à la volée.
- **`data/`** : Les données statiques (Templates, Icônes).

## Fonctionnalités

1. **Création** : Depuis le Dashboard, cliquez sur "Créer une bannière".
2. **Modèles** : Choisissez parmi une sélection de modèles professionnels ou commencez avec une bannière vierge.
3. **Personnalisation** :
   - Changez les couleurs de fond (Palette officielle LinkedIn).
   - Ajoutez des images et des icônes par simple clic.
   - Les éléments ajoutés peuvent être déplacés (support drag & drop à venir via `react-dnd` si nécessaire, actuellement simulé).
4. **Calques** : Visualisez et supprimez les éléments ajoutés via le panneau "Calques".

## Tests et Validation

Pour valider le rendu visuel :
1. Lancer l'application (`npm run dev`).
2. Créer une nouvelle bannière.
3. Vérifier que la sidebar affiche bien toutes les icônes.
4. Tester le changement de couleur de fond.
5. Ajouter une icône "Étoile" et vérifier qu'elle apparait sur le Canvas.
6. Tester la suppression d'un calque.

## Design System

Les couleurs utilisées respectent la charte définie dans le dossier Figma :
- **Primaire** : Science Blue (`#0A66C2`)
- **Fond sombre** : Black Pearl (`#040C13`)
- **Texte** : Slate 900 (`#0f172a`)

---
*Dernière mise à jour : Janvier 2026*
