# CLAUDE.MD - Contexte du projet pour les assistants IA

## Présentation du projet

**Portfoli.io** est une application SaaS moderne permettant de créer et de gérer des portfolios professionnels. Développée avec React, TypeScript et Supabase, elle offre un éditeur visuel avec prévisualisation en temps réel et une conception adaptative multi-appareils.

## Architecture

### Technologies utilisées
- **Frontend** : React 18 + TypeScript + Vite
- **Style** : Tailwind CSS

- **Backend** : Supabase (PostgreSQL + Authentification)
- **Icônes** : Lucide React, Phosphor Icons
- **Polices** : Google Fonts (Manrope, Playfair Display)

### Structure des fichiers clés
```
src/
├── App.tsx # Composant principal de l'application, logique de routage
├── main.tsx # Point d'entrée de l'application
├── components/
│ ├── Auth.tsx # Interface d'authentification (connexion/inscription)
│ ├── Dashboard.tsx # Tableau de bord utilisateur, liste des portfolios
│ ├── Editor.tsx # Éditeur de portfolio principal barre latérale
│ └── PortfolioPreview.tsx # Composant d'aperçu en temps réel
├── contexts/
│ └── AuthContext.tsx # Gestion de l'état d'authentification
└── lib/

└── supabase.ts # Configuration du client Supabase
```

## Schéma de la base de données

### Table : `portfolios`
```sql
- id : uuid (clé primaire)
- user_id : uuid (clé étrangère vers auth.users)
- name : text
- data : jsonb (stocke tout le contenu du portefeuille)
- is_published : booléen
- created_at : timestamp
- updated_at : timestamp
```

**Politiques RLS** :

- Les utilisateurs peuvent uniquement lire/écrire leurs propres portefeuilles.

- Les portefeuilles publiés sont Accessible publiquement

## Structure des données du portefeuille

La colonne JSONB `data` contient :

```typescript

{
hero: {
backgroundImage: string

title: string

subtitle: string

ctaButtons: Array<{text, link, variant}>

},

profile: {

name: string

role: string

bio: string

email: string
phone: string
avatar: string

socials: Array<{platform, url, icon}>

},

services: Array<{icon, title, description}>,

skills: Array<{name, level}>,

portfolio: Array<{title, category, image, description}>,

experience: Array<{year, title, company, description}>,

testimonials: Array<{name, role, avatar, text, rating}>,

blog: Array<{title, date, category, excerpt, image}>,

style: {
primaryColor: string

secondaryColor: string

accentColor: string

fontHeading: string

fontBody: string

}
}
```

## Fonctionnalités et comportements clés

### Système de sauvegarde automatique

- Sauvegarde toutes les 2 secondes pendant l'édition (implémenté dans Editor.tsx)
- Affichage d'un indicateur d'état de sauvegarde
- Utilisation des mises à jour en temps réel de Supabase

### Système d'aperçu

- Trois vues pour appareils : ordinateur, tablette, mobile
- Rendu en temps réel pendant l'édition par l'utilisateur
- Gestion des points d'arrêt adaptatifs via Tailwind

### Flux d'authentification

1. L'utilisateur accède à Auth.tsx (connexion/inscription)

2. AuthContext gère l'état de la session

3. Dashboard.tsx s'affiche après une authentification réussie

4. Toutes les routes sont protégées par AuthContext

## Consignes de développement

### Ajout de fonctionnalités

1. **Nouvelles sections du portfolio** :

- Ajout à la barre latérale d'Editor.tsx

- Mise à jour du rendu de PortfolioPreview.tsx

- Extension des types de structures de données

2. **Modifications de la base de données** :

- Créer une migration dans `supabase/migrations/`

- Mettre à jour les interfaces TypeScript

- Tester les politiques RLS

3. **Style** :

- Utiliser les classes utilitaires Tailwind

- Respecter le système de couleurs existant (primaire/secondaire/accentuation)

- Garantir une conception responsive (approche mobile-first)

### Conventions de codage
- Utiliser TypeScript de manière stricte (pas de types `any`)

- Les composants sont fonctionnels grâce aux hooks

- Les composants doivent être dédiés et avoir une seule fonction

- Utiliser le client Supabase depuis `src/lib/supabase.ts`

## Variables d'environnement

Obligatoires dans `.env` :

```
VITE_SUPABASE_URL=votre_url_supabase
VITE_SUPABASE_ANON_KEY=votre_clé_anonyme
```

## Tâches courantes

### Lancer le serveur de développement
```bash
npm run dev
```

### Compiler pour la production
```bash
npm run Compilation

```

### Exécution des migrations de base de données
```bash
# Consultez le répertoire supabase/ pour les migrations
```

## Considérations de sécurité

- Toutes les requêtes Supabase sont soumises à des politiques RLS
- Jetons JWT gérés par l'authentification Supabase
- Validation côté client + RLS côté serveur
- Aucune donnée sensible dans le code client
- Protection CSRF via Supabase

## Limitations connues et améliorations futures

**Limitations actuelles** :

- Les images doivent être hébergées en externe (URL uniquement)

- Prise en charge des domaines personnalisés non disponible pour le moment

- Éditeur mono-utilisateur (pas de collaboration)

- Pas de versionnage/historique

**Fonctionnalités prévues** (extrait du fichier README) :

- Exportation au format HTML statique

- Modèles prédéfinis

- Domaines personnalisés

- Intégration d'analyse

- Téléchargement direct d'images

- Éditeur de blog complet

- Édition collaborative
- Gestion des versions
- Optimisation SEO automatique

## Conseils de débogage

1. **Problèmes d'authentification** : Consultez le tableau de bord Supabase pour les sessions utilisateur
2. **Enregistrer** Problèmes rencontrés : Vérifiez les politiques RLS et la correspondance de l’identifiant utilisateur.

3. Prévisualisation non mise à jour : Vérifiez les mises à jour de l’état React dans Editor.tsx.

4. Problèmes de style : Inspectez les classes Tailwind et vérifiez les points de rupture responsifs.

## Remarques importantes pour les assistants IA

- **Toujours lire les fichiers avant de les modifier : Utilisez l’outil de lecture sur les composants avant de suggérer des modifications.

- **Respectez les modèles existants : Suivez les schémas de composants établis.