## Guide d'implémentation SEO — SnapFolioo

Ce document explique comment utiliser le composant SEO déjà présent dans le projet et comment soumettre le `sitemap.xml` à Google Search Console.

1) Prérequis
 - `react-helmet-async` est déjà installé et configuré (vérifié dans `package.json`).
 - `HelmetProvider` est injecté dans `src/main.tsx` (déjà en place).

2) Utiliser le composant `SEO`
 - Composant : `src/components/common/SEO.tsx`
 - Exemple d'utilisation dans une page :

```tsx
import { SEO } from '../components/common/SEO';

export function MyPage() {
  return (
    <>
      <SEO
        title="Titre de la page"
        description="Description unique et concise pour cette page"
        url="https://snapfolioo.com/chemin-de-la-page"
        image="https://snapfolioo.com/og-image-page.png"
      />
      {/* Contenu de la page */}
    </>
  );
}
```

Conseils :
 - Fournissez un `title` unique et une `description` différente pour chaque route importante.
 - Ajoutez `canonical` via la prop `url` pour éviter le contenu dupliqué.
 - Pour les pages multi-langues, générez dynamiquement les balises `hreflang` (le composant SEO global gère les balises OG et JSON-LD par défaut).

3) Vérifier / améliorer le sitemap
 - Fichier : `public/sitemap.xml` (existe et a été étendu).
 - Assurez-vous que toutes les routes publiques (pages de portfolio, pages de CV, templates, studio) sont listées.
 - Mettez `lastmod` correctement pour les pages fréquemment mises à jour.

4) robots.txt
 - Fichier : `public/robots.txt` (mis à jour). Il référence `https://snapfolioo.com/sitemap.xml`.

5) Soumettre le sitemap à Google Search Console (procédure rapide)
 - Ouvrez https://search.google.com/search-console
 - Sélectionnez ou ajoutez la propriété correspondant à votre domaine (`https://snapfolioo.com`).
 - Dans le menu à gauche, allez sur "Sitemaps".
 - Collez `sitemap.xml` (seulement le chemin relatif : `sitemap.xml` ou l'URL complète) et cliquez sur "Submit".
 - Utilisez ensuite l'outil "URL Inspection" pour :
   - Vérifier une URL
   - Cliquer sur "Request Indexing" pour forcer Google à crawler rapidement les pages critiques.

6) Vérifications post-soumission
 - Coverage (Index) → vérifier les erreurs d'indexation.
 - Enhancements → vérifier les mises en évidence (rich results) si vous avez JSON-LD.
 - Robots.txt Tester → vérifier qu'aucune page critique n'est bloquée.
 - Use the Facebook Sharing Debugger & Twitter Card Validator to check OG/Twitter cards.

7) Recommandations complémentaires
 - Pour les pages publiques clés (templates, pages de portfolio publiques), envisagez le prerendering/SSG pour garantir le rendu complet du contenu au crawl.
 - Surveillez la Search Console pendant 1-2 semaines pour confirmer l'indexation et corriger les erreurs.
 - Ajoutez JSON-LD supplémentaires pour `BreadcrumbList`, `Person` ou `JobPosting` si pertinent.

8) Commandes utiles
 - Lancer le projet en local :
 ```bash
 npm install
 npm run dev
 ```
 - Builder pour la production :
 ```bash
 npm run build
 npm run preview
 ```

Si vous voulez, je peux :
 - parcourir le code et ajouter `SEO` aux pages restantes qui ne l'ont pas encore (ex: templates publiques),
 - préparer un script ou un rapport listant toutes les routes publiques manquantes dans le `sitemap.xml`.

Fin du guide.
