import React, { useState, useCallback, useEffect, useRef } from 'react';
import { Banner, BannerCustomElement } from '../../../lib/supabase';
import { getIconById } from '../data/iconsMap';
import { Briefcase, MapPin, Users, UserPlus, Send, MoreHorizontal, Building2, GraduationCap, X, Trash2, Github, Linkedin, Mail, Globe, Twitter, Instagram, Youtube, Facebook, Move, Monitor, Smartphone } from 'lucide-react';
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
  onDeviceChange?: (device: 'desktop' | 'mobile') => void;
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
  onElementMove,
  onDeviceChange,
}: CanvasProps) {
  // Drag state — use refs to avoid stale closures in window event handlers
  const [draggedElement, setDraggedElement] = useState<string | null>(null);
  const isDragging = useRef(false);
  const draggedElementRef = useRef<string | null>(null);
  const dragOffsetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Canvas ref for bounding rect calculation — avoids fragile document.querySelector
  const canvasRef = useRef<HTMLDivElement>(null);

  // Window-level mouse handlers: fire even when mouse leaves the canvas
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging.current || !draggedElementRef.current || !canvasRef.current || !onElementMove) return;

      const canvasRect = canvasRef.current.getBoundingClientRect();
      const newX = e.clientX - canvasRect.left - dragOffsetRef.current.x;
      const newY = e.clientY - canvasRect.top - dragOffsetRef.current.y;

      // Keep element within canvas bounds (leave 20px margin)
      const boundedX = Math.max(0, Math.min(newX, canvasRect.width - 20));
      const boundedY = Math.max(0, Math.min(newY, canvasRect.height - 20));

      onElementMove(draggedElementRef.current, { x: boundedX, y: boundedY });
    };

    const handleMouseUp = () => {
      if (isDragging.current) {
        isDragging.current = false;
        draggedElementRef.current = null;
        setDraggedElement(null);
        // Restore body cursor
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [onElementMove]);

  // Start dragging an element
  const handleDragStart = useCallback((e: React.MouseEvent, elementId: string) => {
    if (viewMode !== 'edit') return;
    e.preventDefault(); // prevent browser text selection during drag
    e.stopPropagation();

    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    dragOffsetRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
    draggedElementRef.current = elementId;
    isDragging.current = true;
    setDraggedElement(elementId);

    // Change cursor globally while dragging
    document.body.style.cursor = 'grabbing';
    document.body.style.userSelect = 'none';
  }, [viewMode]);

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

  // Derive a display name from the banner title or fallback
  const displayName = banner.title?.trim() || 'Votre Nom';
  // First letter for avatar fallback
  const avatarLetter = displayName.charAt(0).toUpperCase();

  // Render the Banner itself (reused in both modes)
  const renderBannerContent = () => (
    <div
      ref={canvasRef}
      data-banner-canvas
      className="w-full h-full relative overflow-hidden select-none"
      style={{ background: bg }}
    >
      {/* Background Image Layer */}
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

        {/* Template Icons - Grid 3x2 */}
        {templateIcons && templateIcons.length > 0 && (
          <div className="grid grid-cols-3 gap-2 mt-4 max-w-[120px]">
            {templateIcons.slice(0, 6).map(iconId => {
              const icon = getIconById(iconId);
              return icon ? (
                <div key={iconId} className="relative group/icon">
                  <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-md p-1.5 flex items-center justify-center">
                    <img src={icon.src} alt={icon.label} className="w-full h-full object-contain" />
                  </div>
                  {viewMode === 'edit' && onRemoveIcon && (
                    <button
                      onClick={() => onRemoveIcon(iconId)}
                      className="absolute -top-1.5 -right-1.5 opacity-0 group-hover/icon:opacity-100 transition-opacity p-0.5 bg-red-500 hover:bg-red-600 rounded-full shadow-md"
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
                  className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-md p-1.5 flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer group/contact"
                  title={value}
                >
                  <Icon className="w-full h-full" style={{ color: textColor }} />
                </a>
              );
            })}
          </div>
        )}
      </div>

      {/* Custom Elements Layer — draggable in edit mode */}
      {customElements.map(el => {
        const style: React.CSSProperties = {
          left: el.position?.x ?? 0,
          top: el.position?.y ?? 0,
          ...el.style,
          position: 'absolute',
          zIndex: 20,
          cursor: viewMode === 'edit' ? (draggedElement === el.id ? 'grabbing' : 'grab') : 'default',
        };

        const isBeingDragged = draggedElement === el.id;
        const editClasses = viewMode === 'edit'
          ? 'hover:ring-2 ring-blue-400 rounded'
          : '';
        const draggingClasses = isBeingDragged
          ? 'ring-2 ring-blue-500 shadow-lg z-50 opacity-90'
          : '';

        if (el.type === 'text') {
          return (
            <div
              key={el.id}
              style={style}
              className={`relative group/el whitespace-nowrap p-1 ${editClasses} ${draggingClasses}`}
              onMouseDown={(e) => handleDragStart(e, el.id)}
            >
              {viewMode === 'edit' && (
                <div className="absolute -top-5 left-0 opacity-0 group-hover/el:opacity-100 transition-opacity bg-blue-500 text-white px-1.5 py-0.5 rounded text-[10px] font-medium flex items-center gap-1 pointer-events-none whitespace-nowrap">
                  <Move className="w-3 h-3" /> Glisser
                </div>
              )}
              {el.content}
              {viewMode === 'edit' && onRemoveElement && (
                <button
                  onClick={() => onRemoveElement(el.id)}
                  onMouseDown={(e) => e.stopPropagation()}
                  className="absolute -top-2 -right-2 opacity-0 group-hover/el:opacity-100 transition-opacity p-0.5 bg-red-500 hover:bg-red-600 rounded-full shadow-md z-10"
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
              className={`relative group/el ${draggingClasses}`}
              onMouseDown={(e) => handleDragStart(e, el.id)}
            >
              {viewMode === 'edit' && (
                <div className="absolute -top-5 left-0 opacity-0 group-hover/el:opacity-100 transition-opacity bg-blue-500 text-white px-1.5 py-0.5 rounded text-[10px] font-medium flex items-center gap-1 pointer-events-none whitespace-nowrap z-10">
                  <Move className="w-3 h-3" /> Glisser
                </div>
              )}
              <img
                src={el.content}
                className={`object-cover ${editClasses}`}
                alt="element"
                draggable={false}
              />
              {viewMode === 'edit' && onRemoveElement && (
                <button
                  onClick={() => onRemoveElement(el.id)}
                  onMouseDown={(e) => e.stopPropagation()}
                  className="absolute -top-2 -right-2 opacity-0 group-hover/el:opacity-100 transition-opacity p-0.5 bg-red-500 hover:bg-red-600 rounded-full shadow-md z-10"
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
              className={`relative group/el p-1 ${editClasses} ${draggingClasses}`}
              onMouseDown={(e) => handleDragStart(e, el.id)}
            >
              {viewMode === 'edit' && (
                <div className="absolute -top-5 left-0 opacity-0 group-hover/el:opacity-100 transition-opacity bg-blue-500 text-white px-1.5 py-0.5 rounded text-[10px] font-medium flex items-center gap-1 pointer-events-none whitespace-nowrap z-10">
                  <Move className="w-3 h-3" /> Glisser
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
                  className="absolute -top-2 -right-2 opacity-0 group-hover/el:opacity-100 transition-opacity p-0.5 bg-red-500 hover:bg-red-600 rounded-full shadow-md z-10"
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
          {/* Profile photo zone guide */}
          <div className="absolute bottom-0 left-6 pointer-events-none z-50">
            <div className="relative" style={{ marginBottom: '-72px' }}>
              <div className="w-36 h-36 rounded-full border-4 border-dashed border-blue-400 bg-blue-500/10 backdrop-blur-sm flex items-center justify-center">
                <div className="text-center px-2">
                  <p className="text-xs font-semibold text-blue-200 drop-shadow-md">Photo</p>
                  <p className="text-[10px] text-blue-300 drop-shadow-md">LinkedIn</p>
                </div>
              </div>
            </div>
          </div>

          {/* Grid overlay */}
          <div className="absolute inset-0 pointer-events-none z-40">
            <svg className="w-full h-full opacity-10">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-gray-400" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>
        </>
      )}
    </div>
  );

  // ─── PREVIEW MODE ────────────────────────────────────────────────────────────
  if (viewMode === 'preview') {
    const isMobile = device === 'mobile';

    return (
      <div className="flex-1 bg-[#f3f2ef] overflow-auto flex flex-col items-center py-6 px-4 relative z-10">
        {/* Device toggle — always visible in preview, even on small screens */}
        {onDeviceChange && (
          <div className="flex items-center gap-1 bg-white rounded-xl border border-[#e0dfdc] p-1 shadow-sm mb-5">
            <button
              onClick={() => onDeviceChange('desktop')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                !isMobile
                  ? 'bg-[#0A66C2] text-white shadow-sm'
                  : 'text-neutral-500 hover:text-neutral-700 hover:bg-neutral-100'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Desktop</span>
            </button>
            <button
              onClick={() => onDeviceChange('mobile')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                isMobile
                  ? 'bg-[#0A66C2] text-white shadow-sm'
                  : 'text-neutral-500 hover:text-neutral-700 hover:bg-neutral-100'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Mobile</span>
            </button>
          </div>
        )}

        {/* LinkedIn profile card mockup */}
        <div
          className="bg-white rounded-lg shadow-sm border border-[#e0dfdc] overflow-hidden transition-all duration-300"
          style={{ width: isMobile ? 375 : Math.min(1128, window.innerWidth - 32) }}
        >
          {/* Banner */}
          <div
            className="relative w-full"
            style={{ height: isMobile ? 112 : 200 }}
          >
            {renderBannerContent()}
          </div>

          {/* Profile Info */}
          <div className={`${isMobile ? 'px-4 pb-4' : 'px-6 pb-6'} relative`}>

            {/* Profile Picture */}
            <div className={`absolute ${isMobile ? '-top-[46px] left-4' : '-top-[72px] left-6'}`}>
              <div
                className={`${isMobile ? 'w-[92px] h-[92px]' : 'w-36 h-36'} rounded-full border-4 border-white overflow-hidden flex items-center justify-center shadow-xl`}
                style={{ background: 'linear-gradient(135deg, #7c3aed, #2563eb)' }}
              >
                {profilePhoto ? (
                  <img src={profilePhoto} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <span className={`${isMobile ? 'text-3xl' : 'text-5xl'} font-bold text-white`}>
                    {avatarLetter}
                  </span>
                )}
              </div>
            </div>

            {/* More button */}
            {!isMobile && (
              <div className="flex justify-end pt-4 mb-1">
                <button className="p-1.5 hover:bg-gray-100 rounded-full text-gray-600">
                  <MoreHorizontal className="w-6 h-6" />
                </button>
              </div>
            )}

            <div className={`flex flex-col ${isMobile ? 'mt-14' : 'md:flex-row gap-4 mt-10'}`}>
              <div className="flex-1">
                {/* Name */}
                <div className={`flex items-center gap-2 mb-1 ${isMobile ? 'flex-wrap' : ''}`}>
                  <h1 className={`${isMobile ? 'text-[18px]' : 'text-xl'} font-bold text-[rgba(0,0,0,0.9)]`}>
                    {displayName}
                  </h1>
                  {!isMobile && <span className="text-sm text-gray-500">(He/Him)</span>}
                </div>

                {/* Headline */}
                <p className={`${isMobile ? 'text-[13px]' : 'text-[15px]'} text-[#191919] leading-snug mb-2`}>
                  {subtitle || 'Votre titre professionnel'}
                </p>

                {isMobile ? (
                  <div className="text-[12px] text-gray-500 mb-3">
                    San Francisco, CA ·{' '}
                    <a href="#" className="text-[#0A66C2] font-semibold hover:underline">
                      Coordonnées
                    </a>
                  </div>
                ) : (
                  <div className="flex items-center gap-1 text-sm text-gray-600 mb-1">
                    <span>San Francisco, CA</span>
                    <span className="mx-1">·</span>
                    <a href="#" className="text-[#0A66C2] font-semibold hover:underline">Coordonnées</a>
                    <span className="mx-1">·</span>
                    <a href="#" className="text-[#0A66C2] font-semibold hover:underline">Plus de 500 relations</a>
                  </div>
                )}

                {/* Action Buttons */}
                <div className={`flex items-center gap-2 ${isMobile ? 'flex-col mt-2' : 'flex-row flex-wrap mt-4'}`}>
                  <button className={`${isMobile ? 'w-full justify-center' : ''} flex items-center gap-2 bg-[#0A66C2] text-white px-4 py-1.5 rounded-full font-semibold hover:bg-[#004182] transition-colors text-sm`}>
                    <UserPlus className="w-4 h-4" />
                    <span>Se connecter</span>
                  </button>
                  <button className={`${isMobile ? 'w-full justify-center' : ''} flex items-center gap-2 border-2 border-[#0A66C2] text-[#0A66C2] px-4 py-1.5 rounded-full font-semibold hover:bg-blue-50 transition-colors text-sm`}>
                    <Send className="w-4 h-4" />
                    <span>Message</span>
                  </button>
                  {!isMobile && (
                    <button className="border-2 border-gray-600 text-gray-700 px-4 py-1.5 rounded-full font-semibold hover:bg-gray-100 transition-colors text-sm">
                      Plus
                    </button>
                  )}
                </div>
              </div>

              {/* Company / Education sidebar — Desktop only */}
              {!isMobile && (
                <div className="flex flex-col gap-3 pl-4 border-l border-gray-200 min-w-[200px]">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center bg-white rounded border border-gray-200 p-1.5">
                      <Building2 className="w-full h-full text-gray-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-gray-900 truncate">Entreprise actuelle</div>
                      <div className="text-xs text-gray-500">Employeur</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center bg-white rounded border border-gray-200 p-1.5">
                      <GraduationCap className="w-full h-full text-gray-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-gray-900 truncate">Établissement</div>
                      <div className="text-xs text-gray-500">Formation</div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile: Company row */}
            {isMobile && (
              <div className="mt-4 pt-3 border-t border-gray-200 space-y-2">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-gray-500 flex-shrink-0" />
                  <span className="text-xs text-gray-600">Entreprise actuelle</span>
                </div>
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-gray-500 flex-shrink-0" />
                  <span className="text-xs text-gray-600">Établissement</span>
                </div>
              </div>
            )}

            {/* Mutual connections */}
            <div className={`${isMobile ? 'mt-3' : 'mt-4 pt-4 border-t border-gray-200'}`}>
              <div className={`flex items-center gap-2 ${isMobile ? 'text-xs' : 'text-sm'} text-gray-600`}>
                <div className="flex -space-x-2">
                  <div className={`${isMobile ? 'w-5 h-5' : 'w-6 h-6'} rounded-full bg-amber-500 flex items-center justify-center text-white text-[10px] ring-2 ring-white font-semibold`}>A</div>
                  <div className={`${isMobile ? 'w-5 h-5' : 'w-6 h-6'} rounded-full bg-blue-600 flex items-center justify-center text-white text-[10px] ring-2 ring-white font-semibold`}>M</div>
                </div>
                <span>Aminata D., Moussa Ndiaye et 157 relations en commun</span>
              </div>
            </div>
          </div>
        </div>

        {/* LinkedIn dimensions note */}
        <p className="mt-4 text-xs text-neutral-400 text-center">
          Format LinkedIn : 1584 × 396 px · {isMobile ? 'Vue mobile' : 'Vue desktop'}
        </p>
      </div>
    );
  }

  // ─── EDIT MODE ────────────────────────────────────────────────────────────────
  // The banner is 4:1 ratio (LinkedIn standard). On small screens we scale it
  // down to fit, using a CSS transform with a wrapper that preserves layout height.
  const BANNER_W = 792;
  const BANNER_H = 198;

  return (
    <div className="flex-1 bg-[#f0f2f5] overflow-auto flex items-center justify-center p-4 md:p-8 relative z-10">
      {/* Responsive scale wrapper */}
      <div
        className="relative"
        style={{
          // The wrapper takes the visual space of the scaled canvas
          width: '100%',
          maxWidth: BANNER_W,
        }}
      >
        <div
          className="shadow-2xl relative select-none bg-white"
          style={{
            width: BANNER_W,
            height: BANNER_H,
            // Scale down to fit the available width on small screens
            transformOrigin: 'top left',
          }}
        >
          {renderBannerContent()}
          {/* Subtle selection border */}
          <div className="absolute inset-0 border-2 border-transparent hover:border-black/5 pointer-events-none transition-colors z-30" />
        </div>
      </div>
    </div>
  );
}
