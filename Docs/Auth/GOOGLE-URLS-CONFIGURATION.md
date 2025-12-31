# 🔗 URLs à Configurer dans Google Cloud Console

## 📋 Informations de Votre Projet

**Project ID Supabase** : `vifwjazwfiysucvuffri`  
**URL de Production** : `https://snapfolioo.com`

---

## 🔧 Configuration dans Google Cloud Console

### Étape 1 : Accéder à Google Cloud Console

1. Allez sur : https://console.cloud.google.com
2. Sélectionnez votre projet
3. **APIs & Services** → **Credentials**
4. Cliquez sur votre **OAuth 2.0 Client ID**

---

## ✅ Origines JavaScript Autorisées

Ajoutez **EXACTEMENT** ces URLs (une par ligne) :

```
https://snapfolioo.com
https://www.snapfolioo.com
http://localhost:5173
```

**Note** : 
- Pas de slash à la fin
- Pas d'espaces
- Une URL par ligne

---

## ✅ URI de Redirection Autorisés

Ajoutez **EXACTEMENT** cette URL :

```
https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback
```

**Important** :
- ⚠️ **UNE SEULE URL** pour Supabase
- Pas de slash à la fin
- Pas d'espaces
- C'est l'URL de callback de Supabase, pas de votre site

---

## 📝 Checklist de Configuration

1. **Origines JavaScript autorisées** :
   - [ ] `https://snapfolioo.com`
   - [ ] `https://www.snapfolioo.com`
   - [ ] `http://localhost:5173` (pour le développement local)

2. **URI de redirection autorisés** :
   - [ ] `https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback`

3. **Après avoir ajouté** :
   - [ ] Cliquez sur **"Enregistrer"**
   - [ ] Attendez 2-3 minutes (propagation)
   - [ ] Testez la connexion Google

---

## 🎯 Résumé Rapide

**Copiez-collez ces URLs dans Google Cloud Console :**

### Origines JavaScript :
```
https://snapfolioo.com
https://www.snapfolioo.com
http://localhost:5173
```

### URI de Redirection :
```
https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback
```

---

## ⚠️ Erreurs Courantes à Éviter

❌ **NE PAS** ajouter :
- `https://snapfolioo.com/**` (wildcards dans Origines JavaScript)
- `https://snapfolioo.com/auth/callback` (mauvais callback)
- Des espaces avant/après les URLs
- Des slashes à la fin

✅ **FAIRE** :
- URLs exactes sans wildcards (sauf pour Redirect URIs si nécessaire)
- Une URL par ligne
- Pas d'espaces
- Sauvegarder après chaque modification

