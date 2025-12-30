# Guide de Déploiement sur Vercel - SnapFolioo

## 🚀 Déploiement avec votre domaine snapfolioo.com

### Étape 1 : Préparer le projet

1. **Vérifier les variables d'environnement**
   - Créez un fichier `.env.production` avec vos variables Supabase :
   ```
   VITE_SUPABASE_URL=votre_url_supabase
   VITE_SUPABASE_ANON_KEY=votre_clé_anonyme
   ```

2. **Vérifier que le build fonctionne localement**
   ```bash
   npm run build
   ```

### Étape 2 : Connecter le projet à Vercel

#### Option A : Via l'interface Vercel (Recommandé)

1. **Aller sur [vercel.com](https://vercel.com)**
   - Connectez-vous avec votre compte GitHub/GitLab/Bitbucket

2. **Importer votre projet**
   - Cliquez sur "Add New..." → "Project"
   - Importez votre repository GitHub
   - Vercel détectera automatiquement Vite

3. **Configurer les variables d'environnement**
   - Dans "Environment Variables", ajoutez :
     - `VITE_SUPABASE_URL` = votre URL Supabase
     - `VITE_SUPABASE_ANON_KEY` = votre clé anonyme Supabase
   - Si vous utilisez OpenAI :
     - `VITE_OPENAI_API_KEY` = votre clé API OpenAI (optionnel)

4. **Configurer le domaine personnalisé**
   - Allez dans "Settings" → "Domains"
   - Ajoutez `snapfolioo.com`
   - Vercel configurera automatiquement les DNS

5. **Déployer**
   - Cliquez sur "Deploy"
   - Vercel construira et déploiera automatiquement

#### Option B : Via la CLI Vercel

1. **Installer Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Se connecter**
   ```bash
   vercel login
   ```

3. **Déployer**
   ```bash
   vercel
   ```

4. **Configurer le domaine**
   ```bash
   vercel domains add snapfolioo.com
   ```

### Étape 3 : Configuration DNS

Si Vercel ne configure pas automatiquement les DNS :

1. **Aller dans votre panneau Vercel**
   - Settings → Domains → snapfolioo.com

2. **Configurer les enregistrements DNS**
   - Ajoutez un enregistrement A pointant vers les IPs Vercel
   - Ou utilisez les enregistrements CNAME fournis par Vercel

### Étape 4 : Vérifier le déploiement

1. **Vérifier que l'application fonctionne**
   - Visitez `https://snapfolioo.com`
   - Testez l'authentification
   - Testez la création de portfolios

2. **Vérifier les variables d'environnement**
   - Assurez-vous que toutes les variables sont bien configurées
   - Redéployez si nécessaire

### Étape 5 : Configuration Supabase

1. **Autoriser le domaine dans Supabase**
   - Allez dans Supabase Dashboard → Authentication → URL Configuration
   - Ajoutez `https://snapfolioo.com` dans "Redirect URLs"
   - Ajoutez `https://snapfolioo.com` dans "Site URL"

### 🔧 Dépannage

**Problème : Build échoue**
- Vérifiez que toutes les dépendances sont installées
- Vérifiez les erreurs dans les logs Vercel

**Problème : Variables d'environnement non chargées**
- Vérifiez que les variables commencent par `VITE_`
- Redéployez après avoir ajouté les variables

**Problème : Authentification ne fonctionne pas**
- Vérifiez que le domaine est bien configuré dans Supabase
- Vérifiez les URLs de redirection

**Problème : Domaine ne fonctionne pas**
- Vérifiez la configuration DNS
- Attendez la propagation DNS (peut prendre jusqu'à 48h)

### 📝 Notes importantes

- Le fichier `vercel.json` est déjà configuré pour votre projet
- Les routes SPA sont configurées pour rediriger vers `index.html`
- Les headers de sécurité sont configurés
- Le cache des assets est optimisé

### 🎉 C'est prêt !

Une fois déployé, votre application sera accessible sur `https://snapfolioo.com`

