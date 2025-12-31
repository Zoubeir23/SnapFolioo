# 📊 Vérifier les Logs Supabase pour l'Erreur 500

## 🎯 Objectif

Trouver l'erreur exacte dans les logs Supabase pour comprendre pourquoi le callback OAuth retourne une erreur 500.

## 📋 Étapes

### Étape 1 : Accéder aux Logs

1. **Allez dans Supabase** : https://app.supabase.com
2. **Sélectionnez votre projet** : `SnapFolio` (vifwjazwfiysucvuffri)
3. **Dans le menu de gauche**, cliquez sur : **`Observability`** (ou **`Logs`**)
4. **Cliquez sur** : **`API Logs`** ou **`Edge Logs`**

### Étape 2 : Filtrer les Logs

1. **Cherchez les filtres** en haut de la page
2. **Filtrez par** :
   - **Path** : `/auth/v1/callback`
   - **Status** : `500`
   - **Time Range** : Dernières 30 minutes (ou 1 heure)

### Étape 3 : Trouver l'Erreur

1. **Cherchez** la requête qui correspond à votre tentative de connexion
2. **Cliquez sur** la ligne d'erreur pour voir les détails
3. **Regardez** :
   - Le **message d'erreur** complet
   - Les **métadonnées** (metadata)
   - Le **body de la réponse** (response body)

### Étape 4 : Copier l'Erreur

1. **Copiez** le message d'erreur complet
2. **Partagez-moi** :
   - Le message d'erreur
   - Les métadonnées pertinentes
   - Toute information sur le Client Secret ou la configuration

## 🔍 Ce qu'on cherche

L'erreur pourrait être :
- `invalid_client` - Client Secret incorrect
- `redirect_uri_mismatch` - URI de redirection ne correspond pas
- `invalid_grant` - Code d'autorisation invalide
- `server_error` - Erreur côté Supabase
- Autre erreur spécifique

## 📸 Alternative : SQL Editor

Si vous ne trouvez pas dans les logs visuels :

1. **Allez dans** : `SQL Editor`
2. **Exécutez cette requête** :
   ```sql
   SELECT 
     timestamp,
     event_message,
     metadata
   FROM edge_logs
   WHERE path = '/auth/v1/callback'
     AND status_code = 500
   ORDER BY timestamp DESC
   LIMIT 5;
   ```

3. **Copiez** les résultats et partagez-moi

## ⚠️ Important

Les logs Supabase contiennent l'erreur **exacte** qui cause le 500. C'est la seule façon de savoir pourquoi ça ne fonctionne pas malgré une configuration correcte.

