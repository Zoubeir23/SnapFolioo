# 🔑 RÉCUPÉRER LA VRAIE CLÉ API SUPABASE

## Le problème

Vous avez une erreur : **Invalid API key**

Cela signifie que la clé dans `.env` n'est pas la bonne ou a expiré.

## ✅ Solution en 3 étapes

### Étape 1 : Aller sur Supabase

Ouvrez ce lien :
```
https://app.supabase.com/project/vifwjazwfiysucvuffri/settings/api
```

### Étape 2 : Copier les bonnes clés

Sur cette page, vous verrez :

1. **Project URL** : `https://vifwjazwfiysucvuffri.supabase.co`
2. **anon public** : Une LONGUE clé qui commence par `eyJ...`

**COPIEZ LA CLÉ `anon public` (celle qui commence par eyJ...)**

### Étape 3 : Remplacer dans .env

Ouvrez le fichier `.env` et remplacez la ligne 13 par la clé que vous venez de copier.

La ligne 13 doit ressembler à ça :
```
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZpZndqYXp3Zml5c3VjdnVmZnJpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzQ0MDQxMzAsImV4cCI6MjA0OTk4MDEzMH0.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

(La partie après le dernier point peut être différente)

### Étape 4 : Redémarrer

1. Arrêtez le serveur : **Ctrl+C**
2. Relancez : `npm run dev`
3. Testez l'inscription

## 📸 Capture d'écran

Si vous ne trouvez pas la clé, envoyez-moi une capture d'écran de la page :
```
https://app.supabase.com/project/vifwjazwfiysucvuffri/settings/api
```

Je vous dirai exactement quelle clé copier.
