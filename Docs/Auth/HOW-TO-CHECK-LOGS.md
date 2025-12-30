# 📊 Comment Vérifier les Logs Supabase

## ⚠️ IMPORTANT : Les Logs ne sont PAS Accessibles via SQL

Les logs Supabase ne sont **pas** dans une table SQL. Ils sont accessibles uniquement via l'interface web de Supabase.

## 🎯 Méthode Correcte : Via l'Interface Supabase

### Étape 1 : Accéder aux Logs

1. Allez sur [app.supabase.com](https://app.supabase.com)
2. Sélectionnez votre projet **SnapFolio**
3. Dans le menu de gauche, cliquez sur **"Logs"** (icône de journal/feuille)
4. Vous verrez plusieurs onglets :
   - **API Logs** ⭐ (pour les erreurs d'authentification OAuth)
   - **Postgres Logs** (pour les erreurs de base de données)
   - **Edge Logs** (pour les logs du serveur)

### Étape 2 : Vérifier les API Logs (PRIORITAIRE pour OAuth)

1. Cliquez sur l'onglet **"API Logs"**
2. En haut à droite, sélectionnez **"Last 10 minutes"** ou **"Last 1 hour"**
3. Dans la barre de recherche, tapez : `oauth` ou `google` ou `500` ou `error`
4. Regardez les logs en **rouge** (ce sont les erreurs)
5. Cliquez sur une erreur pour voir les détails complets

### Étape 3 : Analyser une Erreur

Quand vous cliquez sur une erreur, vous verrez :
- **Timestamp** : Quand l'erreur s'est produite
- **Path** : Le chemin de la requête (ex: `/auth/v1/authorize`)
- **Method** : La méthode HTTP (GET, POST)
- **Status Code** : Le code d'erreur (500 dans votre cas)
- **Error Message** : Le message d'erreur détaillé
- **Request Details** : Les paramètres de la requête

### Étape 4 : Vérifier les Edge Logs (Alternative)

Si vous ne trouvez rien dans API Logs :

1. Cliquez sur l'onglet **"Edge Logs"**
2. Sélectionnez **"Last 10 minutes"**
3. Dans la barre de recherche, tapez : `auth` ou `google` ou `500`
4. Regardez les logs avec le statut **500**

## 🔍 Ce qu'il faut Chercher dans les Logs

### Erreurs Communes OAuth

1. **"redirect_uri_mismatch"**
   - L'URI de redirection ne correspond pas entre Google et Supabase
   - **Solution** : Vérifier que l'URI dans Google Cloud Console est exactement : `https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback`

2. **"invalid_client"**
   - Client ID ou Client Secret incorrect dans Supabase
   - **Solution** : Vérifier dans Supabase → Authentication → Providers → Google

3. **"access_denied"**
   - L'utilisateur n'est pas autorisé (écran de consentement)
   - **Solution** : Ajouter votre email dans "Test users" (Google Cloud Console)

4. **"unexpected_failure"** ou **"500"**
   - Erreur serveur générique
   - **Solution** : Regarder les détails de l'erreur dans les logs pour plus d'informations

5. **"invalid_grant"**
   - Le code d'autorisation est invalide ou expiré
   - **Solution** : Réessayer la connexion

## 📝 Informations à Me Fournir

Quand vous trouvez l'erreur dans les logs, partagez-moi :

1. **Le message d'erreur complet** (de la section "Error Message")
2. **Le chemin de la requête** (de la section "Path")
3. **Le code de statut** (de la section "Status Code")
4. **Les détails de la requête** (Request Details, si disponible)
5. **Le timestamp** (pour savoir quand c'est arrivé)

## 🚀 Guide Visuel

### Où Trouver les Logs

```
Supabase Dashboard
├── Menu de gauche
│   ├── Table Editor
│   ├── SQL Editor
│   ├── Authentication
│   ├── Storage
│   └── Logs ⭐ ← ICI !
│       ├── API Logs ⭐ (pour OAuth)
│       ├── Postgres Logs
│       └── Edge Logs
```

### Comment Filtrer les Logs

1. **Time Range** : Sélectionnez "Last 10 minutes" ou "Last 1 hour"
2. **Search Bar** : Tapez des mots-clés comme :
   - `oauth`
   - `google`
   - `auth`
   - `500`
   - `error`
3. **Status Filter** : Cliquez sur les filtres de statut (200, 400, 500, etc.)

## ⚡ Actions Rapides

1. ✅ Allez dans **Logs** → **API Logs**
2. ✅ Sélectionnez **"Last 10 minutes"**
3. ✅ Cherchez les erreurs en **rouge**
4. ✅ Cliquez sur une erreur pour voir les détails
5. ✅ Partagez-moi le message d'erreur complet

## 🆘 Si Vous Ne Voyez Aucun Log

1. Vérifiez que vous êtes sur le bon projet Supabase
2. Vérifiez que vous avez les permissions (owner/admin)
3. Essayez de déclencher l'erreur à nouveau (cliquez sur "Continuer avec Google")
4. Attendez quelques secondes et rafraîchissez les logs
