# 🚀 Déploiement Rapide sur Vercel - SnapFolioo

## Étapes Rapides

### 1. Préparer le code
```bash
# Vérifier que tout fonctionne
npm run build
```

### 2. Aller sur Vercel
1. Visitez [vercel.com](https://vercel.com)
2. Connectez-vous avec GitHub/GitLab
3. Cliquez sur "Add New..." → "Project"
4. Importez votre repository

### 3. Configurer les Variables d'Environnement
Dans Vercel, allez dans "Settings" → "Environment Variables" et ajoutez :

```
VITE_SUPABASE_URL = votre_url_supabase
VITE_SUPABASE_ANON_KEY = votre_clé_anonyme
VITE_APP_URL = https://snapfolioo.com
```

⚠️ **IMPORTANT** : `VITE_APP_URL` doit être l'URL de production (avec https://) pour que l'authentification OAuth fonctionne correctement.

### 4. Ajouter votre Domaine
1. Allez dans "Settings" → "Domains"
2. Cliquez sur "Add Domain"
3. Entrez : `snapfolioo.com`
4. Suivez les instructions DNS (Vercel les configure souvent automatiquement)

### 5. Déployer
- Cliquez sur "Deploy"
- Attendez la fin du build
- Votre site sera en ligne !

### 6. Configurer Supabase pour la Production

#### A. Configuration des URLs de Redirection
1. Allez dans **Supabase Dashboard**
2. **Authentication → URL Configuration**
3. Ajoutez dans **"Redirect URLs"** :
   ```
   https://snapfolioo.com/**
   https://www.snapfolioo.com/**
   https://snapfolioo.vercel.app/**
   ```
4. **Site URL** : `https://snapfolioo.com`

#### B. Configuration Google OAuth (IMPORTANT!)
1. Allez sur [Google Cloud Console](https://console.cloud.google.com)
2. Sélectionnez votre projet OAuth
3. **APIs & Services → Credentials**
4. Cliquez sur votre "OAuth 2.0 Client ID"
5. Dans **"Authorized JavaScript origins"**, ajoutez :
   ```
   https://snapfolioo.com
   https://www.snapfolioo.com
   https://snapfolioo.vercel.app
   ```
6. Dans **"Authorized redirect URIs"**, ajoutez :
   ```
   https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback
   https://snapfolioo.com/auth/callback
   https://www.snapfolioo.com/auth/callback
   ```

7. Cliquez sur **"Save"**

#### C. Vérifier les Paramètres Supabase
1. Dans Supabase: **Authentication → Providers → Google**
2. Vérifiez que :
   - ✅ **Enabled** est activé
   - ✅ **Client ID** est rempli
   - ✅ **Client Secret** est rempli
3. Sauvegardez si vous avez fait des changements

## ✅ C'est tout !

Votre application sera accessible sur **https://snapfolioo.com**

## 🔧 Si vous avez des problèmes

### Problèmes de Build
- **Build échoue** : Vérifiez les logs dans Vercel
- **Variables non chargées** : Redéployez après avoir ajouté les variables
- **Erreurs TypeScript** : Lancez `npm run build` en local pour identifier les erreurs

### Problèmes de Domaine
- **Domaine ne fonctionne pas** : Vérifiez la configuration DNS (peut prendre jusqu'à 48h)
- **SSL non activé** : Attendez quelques minutes, Vercel active SSL automatiquement

### Problèmes d'Authentification Google

#### Erreur "redirect_uri_mismatch"
✅ **Solution** : Vérifiez que les URLs dans Google Cloud Console correspondent EXACTEMENT à :
```
https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback
```

#### Erreur "origin_mismatch"
✅ **Solution** : Ajoutez votre domaine dans "Authorized JavaScript origins" sur Google Cloud Console

#### "Unauthorized client"
✅ **Solution** :
1. Vérifiez que le Client ID et Secret dans Supabase sont corrects
2. Régénérez les credentials si nécessaire dans Google Cloud Console

#### Google Auth fonctionne en local mais pas en production
✅ **Solution** :
1. Vérifiez les Redirect URLs dans Supabase (section 6.A)
2. Ajoutez TOUS les domaines dans Google Cloud Console (section 6.B)
3. Attendez 5-10 minutes pour la propagation des changements

## 📝 Checklist Finale

Avant de mettre en production, vérifiez :

- [ ] Variables d'environnement configurées dans Vercel
- [ ] Build réussit sans erreur (`npm run build`)
- [ ] Redirect URLs configurées dans Supabase
- [ ] Google OAuth configuré avec les bonnes URLs
- [ ] Domaine personnalisé configuré
- [ ] SSL actif (cadenas vert dans le navigateur)
- [ ] Test de connexion avec Google en production
- [ ] Test de connexion par email en production

