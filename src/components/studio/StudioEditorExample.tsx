import { useState } from 'react';
import { StudioLayout } from './StudioLayout';
import { StudioSidebar } from './StudioSidebar';
import { StudioEditorPanel, EditorFieldGroup, StudioTextarea, StudioInput, AIButton } from './StudioEditorPanel';
import { StudioPreviewCanvas, GridBackground } from './StudioPreviewCanvas';
import { StudioTopBar } from './StudioTopBar';
import { Portfolio } from '../../lib/supabase';
import { PortfolioPreview } from '../PortfolioPreview';
import { Upload } from 'lucide-react';

type Section = 'hero' | 'profile' | 'services' | 'projects' | 'experience' | 'testimonials' | 'blog' | 'style';
type Viewport = 'desktop' | 'mobile';

interface StudioEditorExampleProps {
  portfolio: Portfolio;
  onUpdate: (portfolio: Portfolio) => void;
  onBack: () => void;
}

/**
 * EXEMPLE D'INTÉGRATION - Interface Studio complète
 *
 * Cette composante montre comment utiliser tous les composants Studio ensemble
 * pour créer l'expérience "Canvas First" type Webflow/Framer
 */
export function StudioEditorExample({ portfolio, onUpdate, onBack }: StudioEditorExampleProps) {
  const [activeSection, setActiveSection] = useState<Section>('hero');
  const [viewport, setViewport] = useState<Viewport>('desktop');
  const [portfolioDarkMode, setPortfolioDarkMode] = useState(false);
  const [data, setData] = useState(portfolio);
  const [lastSaved, setLastSaved] = useState<Date | null>(new Date());
  const [saving, setSaving] = useState(false);

  // Fonction pour mettre à jour les données du hero
  const updateHeroData = (field: string, value: string) => {
    setData(prev => ({
      ...prev,
      hero_data: {
        ...prev.hero_data,
        [field]: value,
      },
    }));
  };

  // Simulation de sauvegarde
  const handlePublish = () => {
    console.log('Publication du portfolio...', data);
    onUpdate(data);
  };

  const handlePreview = () => {
    window.open(`/preview/${portfolio.id}`, '_blank');
  };

  // Mapping des titres de sections
  const sectionTitles: Record<Section, string> = {
    hero: 'Accueil & Hero',
    profile: 'Profil & Bio',
    services: 'Services & Skills',
    projects: 'Portfolio',
    experience: 'Expérience',
    testimonials: 'Témoignages',
    blog: 'Blog',
    style: 'Style & Couleurs',
  };

  return (
    <StudioLayout>
      {/* Sidebar de navigation */}
      <StudioSidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />

      {/* Panneau d'édition */}
      <StudioEditorPanel
        title={sectionTitles[activeSection]}
        lastSaved={lastSaved}
        onBack={onBack}
      >
        {/* Exemple de contenu pour la section Hero */}
        {activeSection === 'hero' && (
          <>
            <EditorFieldGroup label="Titre Principal" icon={undefined}>
              <StudioTextarea
                value={data.hero_data.title}
                onChange={(value) => updateHeroData('title', value)}
                rows={3}
              />
            </EditorFieldGroup>

            <EditorFieldGroup label="Sous-titre">
              <StudioTextarea
                value={data.hero_data.subtitle}
                onChange={(value) => updateHeroData('subtitle', value)}
                rows={4}
              />
            </EditorFieldGroup>

            <EditorFieldGroup label="Image de Fond">
              {/* Zone de drop d'image */}
              <div className="group relative w-full h-32 rounded-lg border-2 border-dashed border-slate-600 hover:border-indigo-500 hover:bg-white/5 transition flex flex-col items-center justify-center cursor-pointer overflow-hidden">
                {data.hero_data.bgImage && (
                  <img
                    src={data.hero_data.bgImage}
                    alt="Background"
                    className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-20 transition"
                  />
                )}
                <div className="relative z-10 flex flex-col items-center">
                  <Upload size={24} className="text-slate-300 group-hover:text-indigo-500 transition mb-1" />
                  <span className="text-xs text-slate-300">Changer l'image</span>
                </div>
              </div>

              <div className="flex gap-2">
                <StudioInput
                  value={data.hero_data.bgImage || ''}
                  onChange={(value) => updateHeroData('bgImage', value)}
                  placeholder="URL de l'image..."
                />
                <button className="bg-slate-800 hover:bg-white/10 text-white px-2 rounded border border-white/5 transition">
                  <Upload size={14} />
                </button>
              </div>
            </EditorFieldGroup>

            <div className="pt-4 border-t border-white/5">
              <AIButton onClick={() => console.log('Générer avec IA')}>
                Générer avec l'IA
              </AIButton>
            </div>
          </>
        )}

        {/* Autres sections peuvent être ajoutées ici */}
        {activeSection !== 'hero' && (
          <div className="text-slate-400 text-sm text-center py-8">
            Section "{sectionTitles[activeSection]}" en construction...
          </div>
        )}
      </StudioEditorPanel>

      {/* Zone de preview centrale avec fond quadrillé */}
      <GridBackground>
        {/* Top Bar */}
        <StudioTopBar
          viewport={viewport}
          onViewportChange={setViewport}
          darkMode={portfolioDarkMode}
          onDarkModeToggle={() => setPortfolioDarkMode(!portfolioDarkMode)}
          saving={saving}
          onPreview={handlePreview}
          onPublish={handlePublish}
        />

        {/* Canvas avec effet fenêtre navigateur */}
        <StudioPreviewCanvas showSectionBorder={true}>
          <PortfolioPreview
            portfolio={data}
            forceDarkMode={portfolioDarkMode}
          />
        </StudioPreviewCanvas>
      </GridBackground>
    </StudioLayout>
  );
}
