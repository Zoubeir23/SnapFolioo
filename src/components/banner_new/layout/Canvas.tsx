import React, { useState, useCallback } from 'react';
import { Banner, BannerCustomElement } from '../../../lib/supabase';
import { getIconById } from '../data/iconsMap';
import { Briefcase, MapPin, Users, UserPlus, Send, MoreHorizontal, Building2, GraduationCap, X, Trash2, Github, Linkedin, Mail, Globe, Twitter, Instagram, Youtube, Facebook, Move } from 'lucide-react';
import type { ContactInfo, AddedContacts } from '../panels/ContactsPanel';

// Contact config for rendering
const CONTACT_ICONS = [
  { key: 'github', icon: Github, getUrl: (v: string) => v.includes('github.com') ? v : `https://github.com/${v}` },
  { key: 'linkedin', icon: Linkedin, getUrl: (v: string) => v.includes('linkedin.com') ? v : `https://linkedin.com/${v}` },
  { key: 'email', icon: Mail, getUrl: (v: string) => v.includes('mailto:') ? v : `mailto:${v}` },
  { key: 'website', icon: Globe, getUrl: (v: string) => v.includes('://') ? v : `https://${v}` },
  { key: 'twitter', icon: Twitter, getUrl: (v: string) => v.includes('twitter.com') || v.includes('x.com') ? v : `https://x.com/${v.replace('@', '')}` },
  { key: 'instagram', icon: Instagram, getUrl: (v: string) => v.includes('instagram.com') ? v : `https://instagram.com/${v.replace('@', '')}` },
  { key: 'youtube', icon: Youtube, getUrl: (v: string) => v.includes('youtube.com') ? v : `https://youtube.com/${v.replace('@', '')}` },
  { key: 'facebook', icon: Facebook, getUrl: (v: string) => v.includes('facebook.com') ? v : `https://facebook.com/${v}` },
] as const;

interface CanvasProps {
  banner: Banner;
  viewMode?: 'edit' | 'preview';
  device?: 'desktop' | 'mobile';
  onRemoveIcon?: (iconId: string) => void;
  onRemoveElement?: (elementId: string) => void;
  onClearTitle?: () => void;
  onClearSubtitle?: () => void;
  onContentChange?: (field: 'title' | 'subtitle', value: string) => void;
  onElementMove?: (elementId: string, position: { x: number; y: number }) => void;
}

export function Canvas({
  banner,
  viewMode = 'edit',
  device = 'desktop',
  onRemoveIcon,
  onRemoveElement,
  onClearTitle,
  onClearSubtitle,
  onContentChange,
  onElementMove
}: CanvasProps) {
  // Drag & Drop State
  const [draggedElement, setDraggedElement] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Handle drag start
  const handleDragStart = useCallback((e: React.MouseEvent, elementId: string, currentX: number, currentY: number) => {
    if (viewMode !== 'edit') return;

    setDraggedElement(elementId);
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  }, [viewMode]);

  // Handle drag
  const handleDrag = useCallback((e: React.MouseEvent) => {
    if (!draggedElement || viewMode !== 'edit' || !onElementMove) return;

    const canvas = document.querySelector('[data-banner-canvas]') as HTMLElement;
    if (!canvas) return;

    const canvasRect = canvas.getBoundingClientRect();
    const newX = e.clientX - canvasRect.left - dragOffset.x;
    const newY = e.clientY - canvasRect.top - dragOffset.y;

    // Keep element within canvas bounds
    const boundedX = Math.max(0, Math.min(newX, canvasRect.width - 50));
    const boundedY = Math.max(0, Math.min(newY, canvasRect.height - 50));

    onElementMove(draggedElement, { x: boundedX, y: boundedY });
  }, [draggedElement, dragOffset, viewMode, onElementMove]);

  // Handle drag end
  const handleDragEnd = useCallback(() => {
    setDraggedElement(null);
    setDragOffset({ x: 0, y: 0 });
  }, []);
  // Extract style and data safely
  const bg = (banner.style_config as any)?.background_color || '#1f2937';
  const textColor = (banner.style_config as any)?.text_color || '#FFFFFF';
  const accentColor = (banner.style_config as any)?.accent_color || '#22D3EE';
  const imageUrl = (banner.data as any)?.image_url;
  const subtitle = (banner.data as any)?.subtitle;
  const templateIcons = ((banner.data as any)?.template_icons || []) as string[];
  const profilePhoto = (banner.data as any)?.profile_photo;
  const contacts = (banner.data as any)?.contacts as ContactInfo | undefined;
  const addedContacts = (banner.data as any)?.addedContacts as AddedContacts | undefined;
  const showContacts = (banner.data as any)?.showContacts ?? false;

  const customElements = ((banner.data as any)?.custom_elements || []) as BannerCustomElement[];

  // Get active contacts (ones that have been added via the + button)
  const activeContacts = CONTACT_ICONS.filter(c => {
    const hasValue = contacts?.[c.key as keyof ContactInfo];
    const isAdded = addedContacts?.[c.key as keyof AddedContacts];
    return hasValue && isAdded;
  });

  // Render the Banner itself (reused in both modes)
  const renderBannerContent = () => (
    <div
        data-banner-canvas
        className="w-full h-full relative overflow-hidden select-none"
        style={{ background: bg }}
        onMouseMove={handleDrag}
        onMouseUp={handleDragEnd}
        onMouseLeave={handleDragEnd}
    >
        {/* Background Image Layer (Legacy) */}
        {imageUrl && (
          <img src={imageUrl} alt="Banner" className="w-full h-full object-cover absolute inset-0 z-0" />
        )}

        {/* Base Content Layer (Title/Subtitle) */}
        <div className={`absolute inset-0 flex flex-col items-start justify-center p-8 z-10 ${imageUrl ? 'bg-black/40' : ''}`}>
             {/* Editable Title */}
             <div className="relative group">
               {viewMode === 'edit' ? (
                 <div className="flex items-center gap-2">
                   <input
                     type="text"
                     value={banner.title || ''}
                     onChange={(e) => onContentChange?.('title', e.target.value)}
                     placeholder="Votre nom..."
                     className="text-3xl font-bold tracking-tight mb-2 drop-shadow-sm leading-tight bg-transparent border-none outline-none focus:ring-2 focus:ring-white/30 rounded px-1"
                     style={{ fontFamily: (banner.style_config as any)?.font_head, color: textColor }}
                   />
                   {banner.title && onClearTitle && (
                     <button 
                       onClick={onClearTitle}
                       className="opacity-0 group-hover:opacity-100 transition-opacity p-1 bg-red-500/80 hover:bg-red-600 rounded-full"
                       title="Supprimer le titre"
                     >
                       <X className="w-3 h-3 text-white" />
                     </button>
                   )}
                 </div>
               ) : (
                 <h1 className="text-3xl font-bold tracking-tight mb-2 drop-shadow-sm leading-tight" style={{ fontFamily: (banner.style_config as any)?.font_head, color: textColor }}>
                   {banner.title}
                 </h1>
               )}
             </div>
             
             {/* Editable Subtitle */}
             {(subtitle || viewMode === 'edit') && (
               <div className="relative group">
                 {viewMode === 'edit' ? (
                   <div className="flex items-center gap-2">
                     <input
                       type="text"
                       value={subtitle || ''}
                       onChange={(e) => onContentChange?.('subtitle', e.target.value)}
                       placeholder="Votre rôle / description..."
                       className="text-lg opacity-90 font-light drop-shadow-sm bg-transparent border-none outline-none focus:ring-2 focus:ring-white/30 rounded px-1 min-w-[200px]"
                       style={{ fontFamily: (banner.style_config as any)?.font_body, color: textColor }}
                     />
                     {subtitle && onClearSubtitle && (
                       <button 
                         onClick={onClearSubtitle}
                         className="opacity-0 group-hover:opacity-100 transition-opacity p-1 bg-red-500/80 hover:bg-red-600 rounded-full"
                         title="Supprimer le sous-titre"
                       >
                         <X className="w-3 h-3 text-white" />
                       </button>
                     )}
                   </div>
                 ) : (
                   <p className="text-lg opacity-90 font-light drop-shadow-sm" style={{ fontFamily: (banner.style_config as any)?.font_body, color: textColor }}>
                     {subtitle}
                   </p>
                 )}
               </div>
             )}

             {/* Template Icons with Delete buttons - Grid 3x2 */}
             {templateIcons && templateIcons.length > 0 && (
               <div className="grid grid-cols-3 gap-2 mt-4 max-w-[120px]">
                 {templateIcons.slice(0, 6).map(iconId => {
                   const icon = getIconById(iconId);
                   return icon ? (
                     <div key={iconId} className="relative group">
                       <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-md p-1.5 flex items-center justify-center">
                         <img src={icon.src} alt={icon.label} className="w-full h-full object-contain" />
                       </div>
                       {viewMode === 'edit' && onRemoveIcon && (
                         <button
                           onClick={() => onRemoveIcon(iconId)}
                           className="absolute -top-1.5 -right-1.5 opacity-0 group-hover:opacity-100 transition-opacity p-0.5 bg-red-500 hover:bg-red-600 rounded-full shadow-md"
                           title={`Supprimer ${icon.label}`}
                         >
                           <X className="w-3 h-3 text-white" />
                         </button>
                       )}
                     </div>
                   ) : null;
                 })}
               </div>
             )}

             {/* Contact Icons - Grid layout */}
             {showContacts && activeContacts.length > 0 && (
               <div className="grid grid-cols-3 gap-2 mt-3 max-w-[120px]">
                 {activeContacts.slice(0, 6).map(({ key, icon: Icon, getUrl }) => {
                   const value = contacts?.[key as keyof ContactInfo];
                   if (!value) return null;
                   const url = getUrl(value);
                   return (
                     <a
                       key={key}
                       href={url}
                       target="_blank"
                       rel="noopener noreferrer"
                       className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-md p-1.5 flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer group"
                       title={value}
                     >
                       <Icon className="w-full h-full" style={{ color: textColor }} />
                     </a>
                   );
                 })}
               </div>
             )}
        </div>

        {/* Custom Elements Layer */}
        {customElements.map(el => {
             const style: React.CSSProperties = {
                 left: el.position?.x ?? 0,
                 top: el.position?.y ?? 0,
                 ...el.style,
                 position: 'absolute',
                 zIndex: 20,
             };

             if (el.type === 'text') {
                 return (
                     <div
                         key={el.id}
                         style={style}
                         className={`relative group whitespace-nowrap ${viewMode === 'edit' ? 'cursor-move hover:ring-2 ring-blue-400 p-1 rounded' : ''} ${draggedElement === el.id ? 'ring-2 ring-blue-500 shadow-lg z-50' : ''}`}
                         onMouseDown={(e) => handleDragStart(e, el.id, el.position?.x ?? 0, el.position?.y ?? 0)}
                     >
                         {viewMode === 'edit' && (
                           <div className="absolute -top-3 -left-3 opacity-0 group-hover:opacity-100 transition-opacity bg-blue-500 text-white px-2 py-0.5 rounded text-xs font-medium flex items-center gap-1 pointer-events-none">
                             <Move className="w-3 h-3" />
                             Glisser
                           </div>
                         )}
                         {el.content}
                         {viewMode === 'edit' && onRemoveElement && (
                           <button
                             onClick={() => onRemoveElement(el.id)}
                             onMouseDown={(e) => e.stopPropagation()}
                             className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity p-0.5 bg-red-500 hover:bg-red-600 rounded-full shadow-md z-10"
                           >
                             <X className="w-3 h-3 text-white" />
                           </button>
                         )}
                     </div>
                 );
             }
             
             if (el.type === 'image') {
                 return (
                     <div
                         key={el.id}
                         style={style}
                         className={`relative group ${draggedElement === el.id ? 'ring-2 ring-blue-500 shadow-lg z-50' : ''}`}
                         onMouseDown={(e) => handleDragStart(e, el.id, el.position?.x ?? 0, el.position?.y ?? 0)}
                     >
                       {viewMode === 'edit' && (
                         <div className="absolute -top-3 -left-3 opacity-0 group-hover:opacity-100 transition-opacity bg-blue-500 text-white px-2 py-0.5 rounded text-xs font-medium flex items-center gap-1 pointer-events-none z-10">
                           <Move className="w-3 h-3" />
                           Glisser
                         </div>
                       )}
                       <img
                          src={el.content}
                          className={`object-cover ${viewMode === 'edit' ? 'cursor-move hover:ring-2 ring-blue-400 rounded' : ''}`}
                          alt="element"
                          draggable={false}
                       />
                       {viewMode === 'edit' && onRemoveElement && (
                         <button
                           onClick={() => onRemoveElement(el.id)}
                           onMouseDown={(e) => e.stopPropagation()}
                           className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity p-0.5 bg-red-500 hover:bg-red-600 rounded-full shadow-md z-10"
                         >
                           <X className="w-3 h-3 text-white" />
                         </button>
                       )}
                     </div>
                 );
             }

             if (el.type === 'icon') {
                 const iconDef = getIconById(el.content);
                 if (!iconDef) return null;
                 const size = typeof el.style?.fontSize === 'number' ? el.style.fontSize : 24;

                 return (
                     <div
                         key={el.id}
                         style={style}
                         className={`relative group ${viewMode === 'edit' ? 'cursor-move hover:ring-2 ring-blue-400 rounded p-1' : ''} ${draggedElement === el.id ? 'ring-2 ring-blue-500 shadow-lg z-50' : ''}`}
                         onMouseDown={(e) => handleDragStart(e, el.id, el.position?.x ?? 0, el.position?.y ?? 0)}
                     >
                         {viewMode === 'edit' && (
                           <div className="absolute -top-3 -left-3 opacity-0 group-hover:opacity-100 transition-opacity bg-blue-500 text-white px-2 py-0.5 rounded text-xs font-medium flex items-center gap-1 pointer-events-none z-10">
                             <Move className="w-3 h-3" />
                             Glisser
                           </div>
                         )}
                         <img
                            src={iconDef.src}
                            alt={iconDef.label}
                            style={{ width: size, height: size }}
                            className="object-contain"
                            draggable={false}
                         />
                         {viewMode === 'edit' && onRemoveElement && (
                           <button
                             onClick={() => onRemoveElement(el.id)}
                             onMouseDown={(e) => e.stopPropagation()}
                             className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity p-0.5 bg-red-500 hover:bg-red-600 rounded-full shadow-md z-10"
                           >
                             <X className="w-3 h-3 text-white" />
                           </button>
                         )}
                     </div>
                 );
             }
             return null;
        })}

        {/* LinkedIn Safe Zone Overlay (Edit Mode Only) */}
        {viewMode === 'edit' && (
          <>
            {/* Safe zone guide - shows where profile photo will overlap */}
            <div className="absolute bottom-0 left-6 pointer-events-none z-50">
              {/* Profile photo overlay */}
              <div className="relative" style={{ marginBottom: '-72px' }}>
                <div className="w-36 h-36 rounded-full border-4 border-dashed border-blue-400 bg-blue-500/10 backdrop-blur-sm flex items-center justify-center">
                  <div className="text-center px-2">
                    <p className="text-xs font-semibold text-blue-600 drop-shadow-md">Zone Photo</p>
                    <p className="text-[10px] text-blue-500 drop-shadow-md">LinkedIn</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Grid overlay for alignment */}
            <div className="absolute inset-0 pointer-events-none z-40">
              <svg className="w-full h-full opacity-10">
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-gray-400"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>
          </>
        )}
    </div>
  );

  if (viewMode === 'preview') {
    const isMobile = device === 'mobile';
    const containerWidth = isMobile ? 'w-full max-w-[375px]' : 'w-full max-w-[1128px]';
    const bannerHeight = isMobile ? 'h-[120px]' : 'h-[200px]';

    return (
        <div className="flex-1 bg-[#f3f2ef] overflow-auto flex items-start justify-center py-8 px-4 relative z-10">
            <div className={`${containerWidth} bg-white rounded-lg shadow-sm border border-[#e0dfdc] overflow-hidden transition-all duration-300`}>
                {/* Profile Header Banner */}
                <div className={`${bannerHeight} relative`}>
                    {renderBannerContent()}
                </div>

                {/* Profile Info Section */}
                <div className={`${isMobile ? 'px-4 pb-4' : 'px-6 pb-6'} relative`}>
                    
                    {/* Profile Picture */}
                    <div className={`absolute ${isMobile ? '-top-[52px] left-4' : '-top-[72px] left-6'}`}>
                        <div className={`${isMobile ? 'w-[104px] h-[104px]' : 'w-36 h-36'} rounded-full border-4 border-white bg-gradient-to-br from-pink-500 to-rose-600 overflow-hidden flex items-center justify-center shadow-xl`}>
                             {profilePhoto ? (
                               <img src={profilePhoto} alt="Profile" className="w-full h-full object-cover" />
                             ) : (
                               <span className={`${isMobile ? 'text-4xl' : 'text-5xl'} font-bold text-white`}>Z</span>
                             )}
                        </div>
                    </div>

                    {/* Edit button (Mock) - Desktop only typically */}
                    {!isMobile && (
                        <div className="flex justify-end pt-4 mb-2">
                            <button className="p-1.5 hover:bg-gray-100 rounded-full text-gray-600">
                                <MoreHorizontal className="w-6 h-6" />
                            </button>
                        </div>
                    )}

                    <div className={`flex flex-col ${isMobile ? 'mt-16' : 'md:flex-row gap-4 mt-12'}`}>
                        <div className="flex-1">
                            {/* Name & Headline */}
                            <div className={`flex items-center gap-2 mb-1 ${isMobile ? 'flex-wrap' : ''}`}>
                                <h1 className={`${isMobile ? 'text-[19px]' : 'text-2xl'} font-bold text-[rgba(0,0,0,0.9)]`}>
                                    Zoubeir Ibrahima Amed
                                </h1>
                                {!isMobile && <span className="text-sm text-gray-500">(He/Him)</span>}
                            </div>

                            {isMobile ? (
                                <>
                                    <p className="text-[14px] text-[#191919] leading-tight mb-2 font-normal">
                                        Développeur Full Stack
                                    </p>
                                    <div className="text-[12px] text-gray-600 mb-2">
                                        San Francisco, CA
                                    </div>
                                    <a href="#" className="text-[12px] text-[#0A66C2] font-semibold hover:underline block mb-4">
                                        Plus de 500 relations
                                    </a>
                                </>
                            ) : (
                                <>
                                    <p className="text-[16px] text-[#191919] leading-tight mb-2">
                                        Développeur Full Stack | React, Node.js & TypeScript
                                    </p>

                                    <div className="flex items-center gap-1 text-sm text-gray-600 mb-3">
                                        <span>San Francisco, CA</span>
                                        <span className="mx-1">·</span>
                                        <a href="#" className="text-[#0A66C2] font-semibold hover:underline">Coordonnées</a>
                                    </div>

                                    <div className="flex items-center gap-1 text-sm text-[#0A66C2] font-semibold hover:underline cursor-pointer mb-6">
                                        <span>Plus de 500 relations</span>
                                    </div>
                                </>
                            )}

                            {/* Buttons */}
                            <div className={`flex items-center gap-2 ${isMobile ? 'flex-col' : 'flex-row flex-wrap'}`}>
                                <button className={`${isMobile ? 'w-full justify-center' : ''} flex items-center gap-2 bg-[#0A66C2] text-white px-5 py-2 rounded-full font-semibold hover:bg-[#004182] transition-colors text-sm`}>
                                    <UserPlus className="w-4 h-4" />
                                    <span>Se connecter</span>
                                </button>
                                <button className={`${isMobile ? 'w-full justify-center' : ''} flex items-center gap-2 border-2 border-[#0A66C2] text-[#0A66C2] px-5 py-2 rounded-full font-semibold hover:bg-blue-50 transition-colors text-sm`}>
                                    <Send className="w-4 h-4" />
                                    <span>Message</span>
                                </button>
                                {!isMobile && (
                                    <button className="border-2 border-gray-600 text-gray-700 px-5 py-2 rounded-full font-semibold hover:bg-gray-100 transition-colors text-sm">
                                        Plus
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Company / Education Sidebar - Desktop Only */}
                        {!isMobile && (
                            <div className="flex flex-col gap-3 pl-4 border-l border-gray-200">
                                <div className="flex items-start gap-3">
                                    <div className="w-12 h-12 flex items-center justify-center bg-white rounded border border-gray-200 p-1.5">
                                        <img src="/baniere-portfolio-cv-icon/vercel_dark.svg" alt="Vercel" className="w-full h-full object-contain" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="text-sm font-semibold text-gray-900 hover:text-[#0A66C2] hover:underline cursor-pointer truncate">
                                            Vercel Inc.
                                        </div>
                                        <div className="text-xs text-gray-600">Entreprise</div>
                                    </div>
                                </div>
                                
                                <div className="flex items-start gap-3">
                                    <div className="w-12 h-12 flex items-center justify-center bg-white rounded border border-gray-200 p-1.5">
                                        <img src="/baniere-portfolio-cv-icon/react_dark.svg" alt="React" className="w-full h-full object-contain" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="text-sm font-semibold text-gray-900 hover:text-[#0A66C2] hover:underline cursor-pointer truncate">
                                            Stanford University
                                        </div>
                                        <div className="text-xs text-gray-600">Formation</div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Mobile: Company & School */}
                    {isMobile && (
                        <div className="mt-4 space-y-3 pb-3 border-b border-gray-200">
                            <div className="flex items-center gap-3">
                                <div className="w-6 h-6 flex items-center justify-center bg-white rounded border border-gray-200 p-0.5">
                                    <img src="/baniere-portfolio-cv-icon/vercel_dark.svg" alt="Vercel" className="w-full h-full object-contain" />
                                </div>
                                <span className="text-sm font-semibold">Vercel Inc.</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-6 h-6 flex items-center justify-center bg-white rounded border border-gray-200 p-0.5">
                                    <img src="/baniere-portfolio-cv-icon/react_dark.svg" alt="Education" className="w-full h-full object-contain" />
                                </div>
                                <span className="text-sm font-semibold">Stanford University</span>
                            </div>
                        </div>
                    )}

                    {/* Highlights / Relations */}
                    <div className={`${isMobile ? 'mt-3' : 'mt-6 pt-4 border-t border-gray-200'}`}>
                        <div className={`flex items-center gap-3 ${isMobile ? 'text-xs' : 'text-sm'} text-gray-600`}>
                             <div className="flex -space-x-2">
                                 <div className={`${isMobile ? 'w-5 h-5' : 'w-6 h-6'} rounded-full bg-amber-500 flex items-center justify-center text-white text-[10px] ring-2 ring-white font-semibold`}>A</div>
                                 <div className={`${isMobile ? 'w-5 h-5' : 'w-6 h-6'} rounded-full bg-blue-600 flex items-center justify-center text-white text-[10px] ring-2 ring-white font-semibold`}>M</div>
                             </div>
                             <span className={isMobile ? 'text-xs' : ''}>
                                Aminata D., Moussa Ndiaye et 157 relations en commun
                             </span>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
  }

  // Edit Mode (Original) - LinkedIn banner dimensions ratio 4:1
  return (
    <div className="flex-1 bg-[#f0f2f5] overflow-auto flex items-center justify-center p-8 relative z-10">
      <div 
        className="w-[792px] h-[198px] shadow-2xl relative overflow-hidden transition-all duration-300 select-none bg-white"
        style={{ background: bg }}
      >
        {renderBannerContent()}
        {/* Selection overlay */}
        <div className="absolute inset-0 border-2 border-transparent hover:border-black/5 pointer-events-none transition-colors z-30" />
      </div>
    </div>
  );
}
