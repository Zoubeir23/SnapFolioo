# Portfoli.io - Générateur de Portfolio Professionnel

Une application SaaS moderne permettant de créer et gérer des portfolios professionnels en quelques minutes.

## Fonctionnalités

### Authentification
- Inscription et connexion sécurisées avec Supabase
- Gestion automatique des sessions
- Interface utilisateur moderne et intuitive

### Gestion de Portfolios
- Création illimitée de portfolios
- Édition en temps réel avec prévisualisation instantanée
- Sauvegarde automatique toutes les 2 secondes
- Suppression de portfolios
- Publication/dépublication avec un clic

### Éditeur Visuel
- **Section Hero** : Image d'arrière-plan, titre, sous-titre, boutons d'action
- **Profil** : Nom, rôle, bio, email, téléphone, avatar, réseaux sociaux
- **Services & Compétences** : Liste de services avec icônes et compétences
- **Portfolio** : Galerie de projets avec images et catégories
- **Expérience** : Timeline du parcours professionnel
- **Témoignages** : Avis clients avec avatars
- **Blog** : Articles et actualités
- **Style** : Personnalisation des couleurs et typographies

### Prévisualisation Multi-device
- Vue desktop, tablet et mobile
- Rendu en temps réel des modifications
- Design responsive automatique

### Design Premium
- Interface utilisateur élégante et moderne
- Animations fluides et micro-interactions
- Thème sombre/clair
- Palette de couleurs personnalisables
- Typographies Google Fonts (Manrope & Playfair Display)
- Icônes Phosphor Icons

## Technologies Utilisées

- **Frontend** : React 18, TypeScript, Vite
- **Styling** : Tailwind CSS
- **Base de données** : Supabase PostgreSQL
- **Authentification** : Supabase Auth
- **Icons** : Lucide React, Phosphor Icons
- **Fonts** : Google Fonts (Manrope, Playfair Display)

## Structure de la Base de Données

### Table `portfolios`
- Stockage de tous les portfolios utilisateurs
- Données structurées en JSONB pour flexibilité
- Row Level Security (RLS) activé pour la sécurité
- Chaque utilisateur peut uniquement accéder à ses propres portfolios
- Les portfolios publiés sont visibles publiquement

## Installation

1. Les dépendances sont déjà installées
2. Les variables d'environnement Supabase sont configurées dans `.env`
3. La base de données est migrée et prête à l'emploi

## Utilisation

L'application démarre automatiquement. Voici le parcours utilisateur :

1. **Inscription/Connexion** : Créez un compte ou connectez-vous
2. **Dashboard** : Vue d'ensemble de vos portfolios
3. **Créer un Portfolio** : Cliquez sur "Nouveau Portfolio"
4. **Éditer** : Personnalisez chaque section via la barre latérale
5. **Prévisualiser** : Visualisez en temps réel sur différents appareils
6. **Publier** : Activez la publication pour rendre votre portfolio public

## Sécurité

- Authentification sécurisée avec Supabase
- Row Level Security (RLS) sur toutes les tables
- Validation côté client et serveur
- Sessions sécurisées avec JWT
- Protection CSRF intégrée

## Améliorations Futures

- Export en HTML statique
- Templates de portfolios pré-conçus
- Domaines personnalisés
- Analytics intégrés
- Upload d'images direct
- Éditeur de blog complet
- Mode collaboratif
- Versions et historique
- SEO automatique
