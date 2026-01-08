import React, { useState } from 'react';
import { StudioLayout } from './StudioLayout';
import { StudioSidebar } from './StudioSidebar';
import { StudioEditorPanel, EditorFieldGroup, StudioTextarea, StudioInput, AIButton } from './StudioEditorPanel';
import { StudioPreviewCanvas, GridBackground } from './StudioPreviewCanvas';
import { StudioTopBar } from './StudioTopBar';
import { Portfolio } from '../../lib/supabase';
import { PortfolioPreview } from '../portfolio/PortfolioPreview';
import { Upload } from 'lucide-react';
import { logger } from '../../lib/logger';
import { AIGeneratorModal } from '../ai/AIGeneratorModal';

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
  const [lastSaved] = useState<Date | null>(new Date());
  const [saving] = useState(false);
  const [showAIModal, setShowAIModal] = useState(false);
  const [aiSection, setAiSection] = useState<'hero' | 'profile' | 'services' | 'projects' | 'experience' | 'testimonials' | 'blog'>('hero');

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
    logger.debug('Publication du portfolio', { portfolioId: data.id });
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
              <AIButton onClick={() => {
                setAiSection('hero');
                setShowAIModal(true);
              }}>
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
        {viewport === 'mobile' ? (
          /* Device Mockup - Châssis de téléphone */
          <div className="flex-1 flex items-center justify-center p-2 sm:p-4 overflow-y-auto bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950 overflow-x-hidden">
            <div className="relative my-8" style={{ width: '395px', height: '832px' }}>
              {/* Châssis externe du téléphone */}
              <div className="absolute inset-0 bg-gradient-to-br from-stone-800 via-stone-900 to-stone-950 dark:from-stone-900 dark:via-stone-950 dark:to-black rounded-[3.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.6)] p-3">
                {/* Reflet métallique */}
                <div className="absolute inset-0 rounded-[3.5rem] bg-gradient-to-br from-white/10 to-transparent pointer-events-none"></div>

                {/* Encoche (notch) en haut - Positionnée correctement */}
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-40 h-7 bg-stone-900 dark:bg-black rounded-b-3xl z-30 flex items-center justify-center gap-2 pointer-events-none">
                  <div className="w-16 h-1.5 bg-stone-800 dark:bg-stone-900 rounded-full"></div>
                  <div className="w-2.5 h-2.5 bg-stone-800 dark:bg-stone-900 rounded-full"></div>
                </div>

                {/* Boutons latéraux */}
                <div className="absolute -left-[2px] top-28 w-[2px] h-12 bg-stone-700 dark:bg-stone-800 rounded-l shadow-inner"></div>
                <div className="absolute -left-[2px] top-44 w-[2px] h-16 bg-stone-700 dark:bg-stone-800 rounded-l shadow-inner"></div>
                <div className="absolute -right-[2px] top-40 w-[2px] h-20 bg-stone-700 dark:bg-stone-800 rounded-r shadow-inner"></div>

                {/* Écran interne */}
                <div className="relative w-full h-full bg-white dark:bg-stone-800 rounded-[3rem] overflow-hidden shadow-[inset_0_2px_8px_rgba(0,0,0,0.15)] ring-1 ring-stone-300/50 dark:ring-stone-700/50">
                  {/* Preview du Portfolio - Rendu mobile réaliste */}
                  <div
                    className="overflow-y-auto overflow-x-hidden bg-white dark:bg-stone-900 h-full rounded-[3rem]"
                    style={{ WebkitOverflowScrolling: 'touch' }}
                    ref={(el) => {
                      if (el && viewport === 'mobile') {
                        // Fonction pour forcer le scroll en haut et rendre la navigation visible
                        const ensureTopVisible = () => {
                          el.scrollTop = 0;
                          const nav = el.querySelector('nav');
                          if (nav) {
                            nav.scrollIntoView({ behavior: 'instant', block: 'start' });
                            el.scrollTop = 0;
                          }
                        };
                        
                        ensureTopVisible();
                        setTimeout(ensureTopVisible, 50);
                        setTimeout(ensureTopVisible, 100);
                        setTimeout(ensureTopVisible, 200);
                        setTimeout(ensureTopVisible, 500);
                      }
                    }}
                  >
                    <div className="w-full relative">
                      <PortfolioPreview
                        portfolio={data}
                        forceDarkMode={portfolioDarkMode}
                        isMobilePreview={true}
                        containerWidth={375}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <StudioPreviewCanvas showSectionBorder={true}>
            <PortfolioPreview
              portfolio={data}
              forceDarkMode={portfolioDarkMode}
            />
          </StudioPreviewCanvas>
        )}
      </GridBackground>

      {/* Modal de génération IA */}
      <AIGeneratorModal
        isOpen={showAIModal}
        onClose={() => setShowAIModal(false)}
        section={aiSection}
        onGenerate={(generatedData) => {
          if (aiSection === 'hero') {
            setData(prev => ({
              ...prev,
              hero_data: {
                ...prev.hero_data,
                ...generatedData,
              },
            }));
          } else if (aiSection === 'profile') {
            setData(prev => ({
              ...prev,
              profile_data: {
                ...prev.profile_data,
                ...generatedData,
              },
            }));
          }
        }}
        existingData={
          aiSection === 'hero' ? (data.hero_data as unknown as Record<string, unknown>) : aiSection === 'profile' ? (data.profile_data as unknown as Record<string, unknown>) : undefined
        }
      />
    </StudioLayout>
  );
}
