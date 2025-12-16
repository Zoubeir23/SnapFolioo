import { useAuth } from './contexts/AuthContext';
import { Auth } from './components/Auth';
import { Dashboard } from './components/Dashboard';
import { SetupRequired } from './components/SetupRequired';
import { isSupabaseConfigured } from './lib/supabase';

function App() {
  // Vérifier si les variables d'environnement sont configurées
  if (!isSupabaseConfigured) {
    return <SetupRequired />;
  }

  return <AuthenticatedApp />;
}

// Composant séparé pour respecter les règles des Hooks
function AuthenticatedApp() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-white text-lg">Chargement...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Auth />;
  }

  return <Dashboard />;
}

export default App;
