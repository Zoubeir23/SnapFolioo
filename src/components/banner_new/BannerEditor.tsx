import React, { useState, useCallback, useEffect, useRef } from 'react';
import { Banner, supabase } from '../../lib/supabase';
import { Sidebar, SidebarTab } from './layout/Sidebar';
import { TopBar } from './layout/TopBar';
import { InteractiveCanvas } from './layout/InteractiveCanvas';
import { TemplatesPanel } from './panels/TemplatesPanel';
import { BackgroundPanel } from './panels/BackgroundPanel';
import { ProfilePanel } from './panels/ProfilePanel';
import { TextPanel } from './panels/TextPanel';
import { ImagesPanel, LibraryImage } from './panels/ImagesPanel';
import { IconsPanel } from './panels/IconsPanel';
import { PropertiesPanel } from './panels/PropertiesPanel';
import { TEMPLATES } from './data/templates';
import { SEO } from '../features/SEO';
import { useToast } from '../../contexts/ToastContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { useBannerStore, CanvasElement, BannerState } from './store/bannerStore';

export interface BannerEditorProps {
  banner: Banner | null;
  onBack: () => void;
  onUpdate?: (b: Banner) => void;
}

export function BannerEditor({ banner, onBack, onUpdate }: BannerEditorProps) {
  const [activeTab, setActiveTab] = useState<SidebarTab>('templates');
  const [viewMode, setViewMode] = useState<'edit' | 'preview'>('edit');
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [isSaving, setIsSaving] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const { showToast } = useToast();
  const { t } = useLanguage();

  const { importFromLegacy, setElements, setCanvasConfig, elements, canvasConfig, selectedIds } = useBannerStore();
  const isInitializing = useRef(true);

  // Apply default template on initial load
  const defaultTemplate = TEMPLATES[0];
  
  // We keep local state for metadata that isn't in the canvas (like user_id, id)
  const [currentBannerMetadata, setCurrentBannerMetadata] = useState<{id: string, title: string}>({
      id: banner?.id || 'local',
      title: banner?.title || defaultTemplate?.name || 'Ma Bannière'
  });

  // Local state for Library Images (not part of visual canvas until added)
  // In a real app, this should be fetched from DB or a separate store.
  const [libraryImages, setLibraryImages] = useState<LibraryImage[]>(
      (banner?.data?.library_images as any) || []
  );

  // Initialize Store
  useEffect(() => {
      isInitializing.current = true;

      // Format v2 : la bannière a déjà été sauvegardée avec le nouveau canvas.
      // importFromLegacy ne sait lire que l'ancien format (title/subtitle/
      // custom_elements/template_icons) et effacerait ces éléments.
      if (banner?.data?.elements) {
          setElements(banner.data.elements as CanvasElement[]);
          if (banner.data.canvasConfig) {
              setCanvasConfig(banner.data.canvasConfig as Partial<BannerState['canvasConfig']>);
          }
          // L'import initial ne doit pas devenir un point d'annulation : sans ce
          // reset, Ctrl+Z est actif dès l'ouverture et l'historique d'une bannière
          // precedemment editee peut contaminer celle qu'on vient de charger.
          useBannerStore.temporal.getState().clear();
          setHasUnsavedChanges(false);
          isInitializing.current = false;
          return;
      }

      const initialBanner = banner || {
        id: 'local',
        title: defaultTemplate?.name || 'Ma Bannière',
        data: {
          subtitle: defaultTemplate?.role || 'Sous-titre de la bannière',
          template_icons: defaultTemplate?.icons || []
        },
        style_config: {
          background_color: defaultTemplate?.backgroundColor || '#0A66C2',
          text_color: defaultTemplate?.textColor || '#FFFFFF',
          accent_color: defaultTemplate?.accentColor || '#22D3EE'
        }
      };

      importFromLegacy(initialBanner);
      useBannerStore.temporal.getState().clear();
      setHasUnsavedChanges(false);
      isInitializing.current = false;
  }, [banner]);

  // Marquer les modifications non sauvegardées dès que le canvas change
  // (mais pas lors du chargement initial ci-dessus)
  useEffect(() => {
    if (isInitializing.current) return;
    setHasUnsavedChanges(true);
  }, [elements, canvasConfig]);

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if input/textarea is focused
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) return;

      if (e.key === 'Delete' || e.key === 'Backspace') {
          const { selectedIds, removeElement } = useBannerStore.getState();
          if (selectedIds.length > 0) {
              removeElement(selectedIds[0]);
          }
      }

      if ((e.metaKey || e.ctrlKey) && e.key === 'z') {
          e.preventDefault();
          if (e.shiftKey) {
             useBannerStore.temporal.getState().redo();
          } else {
             useBannerStore.temporal.getState().undo();
          }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Export function using canvas
  const handleExport = useCallback(async () => {
    const bannerElement = document.getElementById('banner-canvas');
    if (!bannerElement) {
      showToast('error', 'Erreur: Impossible de trouver la bannière');
      return;
    }

    try {
      const html2canvas = (await import('html2canvas')).default;
      const LINKEDIN_WIDTH = 1584;
      const LINKEDIN_HEIGHT = 396;

      useBannerStore.getState().clearSelection();
      await new Promise(r => setTimeout(r, 100));

      const canvas = await html2canvas(bannerElement, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        logging: false,
        backgroundColor: null,
      });

      const finalCanvas = document.createElement('canvas');
      finalCanvas.width = LINKEDIN_WIDTH;
      finalCanvas.height = LINKEDIN_HEIGHT;
      const ctx = finalCanvas.getContext('2d');
      
      if (ctx) {
        ctx.drawImage(canvas, 0, 0, canvas.width, canvas.height, 0, 0, LINKEDIN_WIDTH, LINKEDIN_HEIGHT);
      }

      const link = document.createElement('a');
      link.download = `${currentBannerMetadata.title}-linkedin-${LINKEDIN_WIDTH}x${LINKEDIN_HEIGHT}.png`;
      link.href = finalCanvas.toDataURL('image/png', 1.0);
      link.click();

      showToast('success', `Bannière exportée (${LINKEDIN_WIDTH}x${LINKEDIN_HEIGHT}px)`);
    } catch (error) {
      console.error('Export error:', error);
      showToast('error', 'Erreur lors de l\'export');
    }
  }, [currentBannerMetadata.title, showToast]);

  // Save banner
  const handleSave = useCallback(async () => {
    if (isSaving) return;
    setIsSaving(true);

    try {
      const state = useBannerStore.getState();
      
      const bannerPayload = {
        title: currentBannerMetadata.title,
        data: {
             elements: state.elements,
             canvasConfig: state.canvasConfig,
             library_images: libraryImages, // Persist library
        },
        style_config: {
            background_color: state.canvasConfig.backgroundColor,
        },
        updated_at: new Date().toISOString()
      };

      const isNewBanner = currentBannerMetadata.id === 'local';

      if (isNewBanner) {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
          showToast('error', t('toast.error.notLoggedIn'));
          setIsSaving(false);
          return;
        }

        const { data, error } = await supabase
          .from('banners')
          .insert({
            ...bannerPayload,
            user_id: user.id,
            created_at: new Date().toISOString()
          })
          .select()
          .single();

        if (error) throw error;
        
        setCurrentBannerMetadata(prev => ({ ...prev, id: data.id }));
        if (onUpdate) onUpdate(data as any);
      } else {
        const { data, error } = await supabase
          .from('banners')
          .update(bannerPayload)
          .eq('id', currentBannerMetadata.id)
          .select()
          .single();

        if (error) throw error;
        if (onUpdate) onUpdate(data as any);
      }

      setHasUnsavedChanges(false);
      showToast('success', t('banner.editor.saved'));
    } catch (error) {
      console.error('Save error:', error);
      showToast('error', t('banner.editor.saveError'));
    } finally {
      setIsSaving(false);
    }
  }, [currentBannerMetadata, isSaving, showToast, t, onUpdate, libraryImages]);


  // Image Handlers
  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const imageUrl = reader.result as string;
      const newImage: LibraryImage = {
        id: crypto.randomUUID(),
        url: imageUrl,
        name: file.name.replace(/\.[^/.]+$/, ''),
        createdAt: new Date()
      };
      setLibraryImages(prev => [...prev, newImage]);
      
      // Auto-add to canvas too? Let's assume user wants to use it immediately.
      useBannerStore.getState().addElement({
          type: 'image',
          content: imageUrl,
          width: 200,
          height: 200,
          x: 100,
          y: 100,
          rotation: 0,
          opacity: 1,
          style: {}
      });
    };
    reader.readAsDataURL(file);
  };

  const handleSelectImageFromLibrary = (imageUrl: string) => {
       useBannerStore.getState().addElement({
          type: 'image',
          content: imageUrl,
          width: 200,
          height: 200,
          x: 100,
          y: 100,
          rotation: 0,
          opacity: 1,
          style: {}
      });
  };

  // Applique un template en remplaçant le contenu du canvas (titre/sous-titre/
  // couleurs), en conservant les images de la bibliothèque déjà uploadées.
  const handleTemplateSelect = (templateId: string) => {
    const template = TEMPLATES.find((tpl) => tpl.id === templateId);
    if (!template) {
      showToast('error', "Modèle introuvable");
      return;
    }

    if (!window.confirm('Appliquer ce modèle remplacera le contenu actuel du canvas. Continuer ?')) {
      return;
    }

    importFromLegacy({
      id: currentBannerMetadata.id,
      title: template.name,
      data: {
        subtitle: template.role,
        template_icons: template.icons || []
      },
      style_config: {
        background_color: template.backgroundColor,
        text_color: template.textColor || '#FFFFFF',
        accent_color: template.accentColor
      }
    });
    setActiveTab('text');
  };

  return (
    <div className="w-full h-full flex flex-col bg-neutral-100 dark:bg-neutral-950 overflow-hidden font-sans text-neutral-900 dark:text-white absolute inset-0 z-50">
      <SEO 
        title={`Édition Bannière - ${currentBannerMetadata.title}`}
        description="Personnalisez votre bannière LinkedIn professionnelle."
        url={'https://snapfolioo.com/banner/create'}
      />
      <TopBar 
        onBack={onBack} 
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        device={device}
        onDeviceChange={setDevice}
        onExport={handleExport}
        onSave={handleSave}
        isSaving={isSaving}
        hasUnsavedChanges={hasUnsavedChanges}
      />
      
      <div className="flex flex-1 overflow-hidden relative">
        {viewMode === 'edit' && (
            <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
        )}
        
        {/* Left Panel Content */}
        {viewMode === 'edit' && (
            <>
                {activeTab === 'templates' && <TemplatesPanel onSelect={handleTemplateSelect} />}
                {activeTab === 'text' && <TextPanel />}
                {activeTab === 'background' && <BackgroundPanel />}
                {activeTab === 'profile' && (
                    <div className="w-80 h-full bg-white p-4 border-r">
                        <h3 className="font-bold">Profil</h3>
                        <p className="text-sm text-gray-500 mt-2">Utilisez le panneau "Texte" pour ajouter votre Nom et Titre directement sur le canvas.</p>
                    </div>
                )}
                {activeTab === 'images' && (
                    <ImagesPanel
                        onUpload={handleImageUpload}
                        onSelect={handleSelectImageFromLibrary}
                        libraryImages={libraryImages}
                        onDeleteLibraryImage={(id) => setLibraryImages(prev => prev.filter(img => img.id !== id))}
                        onRenameLibraryImage={(id, name) => setLibraryImages(prev => prev.map(img => img.id === id ? {...img, name} : img))}
                        // Profile photo & Bg Image are less relevant now that everything is elements,
                        // but we can map them to "Add image"
                        profilePhoto={undefined}
                        onProfilePhotoUpload={handleImageUpload}
                        backgroundImage={canvasConfig.backgroundImage}
                        onRemoveBackgroundImage={() => useBannerStore.getState().setCanvasConfig({ backgroundImage: undefined })}
                    />
                )}
                {activeTab === 'icons' && <IconsPanel />}
                {activeTab === 'contacts' && (
                    <div className="w-80 h-full bg-white p-4 border-r">
                         <h3 className="font-bold">Contacts</h3>
                         <p className="text-sm text-gray-500 mt-2">Ajoutez des icônes de contact depuis le panneau "Icônes".</p>
                    </div>
                )}
            </>
        )}

        {/* Center Canvas */}
        <div className="flex-1 relative bg-neutral-100 overflow-hidden flex items-center justify-center">
            <InteractiveCanvas />
        </div>

        {/* Right Properties Panel */}
        {viewMode === 'edit' && selectedIds.length > 0 && (
            <PropertiesPanel />
        )}

      </div>
    </div>
  );
}

export default BannerEditor;
