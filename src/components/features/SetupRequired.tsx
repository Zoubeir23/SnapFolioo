import React from 'react';
import { AlertCircle, Database, FileText } from 'lucide-react';

export function SetupRequired() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl p-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Configuration Requise</h1>
            <p className="text-slate-500">Les variables d'environnement Supabase sont manquantes</p>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 mb-6">
          <div className="flex items-start gap-3 mb-4">
            <Database className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <h2 className="font-bold text-slate-900 mb-2">Étape 1 : Créer un projet Supabase</h2>
              <ol className="list-decimal list-inside space-y-2 text-sm text-slate-600">
                <li>Allez sur <a href="https://app.supabase.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">app.supabase.com</a></li>
                <li>Créez un nouveau projet ou utilisez un projet existant</li>
                <li>Notez l'URL du projet et la clé API anonyme</li>
              </ol>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <FileText className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <h2 className="font-bold text-slate-900 mb-2">Étape 2 : Configurer les variables d'environnement</h2>
              <ol className="list-decimal list-inside space-y-2 text-sm text-slate-600 mb-3">
                <li>Créez un fichier <code className="bg-slate-200 px-2 py-1 rounded text-xs font-mono">.env</code> à la racine du projet</li>
                <li>Ajoutez les variables suivantes :</li>
              </ol>
              <pre className="bg-slate-900 text-green-400 p-4 rounded-lg text-sm font-mono overflow-x-auto">
{`VITE_SUPABASE_URL=https://votre-projet.supabase.co
VITE_SUPABASE_ANON_KEY=votre_cle_anonyme_ici`}
              </pre>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-900">
            <strong>💡 Astuce :</strong> Un fichier <code className="bg-blue-100 px-2 py-1 rounded text-xs font-mono">.env.example</code> est disponible à la racine avec un exemple de configuration.
          </p>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-slate-500">
            Après avoir configuré le fichier .env, redémarrez le serveur de développement :
          </p>
          <pre className="bg-slate-900 text-green-400 px-4 py-2 rounded-lg text-sm font-mono mt-2 inline-block">
            npm run dev
          </pre>
        </div>
      </div>
    </div>
  );
}
