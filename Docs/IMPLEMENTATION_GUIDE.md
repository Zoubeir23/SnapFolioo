# Architecture Service Layer - Guide d'Implémentation

## 🎯 Vue d'Ensemble

Cette nouvelle architecture sépare clairement les responsabilités:
- **Services**: Logique métier et interactions BDD
- **Hooks**: État réactif et actions utilisateur
- **Components**: Interface utilisateur pure

## 📦 Structure Créée

```
src/
├── types/
│   └── resume.types.ts          ✅ Types enrichis avec status, version, analytics
│
├── services/
│   └── resume.service.ts        ✅ Service complet CRUD + quotas + workflows
│
├── hooks/
│   ├── useResumes.ts            ✅ Hook React pour gérer les CV
│   └── useDashboardStats.ts     ✅ Hook pour stats globales
│
└── components/dashboard/
    ├── DashboardStats.tsx       ✅ KPIs en temps réel
    ├── RecentActivity.tsx       ✅ Dernières actions
    └── QuickActions.tsx         ✅ Boutons création rapide
```

## 🚀 Utilisation dans Dashboard

### Exemple Simple

```tsx
import { useResumes } from '../../hooks/useResumes';
import { useDashboardStats } from '../../hooks/useDashboardStats';
import { DashboardStatsComponent } from './DashboardStats';
import { RecentActivityComponent } from './RecentActivity';
import { QuickActions } from './QuickActions';

export function Dashboard() {
  // Hook pour les CV avec toutes les actions
  const { resumes, loading, pagination, quota, actions } = useResumes({
    status: ['draft', 'published'], // Exclure les archivés
  });

  // Hook pour les stats globales
  const { stats, loading: statsLoading } = useDashboardStats();

  // Créer un nouveau CV
  const handleCreateResume = async () => {
    const newResume = await actions.createResume({
      title: 'Mon Nouveau CV',
      template_id: 'modern-classic',
      personal_info: {
        first_name: 'John',
        last_name: 'Doe',
        email: 'john@example.com',
      },
    });
    
    if (newResume) {
      console.log('CV créé:', newResume.id);
    }
  };

  // Dupliquer un CV
  const handleDuplicate = async (resumeId: string) => {
    await actions.duplicateResume(resumeId, 'Copie de mon CV');
  };

  // Publier un CV
  const handlePublish = async (resumeId: string) => {
    await actions.publishResume(resumeId);
  };

  return (
    <div className="p-8">
      {/* Statistiques */}
      <DashboardStatsComponent stats={stats} loading={statsLoading} />
      
      {/* Actions Rapides */}
      <QuickActions 
        onCreateResume={handleCreateResume}
        onCreatePortfolio={createPortfolio}
        onCreateBanner={createBanner}
      />
      
      {/* Activité Récente */}
      {stats && (
        <RecentActivityComponent 
          activities={stats.recentActivity} 
          loading={statsLoading} 
        />
      )}
      
      {/* Liste des CV */}
      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">Mes CV ({resumes.length})</h2>
        
        {/* Quota */}
        {quota && (
          <p className="text-sm text-neutral-600 mb-4">
            {quota.current} / {quota.limit} CV utilisés
          </p>
        )}
        
        {/* Grille de CV */}
        <div className="grid grid-cols-3 gap-4">
          {resumes.map((resume) => (
            <div key={resume.id} className="border p-4 rounded">
              <h3>{resume.title}</h3>
              <p className="text-sm text-neutral-500">
                Status: {resume.status}
              </p>
              
              <div className="mt-2 space-x-2">
                <button onClick={() => actions.updateResume(resume.id, { title: 'Nouveau titre' })}>
                  Éditer
                </button>
                <button onClick={() => handleDuplicate(resume.id)}>
                  Dupliquer
                </button>
                {resume.status === 'draft' && (
                  <button onClick={() => handlePublish(resume.id)}>
                    Publier
                  </button>
                )}
                <button onClick={() => actions.archiveResume(resume.id)}>
                  Archiver
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div className="mt-4 flex gap-2">
            {Array.from({ length: pagination.totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => actions.goToPage(i + 1)}
                className={pagination.page === i + 1 ? 'font-bold' : ''}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
```

## 🎨 Workflows UX Avancés

### 1. Duplication avec Popup

```tsx
const handleDuplicateWithPrompt = async (resumeId: string) => {
  const newTitle = prompt('Nouveau titre du CV:');
  if (!newTitle) return;
  
  const duplicate = await actions.duplicateResume(resumeId, newTitle);
  if (duplicate) {
    // Ouvrir l'éditeur automatiquement
    navigate(`/resume/${duplicate.id}/edit`);
  }
};
```

### 2. Publication avec Validation

```tsx
const handlePublishWithValidation = async (resumeId: string) => {
  // Récupérer le CV
  const resume = resumes.find(r => r.id === resumeId);
  if (!resume) return;
  
  // Vérifier les champs obligatoires
  const missingFields = [];
  if (!resume.personal_info?.first_name) missingFields.push('Prénom');
  if (!resume.personal_info?.email) missingFields.push('Email');
  if (!resume.professional_summary) missingFields.push('Résumé professionnel');
  
  if (missingFields.length > 0) {
    alert(`Champs manquants: ${missingFields.join(', ')}`);
    return;
  }
  
  // Publier
  const success = await actions.publishResume(resumeId);
  if (success) {
    // Afficher le lien de preview
    alert(`CV publié! Voir: /cv/${resumeId}`);
  }
};
```

### 3. Archivage avec Confirmation

```tsx
const handleArchiveWithConfirm = async (resumeId: string, title: string) => {
  if (!confirm(`Archiver "${title}"? Il sera masqué de la liste principale.`)) {
    return;
  }
  
  await actions.archiveResume(resumeId);
};
```

## 📊 Service Methods Disponibles

### ResumeService (Static Methods)

```typescript
// Quota
await ResumeService.checkUserQuota(userId);

// CRUD
await ResumeService.getUserResumes(userId, filters, pagination);
await ResumeService.getResumeById(resumeId, userId);
await ResumeService.createResume(userId, data);
await ResumeService.updateResume(resumeId, userId, updates);

// Workflows
await ResumeService.duplicateResume(resumeId, userId, newTitle);
await ResumeService.changeStatus(resumeId, userId, 'published');
await ResumeService.archiveResume(resumeId, userId);
await ResumeService.deleteResume(resumeId, userId);

// Analytics
await ResumeService.incrementViews(resumeId);
await ResumeService.getUserStats(userId);
```

## 🔄 Migration depuis l'Ancien Code

### Avant (Dashboard.tsx - lignes 280-320)

```typescript
const loadResumes = useCallback(async () => {
  if (!user?.id) return;
  
  try {
    const { data, error } = await supabase
      .from('resumes')
      .select('*')
      .eq('user_id', user.id)
      .order('updated_at', { ascending: false })
      .limit(50);
    
    if (error) throw error;
    setResumes(data || []);
  } catch (error) {
    showToast('error', 'Erreur chargement');
  }
}, [user?.id]);
```

### Après (Avec useResumes)

```typescript
const { resumes, loading, actions } = useResumes();
// C'est tout! Plus besoin de gérer les states/errors manuellement
```

## 🎯 Bénéfices Immédiats

1. **Maintenabilité**: Dashboard passe de 2500 lignes → ~500 lignes
2. **Testabilité**: Services isolés = tests unitaires faciles
3. **Réutilisabilité**: Hooks utilisables dans n'importe quel composant
4. **Performance**: Optimisations centralisées (pagination, cache)
5. **Type Safety**: TypeScript complet avec types enrichis
6. **UX**: Workflows métier (duplication, publication) prêts à l'emploi

## 📝 Prochaines Étapes

1. **Migration BDD** (optionnel mais recommandé):
```sql
ALTER TABLE resumes 
  ADD COLUMN status VARCHAR(20) DEFAULT 'draft',
  ADD COLUMN version INTEGER DEFAULT 1,
  ADD COLUMN published_at TIMESTAMP,
  ADD COLUMN archived_at TIMESTAMP,
  ADD COLUMN views_count INTEGER DEFAULT 0,
  ADD COLUMN downloads_count INTEGER DEFAULT 0;
```

2. **Intégrer dans Dashboard.tsx**:
   - Remplacer `loadResumes` par `useResumes()`
   - Ajouter les nouveaux composants (Stats, QuickActions, RecentActivity)
   - Simplifier la logique de création/édition

3. **Tests** (optionnel):
```typescript
// resume.service.test.ts
describe('ResumeService', () => {
  it('should create resume with draft status', async () => {
    const result = await ResumeService.createResume(userId, data);
    expect(result.data?.status).toBe('draft');
  });
  
  it('should enforce quota limit', async () => {
    // Créer 50 CV
    // Tentative 51e → doit échouer
  });
});
```

## 🚨 Important

Les nouveaux composants et hooks sont **rétro-compatibles**. Vous pouvez les intégrer progressivement sans tout casser:

1. Commencez par ajouter `DashboardStats` et `QuickActions` (cosmétique)
2. Puis migrez vers `useResumes()` pour un composant à la fois
3. Enfin, ajoutez les workflows avancés (duplication, publication)

---

**Tous les fichiers sont prêts à l'emploi!** 🎉
