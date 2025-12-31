# 📊 Comment Accéder aux Logs Supabase (Interface Graphique)

## ⚠️ Important

Les logs Supabase **ne sont pas accessibles via SQL**. Il faut utiliser l'interface graphique.

## 📋 Étapes pour Accéder aux Logs

### Méthode 1 : Via Observability (Recommandé)

1. **Allez dans Supabase** : https://app.supabase.com
2. **Sélectionnez votre projet** : `SnapFolio`
3. **Dans le menu de gauche**, cherchez : **`Observability`**
   - Si vous ne voyez pas "Observability", cherchez **`Logs`** directement
4. **Cliquez sur** : **`Logs`** ou **`API Logs`**
5. **Vous verrez** une liste de toutes les requêtes

### Méthode 2 : Via le Menu Principal

1. **Dans le menu de gauche**, cherchez une icône de **graphique** ou **logs**
2. **Cliquez dessus**
3. **Sélectionnez** : **`API Logs`** ou **`Edge Logs`**

### Méthode 3 : Via l'URL Directe

1. **Allez sur** : 
   ```
   https://app.supabase.com/project/vifwjazwfiysucvuffri/logs/explorer
   ```
2. **Remplacez** `vifwjazwfiysucvuffri` par votre Project ID si différent

## 🔍 Filtrer les Logs pour Trouver l'Erreur 500

Une fois dans les logs :

1. **Cherchez les filtres** en haut de la page
2. **Filtrez par** :
   - **Path** : `/auth/v1/callback`
   - **Status** : `500`
   - **Time Range** : Dernières 30 minutes ou 1 heure
3. **Cliquez sur** une ligne d'erreur pour voir les détails
4. **Regardez** :
   - Le **message d'erreur** complet
   - Les **métadonnées** (metadata)
   - Le **body de la réponse**

## 📸 À Quoi Ça Ressemble

L'interface des logs ressemble à un tableau avec :
- **Timestamp** (date/heure)
- **Method** (GET, POST, etc.)
- **Path** (le chemin de la requête)
- **Status** (200, 500, etc.)
- **Duration** (durée de la requête)

## 🎯 Ce qu'on Cherche

Cliquez sur la ligne avec :
- **Path** : `/auth/v1/callback`
- **Status** : `500`
- **Timestamp** : Récent (votre dernière tentative)

Puis **copiez** le message d'erreur complet et **partagez-le moi**.

## ⚠️ Si Vous Ne Trouvez Pas les Logs

1. **Vérifiez** que vous êtes sur le bon projet
2. **Cherchez** dans le menu : `Logs`, `API Logs`, `Edge Logs`, ou `Observability`
3. **Contactez le support Supabase** si vous ne trouvez toujours pas

