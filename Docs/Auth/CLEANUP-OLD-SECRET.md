# 🧹 Nettoyage de l'Ancien Secret OAuth

## 📋 Situation

Vous avez maintenant **2 secrets** dans Google Cloud Console :
- **Ancien** : Créé le 16 décembre (****t2Vh) - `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`
- **Nouveau** : Créé le 30 décembre (****HUIW) - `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`

## ✅ Actions à Faire

### 1. Dans le fichier `.env`

Assurez-vous que votre `.env` contient **UNIQUEMENT** le nouveau secret :

```env
# =============================================================================
# GOOGLE OAUTH2 (Pour authentification Google)
# =============================================================================

GOOGLE_CLIENT_ID=39391372540-i9u66ul2g42qgfm9ju5dmf823k6ea5d9.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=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
GOOGLE_CALLBACK_URL=https://vifwjazwfiysucvuffri.supabase.co/auth/v1/callback
```

**Si l'ancien secret est encore présent**, supprimez-le ou commentez-le :
```env
# ANCIEN SECRET (Désactivé le 30/12/2025) - NE PLUS UTILISER
# GOOGLE_CLIENT_SECRET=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

# NOUVEAU SECRET (Actif depuis le 30/12/2025)
GOOGLE_CLIENT_SECRET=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
```

### 2. Dans Google Cloud Console (IMPORTANT pour la sécurité)

**OUI, vous devez désactiver/supprimer l'ancien secret !**

1. Allez sur [Google Cloud Console](https://console.cloud.google.com)
2. **APIs & Services** → **Credentials**
3. Cliquez sur votre **OAuth 2.0 Client ID**
4. Dans la section **"Client secrets"**, vous verrez les 2 secrets :
   - **Ancien** (16 décembre) : ****t2Vh
   - **Nouveau** (30 décembre) : ****HUIW

5. Pour l'**ancien secret** (16 décembre) :
   - Cliquez sur **"Désactiver"** (bouton bleu)
   - **OU** cliquez sur l'icône **poubelle** pour le supprimer complètement

6. **Pourquoi ?**
   - Sécurité : L'ancien secret ne doit plus être utilisé
   - Éviter la confusion : Un seul secret actif à la fois
   - Bonnes pratiques : Rotation des secrets

### 3. Dans Supabase (Vérification)

1. Allez sur [app.supabase.com](https://app.supabase.com)
2. **Authentication** → **Providers** → **Google**
3. Vérifiez que le **Client Secret** est : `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`
4. Si ce n'est pas le cas, mettez à jour et cliquez sur **"Save"**

## 🎯 Résumé

- ✅ **`.env`** : Contient uniquement le nouveau secret
- ✅ **Google Cloud Console** : Désactiver/supprimer l'ancien secret
- ✅ **Supabase** : Vérifier que le nouveau secret est configuré

## ⚠️ Important

**Vous pouvez avoir plusieurs secrets actifs en même temps**, mais c'est une **mauvaise pratique de sécurité**. Il est recommandé de :
- Garder **un seul secret actif** à la fois
- Désactiver/supprimer les anciens secrets
- Utiliser la rotation des secrets pour la sécurité

Une fois ces actions effectuées, votre configuration OAuth sera propre et sécurisée !

