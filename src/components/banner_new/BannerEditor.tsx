import React, { useState, useCallback, useEffect, useRef } from 'react';
import { Banner, supabase } from '../../lib/supabase';
import { Sidebar, SidebarTab } from './layout/Sidebar';
import { TopBar } from './layout/TopBar';
import { Canvas } from './layout/Canvas';
import { TemplatesPanel } from './panels/TemplatesPanel';
import { BackgroundPanel } from './panels/BackgroundPanel';
import { ProfilePanel } from './panels/ProfilePanel';
import { TextPanel } from './panels/TextPanel';
import { ImagesPanel, LibraryImage } from './panels/ImagesPanel';
import { IconsPanel } from './panels/IconsPanel';
import { ContactsPanel, ContactInfo } from './panels/ContactsPanel';
import { LayersPanel } from './panels/LayersPanel';
import { TEMPLATES } from './data/templates';
import { SEO } from '../features/SEO';
import { useToast } from '../../contexts/ToastContext';
import { useLanguage } from '../../contexts/LanguageContext';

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
  const lastSavedRef = useRef<string>('');
  const { showToast } = useToast();
  const { t } = useLanguage();

  // Apply default template on initial load
  const defaultTemplate = TEMPLATES[0];
  
  const [currentBanner, setCurrentBanner] = useState<Banner>(
    banner || { 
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
    } as unknown as Banner
  );

  // Export function using canvas - LinkedIn Banner: 1584x396 (ratio 4:1)
  const handleExport = useCallback(async () => {
    const bannerElement = document.querySelector('[data-banner-canvas]') as HTMLElement;
    if (!bannerElement) {
      showToast('error', 'Erreur: Impossible de trouver la bannière');
      return;
    }

    try {
      // Use html2canvas dynamically imported
      const html2canvas = (await import('html2canvas')).default;

      // LinkedIn banner dimensions
      const LINKEDIN_WIDTH = 1584;
      const LINKEDIN_HEIGHT = 396;

      const canvas = await html2canvas(bannerElement, {
        width: LINKEDIN_WIDTH,
        height: LINKEDIN_HEIGHT,
        useCORS: true,
        allowTaint: true,
        logging: false,
      });

      // Create a new canvas with exact LinkedIn dimensions
      const finalCanvas = document.createElement('canvas');
      finalCanvas.width = LINKEDIN_WIDTH;
      finalCanvas.height = LINKEDIN_HEIGHT;
      const ctx = finalCanvas.getContext('2d');
      
      if (ctx) {
        // Draw the captured canvas onto the final canvas, scaling to fit
        ctx.drawImage(canvas, 0, 0, canvas.width, canvas.height, 0, 0, LINKEDIN_WIDTH, LINKEDIN_HEIGHT);
      }

      // Download the image
      const link = document.createElement('a');
      link.download = `${currentBanner.title || 'banniere'}-linkedin-${LINKEDIN_WIDTH}x${LINKEDIN_HEIGHT}.png`;
      link.href = finalCanvas.toDataURL('image/png', 1.0);
      link.click();

      showToast('success', `Bannière exportée (${LINKEDIN_WIDTH}x${LINKEDIN_HEIGHT}px)`);
    } catch (error) {
      console.error('Export error:', error);
      showToast('error', 'Erreur lors de l\'export');
    }
  }, [currentBanner.title, showToast]);

  // Marquer comme modifié dès que currentBanner change
  useEffect(() => {
    const current = JSON.stringify(currentBanner);
    if (lastSavedRef.current && current !== lastSavedRef.current) {
      setHasUnsavedChanges(true);
    }
  }, [currentBanner]);

  // Avertissement navigateur si non sauvegardé
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasUnsavedChanges) {
        e.preventDefault();
        e.returnValue = 'Modifications non sauvegardées. Quitter quand même ?';
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [hasUnsavedChanges]);

  // Raccourci Ctrl+S / Cmd+S
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        handleSave();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleSave]); // eslint-disable-line react-hooks/exhaustive-deps — handleSave défini plus bas

  // Bouton retour avec confirmation
  const handleBack = useCallback(() => {
    if (hasUnsavedChanges) {
      if (window.confirm('Vous avez des modifications non sauvegardées. Quitter sans sauvegarder ?')) {
        onBack();
      }
    } else {
      onBack();
    }
  }, [hasUnsavedChanges, onBack]);

  // Save banner to database
  const handleSave = useCallback(async () => {
    if (isSaving) return;
    setIsSaving(true);

    try {
      // Check if this is a new banner or existing one
      const isNewBanner = currentBanner.id === 'local' || !currentBanner.id;
      
      const bannerData = {
        title: currentBanner.title,
        data: currentBanner.data,
        style_config: currentBanner.style_config,
        template_id: (currentBanner as any).template_id,
        updated_at: new Date().toISOString()
      };

      if (isNewBanner) {
        // Get current user
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
          showToast('error', t('toast.error.notLoggedIn'));
          setIsSaving(false);
          return;
        }

        // Create new banner
        const { data, error } = await supabase
          .from('banners')
          .insert({
            ...bannerData,
            user_id: user.id,
            created_at: new Date().toISOString()
          })
          .select()
          .single();

        if (error) throw error;
        
        // Update local state with new ID
        setCurrentBanner(prev => ({ ...prev, id: data.id }));
        if (onUpdate) onUpdate(data);
      } else {
        // Update existing banner
        const { data, error } = await supabase
          .from('banners')
          .update(bannerData)
          .eq('id', currentBanner.id)
          .select()
          .single();

        if (error) throw error;
        if (onUpdate) onUpdate(data);
      }

      lastSavedRef.current = JSON.stringify(currentBanner);
      setHasUnsavedChanges(false);
      showToast('success', t('banner.editor.saved'));
    } catch (error) {
      console.error('Save error:', error);
      showToast('error', t('banner.editor.saveError'));
    } finally {
      setIsSaving(false);
    }
  }, [currentBanner, isSaving, showToast, t, onUpdate]);

  const handleTemplateSelect = (templateId: string) => {
    // Find the template
    const template = TEMPLATES.find(t => t.id === templateId);

    if (template) {
      // Apply template style to banner while preserving user's title
      setCurrentBanner(prev => ({
        ...prev,
        template_id: templateId,
        style_config: {
          ...(prev.style_config || {}),
          background_color: template.backgroundColor || prev.style_config?.background_color,
          text_color: template.textColor,
          accent_color: template.accentColor,
        },
        data: {
          ...(prev.data as any),
          subtitle: template.role,
          tagline: template.tagline,
          template_icons: template.icons || []
        }
      }));
    }
  };

  const handleBackgroundChange = (color: string) => {
    setCurrentBanner(prev => ({
      ...prev,
      style_config: { ...(prev.style_config || {}), background_color: color }
    }));
  };

  const handleTextColorChange = (color: string) => {
    setCurrentBanner(prev => ({
      ...prev,
      style_config: { ...(prev.style_config || {}), text_color: color }
    }));
  };

  const handleContentChange = (field: 'title' | 'subtitle', value: string) => {
    if (field === 'title') {
      setCurrentBanner(prev => ({ ...prev, title: value }));
    } else {
        // Safe update of nested data object
        setCurrentBanner(prev => {
          const prevData = (prev.data as Record<string, unknown>) || {};
          return { 
            ...prev, 
            data: { ...prevData, subtitle: value } as Banner['data']
          };
        });
    }
  };

  const handleImageUpload = (file: File) => {
    // Convert file to data URL for preview
    const reader = new FileReader();
    reader.onloadend = () => {
      const imageUrl = reader.result as string;
      // Add to library instead of just setting as background
      const newImage: LibraryImage = {
        id: crypto.randomUUID(),
        url: imageUrl,
        name: file.name.replace(/\.[^/.]+$/, ''), // Remove extension
        createdAt: new Date()
      };
      
      setCurrentBanner(prev => {
        const prevData = (prev.data as any) || {};
        const currentLibrary = prevData.library_images || [];
        return {
          ...prev,
          data: {
            ...prevData,
            library_images: [...currentLibrary, newImage]
          }
        };
      });
    };
    reader.readAsDataURL(file);
  };

  const handleSetBackgroundImage = (imageUrl: string) => {
    setCurrentBanner(prev => {
      const prevData = (prev.data as any) || {};
      return {
        ...prev,
        data: {
          ...prevData,
          image_url: imageUrl
        }
      };
    });
  };

  const handleRemoveBackgroundImage = () => {
    setCurrentBanner(prev => {
      const prevData = (prev.data as any) || {};
      return {
        ...prev,
        data: {
          ...prevData,
          image_url: undefined
        }
      };
    });
  };

  const handleRemoveProfilePhoto = () => {
    setCurrentBanner(prev => {
      const prevData = (prev.data as any) || {};
      return {
        ...prev,
        data: {
          ...prevData,
          profile_photo: undefined
        }
      };
    });
  };

  const handleDeleteLibraryImage = (imageId: string) => {
    setCurrentBanner(prev => {
      const prevData = (prev.data as any) || {};
      const currentLibrary = (prevData.library_images || []) as LibraryImage[];
      return {
        ...prev,
        data: {
          ...prevData,
          library_images: currentLibrary.filter(img => img.id !== imageId)
        }
      };
    });
  };

  const handleRenameLibraryImage = (imageId: string, newName: string) => {
    setCurrentBanner(prev => {
      const prevData = (prev.data as any) || {};
      const currentLibrary = (prevData.library_images || []) as LibraryImage[];
      return {
        ...prev,
        data: {
          ...prevData,
          library_images: currentLibrary.map(img => 
            img.id === imageId ? { ...img, name: newName } : img
          )
        }
      };
    });
  };

  const handleProfilePhotoUpload = (file: File) => {
    // Convert file to data URL for preview
    const reader = new FileReader();
    reader.onloadend = () => {
      const photoUrl = reader.result as string;
      setCurrentBanner(prev => {
        const prevData = (prev.data as any) || {};
        return {
          ...prev,
          data: {
            ...prevData,
            profile_photo: photoUrl
          }
        };
      });
    };
    reader.readAsDataURL(file);
  };

  const handleIconSelect = (iconName: string) => {
    // Check if icon already exists before updating state
    const prevData = (currentBanner.data as any) || {};
    const currentIcons = prevData.template_icons || [];
    
    // Don't add duplicate icons
    if (currentIcons.includes(iconName)) {
      showToast('info', 'Cette icône est déjà ajoutée');
      return;
    }
    
    // Limit to 6 icons maximum
    if (currentIcons.length >= 6) {
      showToast('warning', 'Maximum 6 icônes autorisées sur la bannière');
      return;
    }
    
    // Add icon to template_icons list
    setCurrentBanner(prev => {
        const data = (prev.data as any) || {};
        const icons = data.template_icons || [];
        
        return {
            ...prev,
            data: {
                ...data,
                template_icons: [...icons, iconName]
            }
        };
    });
  };

  // Remove icon from template
  const handleRemoveIcon = (iconId: string) => {
    setCurrentBanner(prev => {
        const prevData = (prev.data as any) || {};
        const currentIcons = (prevData.template_icons || []) as string[];
        return {
            ...prev,
            data: {
                ...prevData,
                template_icons: currentIcons.filter(id => id !== iconId)
            }
        };
    });
  };

  // Remove custom element
  const handleRemoveElement = (elementId: string) => {
    setCurrentBanner(prev => {
        const prevData = (prev.data as any) || {};
        const currentElements = prevData.custom_elements || [];
        return {
            ...prev,
            data: {
                ...prevData,
                custom_elements: currentElements.filter((el: any) => el.id !== elementId)
            }
        };
    });
  };

  // Handle element drag & drop position update
  const handleElementMove = (elementId: string, position: { x: number; y: number }) => {
    setCurrentBanner(prev => {
      const prevData = (prev.data as any) || {};
      const currentElements = prevData.custom_elements || [];
      return {
        ...prev,
        data: {
          ...prevData,
          custom_elements: currentElements.map((el: any) =>
            el.id === elementId ? { ...el, position } : el
          )
        }
      };
    });
  };

  // Handle layer reordering
  const handleLayersReorder = (newLayers: any[]) => {
    setCurrentBanner(prev => {
      const prevData = (prev.data as any) || {};
      return {
        ...prev,
        data: {
          ...prevData,
          custom_elements: newLayers
        }
      };
    });
  };

  // Clear title
  const handleClearTitle = () => {
    setCurrentBanner(prev => ({ ...prev, title: '' }));
  };

  // Clear subtitle
  const handleClearSubtitle = () => {
    setCurrentBanner(prev => {
      const prevData = (prev.data as Record<string, unknown>) || {};
      return { 
        ...prev, 
        data: { ...prevData, subtitle: '' } as Banner['data']
      };
    });
  };

  // Handle contacts change
  const handleContactsChange = (contacts: ContactInfo) => {
    setCurrentBanner(prev => {
      const prevData = (prev.data as any) || {};
      return {
        ...prev,
        data: {
          ...prevData,
          contacts
        }
      };
    });
  };

  // Toggle show contacts on banner
  const handleToggleShowContacts = (show: boolean) => {
    setCurrentBanner(prev => {
      const prevData = (prev.data as any) || {};
      return {
        ...prev,
        data: {
          ...prevData,
          showContacts: show
        }
      };
    });
  };

  // Toggle added contact
  const handleToggleAddedContact = (key: keyof ContactInfo, added: boolean) => {
    setCurrentBanner(prev => {
      const prevData = (prev.data as any) || {};
      const currentAddedContacts = prevData.addedContacts || {};
      return {
        ...prev,
        data: {
          ...prevData,
          addedContacts: {
            ...currentAddedContacts,
            [key]: added
          }
        }
      };
    });
  };

  const handleAddText = (type: 'heading' | 'subheading' | 'body', text: string, style: any) => {
    const newElement: any = {
      id: crypto.randomUUID(),
      type: 'text',
      content: text,
      position: { x: 50, y: 50 }, // Default position relative to banner
      style: style
    };

    setCurrentBanner(prev => {
      const prevData = (prev.data as any) || {};
      const currentElements = prevData.custom_elements || [];
      return {
        ...prev,
        data: {
          ...prevData,
          custom_elements: [...currentElements, newElement]
        }
      };
    });
  };

  return (
    <div className="w-full h-full flex flex-col bg-neutral-100 dark:bg-neutral-950 overflow-hidden font-sans text-neutral-900 dark:text-white absolute inset-0 z-50">
      {/* Editor: keep canonical pointing to banner creation hub to avoid exposing editor paths */}
      <SEO 
        title={`Édition Bannière - ${currentBanner.title}`}
        description="Personnalisez votre bannière LinkedIn professionnelle avec notre éditeur intuitif."
        url={'https://snapfolioo.com/banner/create'}
      />
      <TopBar
        onBack={handleBack}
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
        
        {viewMode === 'edit' && activeTab === 'templates' && <TemplatesPanel onSelect={handleTemplateSelect} />}
        
        {viewMode === 'edit' && activeTab === 'text' && (
            <TextPanel onAddText={handleAddText} />
        )}

        {viewMode === 'edit' && activeTab === 'background' && (
            <BackgroundPanel 
                currentColor={(currentBanner.style_config as any)?.background_color || '#0A66C2'} 
                onChange={handleBackgroundChange} 
            />
        )}

        {viewMode === 'edit' && activeTab === 'profile' && (
            <ProfilePanel 
                title={currentBanner.title} 
                subtitle={(currentBanner.data as any)?.subtitle || ''} 
                textColor={(currentBanner.style_config as any)?.text_color || '#FFFFFF'}
                onChange={handleContentChange}
                onTextColorChange={handleTextColorChange}
            />
        )}

        {viewMode === 'edit' && activeTab === 'images' && (
            <ImagesPanel
                onSelect={handleSetBackgroundImage}
                onUpload={handleImageUpload}
                onProfilePhotoUpload={handleProfilePhotoUpload}
                libraryImages={(currentBanner.data as any)?.library_images || []}
                onDeleteLibraryImage={handleDeleteLibraryImage}
                onRenameLibraryImage={handleRenameLibraryImage}
                profilePhoto={(currentBanner.data as any)?.profile_photo}
                backgroundImage={(currentBanner.data as any)?.image_url}
                onRemoveProfilePhoto={handleRemoveProfilePhoto}
                onRemoveBackgroundImage={handleRemoveBackgroundImage}
            />
        )}

        {viewMode === 'edit' && activeTab === 'icons' && (
            <IconsPanel
                onSelect={handleIconSelect}
            />
        )}

        {viewMode === 'edit' && activeTab === 'contacts' && (
            <ContactsPanel
                contacts={(currentBanner.data as any)?.contacts || {}}
                onChange={handleContactsChange}
                addedContacts={(currentBanner.data as any)?.addedContacts || {}}
                onToggleAddedContact={handleToggleAddedContact}
                showContactsOnBanner={(currentBanner.data as any)?.showContacts ?? true}
                onToggleShowContacts={handleToggleShowContacts}
            />
        )}

        {viewMode === 'edit' && activeTab === 'layers' && (
            <LayersPanel
                layers={(currentBanner.data as any)?.custom_elements || []}
                onDelete={handleRemoveElement}
                onReorder={handleLayersReorder}
            />
        )}

        <Canvas
            banner={currentBanner}
            viewMode={viewMode}
            device={device}
            onRemoveIcon={handleRemoveIcon}
            onRemoveElement={handleRemoveElement}
            onElementMove={handleElementMove}
            onClearTitle={handleClearTitle}
            onClearSubtitle={handleClearSubtitle}
            onContentChange={handleContentChange}
            onDeviceChange={setDevice}
        />
      </div>
    </div>
  );
}

export default BannerEditor;
