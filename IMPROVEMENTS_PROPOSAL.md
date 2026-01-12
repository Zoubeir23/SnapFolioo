# Propositions d'Améliorations - SnapFolioo

Ce document présente une analyse détaillée et des recommandations pour l'amélioration des fonctionnalités CV, Bannières et Exports de SnapFolioo.

## 1. Exports & Téléchargements (Correctifs et Optimisations)

### État Actuel
- **Problème :** Les exports PDF et Image peuvent contenir des artefacts (numéros de page navigateur, liens, filigranes non désirés).
- **Problème :** Les dimensions des bannières exportées ne correspondent pas toujours aux standards stricts (ex: LinkedIn 1584x396px).

### Solutions Implémentées
- **CV PDF :** Ajout de directives CSS `@media print` pour supprimer les marges par défaut, les en-têtes/pieds de page du navigateur et forcer les sauts de page corrects (`page-break-after: always`).
- **Bannières :** Refonte de la logique d'export pour capturer le canvas à haute résolution (`scale: 2`) puis le redimensionner précisément à 1584x396px avec un lissage de haute qualité.

### Recommandations Futures
- **Génération Serveur (Backend) :** Pour une fiabilité à 100% (indépendante du navigateur client), implémenter une génération PDF via une API (ex: Puppeteer/Playwright headless sur le serveur). Cela garantit que le rendu est identique pour tous les utilisateurs.
- **Formats Vectoriels :** Proposer un export SVG pour les bannières pour une qualité infinie.

## 2. Fonctionnalités CV

### Améliorations UX (Quick Wins)
- **Édition Inline :** Permettre de cliquer directement sur le texte dans l'aperçu pour le modifier (WYSIWYG réel), plutôt que de passer uniquement par le formulaire latéral.
- **Drag & Drop Sections :** Implémenter le réordonnancement des sections (Expériences, Projets, Compétences) via glisser-déposer.
- **Aperçu Mobile :** Améliorer la vue mobile de l'éditeur pour qu'elle soit plus utilisable sur petits écrans (actuellement masquée ou compacte).

### Nouvelles Fonctionnalités
- **Mode "Projet" :** (Déjà implémenté) Ajout d'une section dédiée pour détailler les projets réalisés (portfolio linké au CV).
- **IA Assistant :**
    - **Reformulation :** "Rendre plus professionnel" pour les descriptions de poste.
    - **Mots-clés ATS :** Analyse du CV par rapport à une offre d'emploi pour suggérer des mots-clés manquants.
- **Variantes de CV :** Permettre de dupliquer un CV pour en faire une version "Tech", une version "Management", etc.

### Stratégie Premium
- **Templates Avancés :** Réserver les designs les plus complexes (Executive, Creative) aux utilisateurs Premium.
- **Analytiques :** Suivi des vues si le CV est partagé via un lien public (déjà en place pour le portfolio global).

## 3. Fonctionnalités Bannières

### Refonte UX
- **Canvas Interactif :** Améliorer le drag & drop des éléments (images, textes, stickers) avec des guides d'alignement magnétiques.
- **Gestion des Calques :** Ajouter un panneau de calques complet pour verrouiller, masquer ou réordonner les éléments (Z-index).

### Contenu & Personnalisation
- **Bibliothèque d'Assets :** Intégrer une banque d'images libres de droits (Unsplash API) et d'icônes vectorielles directement dans l'éditeur.
- **Branding Kit :** Permettre à l'utilisateur de sauvegarder sa palette de couleurs et ses polices pour les appliquer en un clic sur toutes ses bannières.

### Différenciation (vs Canva)
- **Focus Carrière :** Templates spécifiquement conçus pour mettre en avant : "Open to Work", "Freelance disponible", "Expertise [Domaine]".
- **Cohérence :** Bouton "Générer Bannière depuis CV" qui reprend automatiquement les couleurs et la photo du CV existant.

## 4. Recommandations Business

### Priorités de Développement
1.  **Fiabilité (Exports) :** C'est la base de la valeur perçue. (Fait/En cours)
2.  **Rétention :** Fonctionnalités "Carrière" (CV multiples, mises à jour faciles).
3.  **Acquisition :** Outils gratuits limités (Bannière gratuite avec watermark) pour attirer le trafic.

### Quick Wins Techniques
- **Performance :** Lazy loading des templates de bannières et de CV.
- **Accessibilité :** S'assurer que les CV générés (HTML/PDF) sont lisibles par les lecteurs d'écran.

### Levier de Conversion Premium
- **Export Haute Définition :** PDF vectoriel, PNG @4x.
- **Suppression du Branding :** "Powered by SnapFolioo" uniquement en gratuit.
- **Domaine Personnalisé :** Pour le lien du CV en ligne (ex: `cv.mon-nom.com`).
