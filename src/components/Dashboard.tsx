import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase, Portfolio } from '../lib/supabase';
import { Plus, LogOut, Edit, Trash2, ExternalLink, Eye, Layout, BarChart3 } from 'lucide-react';
import { Editor } from './Editor';
import { TemplateSelector } from './TemplateSelector';
import { Analytics } from './Analytics';
import { PortfolioTemplate } from '../data/templates';

export function Dashboard() {
  const { user, signOut } = useAuth();
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPortfolio, setSelectedPortfolio] = useState<Portfolio | null>(null);
  const [showEditor, setShowEditor] = useState(false);
  const [showTemplateSelector, setShowTemplateSelector] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState<string | null>(null);

  useEffect(() => {
    loadPortfolios();
  }, []);

  const loadPortfolios = async () => {
    try {
      const { data, error } = await supabase
        .from('portfolios')
        .select('*')
        .order('updated_at', { ascending: false });

      if (error) throw error;
      setPortfolios(data || []);
    } catch (error) {
      console.error('Error loading portfolios:', error);
    } finally {
      setLoading(false);
    }
  };

  const createPortfolioFromTemplate = async (template?: PortfolioTemplate) => {
    try {
      const slug = `portfolio-${Date.now()}`;
      const templateData = template?.data || {
        title: 'Nouveau Portfolio',
        hero_data: {
          title: 'Créer des expériences numériques inoubliables.',
          subtitle: 'Product Designer & Développeur Front-end. J\'aide les startups à transformer leurs idées en produits.',
          ctaPrimary: 'Voir mes travaux',
          ctaSecondary: 'Me contacter',
          bgImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000',
        },
        profile_data: {
          name: user?.email?.split('@')[0] || 'Votre Nom',
          role: 'Votre Métier',
          email: user?.email || '',
          phone: '+33 6 12 34 56 78',
          bio: 'Votre bio professionnelle ici.',
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400',
          socials: { linkedin: '#', twitter: '#', instagram: '#' },
        },
        services: [
          { title: 'Service 1', desc: 'Description du service', icon: 'ph-paint-brush' },
          { title: 'Service 2', desc: 'Description du service', icon: 'ph-code' },
        ],
        skills: ['Compétence 1', 'Compétence 2', 'Compétence 3'],
        projects: [
          {
            title: 'Projet Example',
            category: 'Web Design',
            img: 'https://images.unsplash.com/photo-1555421689-3f034debb7a6?q=80&w=600',
          },
        ],
        experience: [
          {
            role: 'Votre Poste',
            company: 'Entreprise',
            date: '2023 - Présent',
            desc: 'Description de votre expérience',
          },
        ],
        testimonials: [],
        blog_posts: [],
        style_config: {
          primary: '#2563eb',
          fontBody: 'Manrope',
          fontHead: 'Playfair Display',
          radius: '0.5rem',
        },
        is_published: false,
      };

      // Mettre à jour l'email dans le template
      if (template) {
        templateData.profile_data.email = user?.email || '';
      }

      const { data, error } = await supabase
        .from('portfolios')
        .insert([
          {
            user_id: user?.id,
            title: templateData.title,
            slug,
            hero_data: templateData.hero_data,
            profile_data: templateData.profile_data,
            services: templateData.services,
            skills: templateData.skills,
            projects: templateData.projects,
            experience: templateData.experience,
            testimonials: templateData.testimonials,
            blog_posts: templateData.blog_posts,
            style_config: templateData.style_config,
            is_published: templateData.is_published,
          },
        ])
        .select()
        .single();

      if (error) throw error;
      if (data) {
        setPortfolios([data, ...portfolios]);
        setSelectedPortfolio(data);
        setShowEditor(true);
        setShowTemplateSelector(false);
      }
    } catch (error: any) {
      console.error('Error creating portfolio:', error);
      alert('Erreur lors de la création du portfolio');
    }
  };

  const createPortfolio = () => {
    setShowTemplateSelector(true);
  };

  const deletePortfolio = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce portfolio ?')) return;

    try {
      const { error } = await supabase.from('portfolios').delete().eq('id', id);

      if (error) throw error;
      setPortfolios(portfolios.filter((p) => p.id !== id));
    } catch (error: any) {
      console.error('Error deleting portfolio:', error);
      alert('Erreur lors de la suppression');
    }
  };

  const editPortfolio = (portfolio: Portfolio) => {
    setSelectedPortfolio(portfolio);
    setShowEditor(true);
  };

  const handlePortfolioUpdate = (updated: Portfolio) => {
    setPortfolios(portfolios.map((p) => (p.id === updated.id ? updated : p)));
    setSelectedPortfolio(updated);
  };

  if (showEditor && selectedPortfolio) {
    return (
      <Editor
        portfolio={selectedPortfolio}
        onBack={() => {
          setShowEditor(false);
          setSelectedPortfolio(null);
          loadPortfolios();
        }}
        onUpdate={handlePortfolioUpdate}
      />
    );
  }

  return (
    <>
      {showTemplateSelector && (
        <TemplateSelector
          onSelect={createPortfolioFromTemplate}
          onClose={() => setShowTemplateSelector(false)}
        />
      )}
      <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">P.</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Portfoli.io</h1>
              <p className="text-xs text-slate-500">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={() => signOut()}
            className="flex items-center gap-2 px-4 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition"
          >
            <LogOut className="w-4 h-4" />
            <span>Déconnexion</span>
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Mes Portfolios</h2>
            <p className="text-slate-600">Créez et gérez vos portfolios professionnels</p>
          </div>
          <button
            onClick={createPortfolio}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition shadow-lg"
          >
            <Plus className="w-5 h-5" />
            Nouveau Portfolio
          </button>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-slate-600">Chargement...</p>
          </div>
        ) : portfolios.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Plus className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Aucun portfolio</h3>
            <p className="text-slate-600 mb-6">Créez votre premier portfolio pour commencer</p>
            <button
              onClick={createPortfolio}
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
            >
              <Plus className="w-5 h-5" />
              Créer mon premier portfolio
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolios.map((portfolio) => (
              <div
                key={portfolio.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition group"
              >
                <div className="h-48 bg-gradient-to-br from-blue-500 to-slate-700 relative overflow-hidden">
                  {portfolio.hero_data.bgImage && (
                    <img
                      src={portfolio.hero_data.bgImage}
                      alt={portfolio.title}
                      className="w-full h-full object-cover opacity-50"
                    />
                  )}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-white text-center px-4">
                      <h3 className="text-2xl font-bold mb-2 line-clamp-1">
                        {portfolio.profile_data.name}
                      </h3>
                      <p className="text-sm opacity-90 line-clamp-1">{portfolio.profile_data.role}</p>
                    </div>
                  </div>
                  {portfolio.is_published && (
                    <div className="absolute top-3 right-3 px-3 py-1 bg-green-500 text-white text-xs font-semibold rounded-full">
                      Publié
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-1">{portfolio.title}</h3>
                  <p className="text-sm text-slate-500 mb-4">{portfolio.slug}</p>

                  <div className="flex gap-2">
                    <button
                      onClick={() => editPortfolio(portfolio)}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 font-semibold rounded-lg hover:bg-blue-100 transition"
                    >
                      <Edit className="w-4 h-4" />
                      Éditer
                    </button>
                    <button
                      onClick={() => setShowAnalytics(portfolio.id)}
                      className="px-4 py-2 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition"
                      title="Analytics"
                    >
                      <BarChart3 className="w-4 h-4" />
                    </button>
                    {portfolio.is_published && (
                      <button className="px-4 py-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition">
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      onClick={() => deletePortfolio(portfolio.id)}
                      className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {showAnalytics && (
          <div className="mt-8">
            <button
              onClick={() => setShowAnalytics(null)}
              className="mb-4 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition font-semibold"
            >
              ← Retour aux portfolios
            </button>
            <Analytics portfolioId={showAnalytics} />
          </div>
        )}
      </div>
    </div>
    </>
  );
}
