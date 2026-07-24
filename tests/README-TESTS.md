# Guide d'exécution des tests Playwright

## Tests de Design et Responsive

Ce fichier contient des tests complets pour vérifier :
- Le design et la cohérence visuelle
- La responsivité sur différentes tailles d'écran
- Les templates et leur sélection
- Le preview mobile

## Authentification Google

Les tests utilisent l'authentification Google avec le compte `Zoubeiribrahima@gmail.com`.

### Mode Headed (Recommandé pour la première fois)

Pour exécuter les tests en mode visible (headed) et permettre l'authentification manuelle :

```bash
npm run test:headed -- tests/design-responsive.spec.ts
```

**Important** : Lorsque la popup Google s'ouvre :
1. Sélectionnez le compte `Zoubeiribrahima@gmail.com`
2. Entrez votre mot de passe si demandé
3. Autorisez l'application
4. Les tests continueront automatiquement

### Mode UI (Interface graphique)

Pour une meilleure expérience de débogage :

```bash
npm run test:ui -- tests/design-responsive.spec.ts
```

### Mode normal (headless)

Une fois l'authentification configurée, vous pouvez exécuter les tests en mode headless :

```bash
npm test -- tests/design-responsive.spec.ts
```

## Tailles d'écran testées

Les tests vérifient la responsivité sur :
- Mobile Small (320x568)
- Mobile Medium (375x667)
- Mobile Large (414x896)
- Tablet (768x1024)
- Desktop Small (1024x768)
- Desktop Medium (1280x720)
- Desktop Large (1920x1080)

## Tests inclus

1. **Page d'authentification** : Vérifie que tous les éléments sont visibles et bien alignés
2. **Dashboard** : Vérifie la responsivité et l'absence de débordement horizontal
3. **Éditeur de Portfolio** : Vérifie la sidebar, le preview et la navigation mobile
4. **Cohérence visuelle** : Vérifie les couleurs, contrastes et espacements
5. **Mode sombre** : Vérifie que le toggle fonctionne correctement
6. **Templates** : Vérifie la sélection et l'affichage des templates
7. **Preview mobile** : Vérifie que le preview mobile fonctionne et est responsive

## Résolution des problèmes

### Les tests échouent avec "Authentification Google échouée"

1. Vérifiez que le serveur de développement est lancé : `npm run dev`
2. Exécutez les tests en mode headed pour voir ce qui se passe
3. Vérifiez que le compte Google est correctement configuré dans Supabase

### Les tests échouent avec "Element not visible"

1. Vérifiez que vous êtes bien connecté
2. Vérifiez que le portfolio existe ou peut être créé
3. Augmentez les timeouts dans le fichier de test si nécessaire

### Les tests échouent avec "Debordement horizontal"

1. Vérifiez les styles CSS pour les breakpoints
2. Vérifiez que `overflow-x: hidden` est appliqué au body
3. Vérifiez que les conteneurs ont `max-width: 100vw`


