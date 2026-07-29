import React, { useRef, useState, useCallback } from 'react';
import { Upload, Image as ImageIcon, User, Trash2, Edit2, X, Check, ZoomIn, AlertCircle } from 'lucide-react';
import { useLanguage } from '../../../contexts/LanguageContext';
import { useEscapeKey } from '../../../hooks/useEscapeKey';

const MAX_FILE_SIZE_MB = 5;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml'];

function validateImageFile(file: File): string | null {
  if (!ALLOWED_TYPES.includes(file.type)) {
    return `Format non supporté. Utilisez : JPG, PNG, GIF, WebP ou SVG.`;
  }
  if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
    return `Image trop lourde (${(file.size / 1024 / 1024).toFixed(1)}MB). Maximum : ${MAX_FILE_SIZE_MB}MB.`;
  }
  return null;
}

export interface LibraryImage {
  id: string;
  url: string;
  name: string;
  createdAt: Date;
}

interface ImagesPanelProps {
  onUpload?: (file: File) => void;
  onSelect?: (imageUrl: string) => void;
  onProfilePhotoUpload?: (file: File) => void;
  libraryImages?: LibraryImage[];
  onDeleteLibraryImage?: (imageId: string) => void;
  onRenameLibraryImage?: (imageId: string, newName: string) => void;
  profilePhoto?: string;
  backgroundImage?: string;
  onRemoveProfilePhoto?: () => void;
  onRemoveBackgroundImage?: () => void;
}

export function ImagesPanel({ 
  onUpload, 
  onSelect, 
  onProfilePhotoUpload,
  libraryImages = [],
  onDeleteLibraryImage,
  onRenameLibraryImage,
  profilePhoto,
  backgroundImage,
  onRemoveProfilePhoto,
  onRemoveBackgroundImage
}: ImagesPanelProps) {
  const { t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const profilePhotoInputRef = useRef<HTMLInputElement>(null);
  const libraryInputRef = useRef<HTMLInputElement>(null);
  
  const [editingImageId, setEditingImageId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  useEscapeKey(() => setPreviewImage(null), !!previewImage);
  const [fileError, setFileError] = useState<string | null>(null);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = ''; // ✅ reset immédiat pour permettre re-sélection du même fichier
    if (!file) return;
    const error = validateImageFile(file);
    if (error) { setFileError(error); return; }
    setFileError(null);
    if (onUpload) onUpload(file);
  }, [onUpload]);

  const handleProfilePhotoSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = ''; // ✅ reset immédiat
    if (!file) return;
    const error = validateImageFile(file);
    if (error) { setFileError(error); return; }
    setFileError(null);
    if (onProfilePhotoUpload) onProfilePhotoUpload(file);
  }, [onProfilePhotoUpload]);

  const handleLibraryUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = ''; // ✅ reset immédiat
    if (!file) return;
    const error = validateImageFile(file);
    if (error) { setFileError(error); return; }
    setFileError(null);
    if (onUpload) onUpload(file);
  }, [onUpload]);

  const startEditing = (image: LibraryImage) => {
    setEditingImageId(image.id);
    setEditingName(image.name);
  };

  const confirmRename = () => {
    if (editingImageId && editingName.trim() && onRenameLibraryImage) {
      onRenameLibraryImage(editingImageId, editingName.trim());
    }
    setEditingImageId(null);
    setEditingName('');
  };

  const cancelEditing = () => {
    setEditingImageId(null);
    setEditingName('');
  };

  return (
    <div className="fixed md:relative inset-0 md:inset-auto top-14 md:top-0 bottom-16 md:bottom-0 w-full md:w-[320px] h-auto md:h-full bg-white dark:bg-neutral-900 border-r-0 md:border-r border-neutral-200 dark:border-neutral-800 flex flex-col z-40 md:z-auto md:shrink-0 overflow-hidden transition-all">
      <div className="p-4 md:p-5 border-b border-neutral-200 dark:border-neutral-800">
        <h2 className="text-base md:text-lg font-bold text-neutral-900 dark:text-white">{t('banner.images.title')}</h2>
        <p className="text-[10px] md:text-xs text-neutral-500 dark:text-neutral-400 mt-1">{t('banner.images.subtitle')}</p>
      </div>

      <div className="p-4 md:p-5 flex-1 overflow-y-auto custom-scrollbar">
        {/* Erreur fichier */}
        {fileError && (
          <div className="mb-4 flex items-start gap-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-400 text-xs">
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <div>
              <span>{fileError}</span>
              <button onClick={() => setFileError(null)} className="ml-2 underline">Fermer</button>
            </div>
          </div>
        )}
        {/* Profile Photo Upload */}
        <div className="mb-5 md:mb-6">
          <h3 className="text-[10px] md:text-xs font-bold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider mb-2 md:mb-3">
            {t('banner.images.profilePhoto')}
          </h3>
          <input
            ref={profilePhotoInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleProfilePhotoSelect}
          />
          
          {profilePhoto ? (
            <div className="relative group">
              <div className="w-full h-28 md:h-32 rounded-xl overflow-hidden border-2 border-brand-400 dark:border-brand-500">
                <img src={profilePhoto} alt="Profile" className="w-full h-full object-cover" />
              </div>
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 rounded-xl">
                <button
                  onClick={() => profilePhotoInputRef.current?.click()}
                  className="p-2 bg-white dark:bg-neutral-800 rounded-full hover:bg-brand-100 dark:hover:bg-brand-900 transition-colors"
                  title={t('banner.images.edit')}
                >
                  <Edit2 className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                </button>
                <button
                  onClick={onRemoveProfilePhoto}
                  className="p-2 bg-white dark:bg-neutral-800 rounded-full hover:bg-red-100 dark:hover:bg-red-900 transition-colors"
                  title={t('banner.images.delete')}
                >
                  <Trash2 className="w-4 h-4 text-red-600 dark:text-red-400" />
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => profilePhotoInputRef.current?.click()}
              className="w-full h-28 md:h-32 border-2 border-dashed border-brand-400 dark:border-brand-500 rounded-xl bg-brand-50 dark:bg-brand-900/10 flex flex-col items-center justify-center gap-2 md:gap-3 hover:bg-brand-100 dark:hover:bg-brand-900/20 hover:border-brand-500 dark:hover:border-brand-400 transition-all group active:scale-[0.98]"
            >
              <div className="p-2.5 md:p-3 bg-white dark:bg-neutral-800 rounded-full shadow-soft group-hover:scale-110 group-hover:shadow-lg transition-all">
                <User className="w-5 h-5 md:w-6 md:h-6 text-brand-600 dark:text-brand-400" />
              </div>
              <span className="text-xs md:text-sm font-semibold text-brand-600 dark:text-brand-400">{t('banner.images.importProfile')}</span>
              <span className="text-[10px] md:text-xs text-neutral-600 dark:text-neutral-400">{t('banner.images.profileFormat')}</span>
            </button>
          )}
        </div>

        {/* Banner Image Upload */}
        <div className="mb-5 md:mb-6">
          <h3 className="text-[10px] md:text-xs font-bold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider mb-2 md:mb-3">
            {t('banner.images.backgroundImage')}
          </h3>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileSelect}
          />
          
          {backgroundImage ? (
            <div className="relative group">
              <div className="w-full h-28 md:h-32 rounded-xl overflow-hidden border-2 border-brand-400 dark:border-brand-500">
                <img src={backgroundImage} alt="Background" className="w-full h-full object-cover" />
              </div>
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 rounded-xl">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2 bg-white dark:bg-neutral-800 rounded-full hover:bg-brand-100 dark:hover:bg-brand-900 transition-colors"
                  title={t('banner.images.edit')}
                >
                  <Edit2 className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                </button>
                <button
                  onClick={onRemoveBackgroundImage}
                  className="p-2 bg-white dark:bg-neutral-800 rounded-full hover:bg-red-100 dark:hover:bg-red-900 transition-colors"
                  title={t('banner.images.delete')}
                >
                  <Trash2 className="w-4 h-4 text-red-600 dark:text-red-400" />
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full h-28 md:h-32 border-2 border-dashed border-brand-400 dark:border-brand-500 rounded-xl bg-brand-50 dark:bg-brand-900/10 flex flex-col items-center justify-center gap-2 md:gap-3 hover:bg-brand-100 dark:hover:bg-brand-900/20 hover:border-brand-500 dark:hover:border-brand-400 transition-all group active:scale-[0.98]"
            >
              <div className="p-2.5 md:p-3 bg-white dark:bg-neutral-800 rounded-xl shadow-soft group-hover:scale-110 group-hover:shadow-lg transition-all">
                <Upload className="w-5 h-5 md:w-6 md:h-6 text-brand-600 dark:text-brand-400" />
              </div>
              <span className="text-xs md:text-sm font-semibold text-brand-600 dark:text-brand-400">{t('banner.images.importImage')}</span>
              <span className="text-[10px] md:text-xs text-neutral-600 dark:text-neutral-400">{t('banner.images.imageFormat')}</span>
            </button>
          )}
        </div>

        {/* Library */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-bold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider">
              {t('banner.images.library')}
            </h3>
            <input
              ref={libraryInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleLibraryUpload}
            />
            <button
              onClick={() => libraryInputRef.current?.click()}
              className="p-1.5 text-brand-600 dark:text-brand-400 hover:bg-brand-100 dark:hover:bg-brand-900/30 rounded-lg transition-colors"
              title="Ajouter une image"
            >
              <Upload className="w-4 h-4" />
            </button>
          </div>

          {libraryImages.length === 0 ? (
            <div className="text-center py-8 text-neutral-400 dark:text-neutral-500">
              <ImageIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p className="text-sm">Aucune image dans la bibliothèque</p>
              <p className="text-xs mt-1">Cliquez sur + pour ajouter des images</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {libraryImages.map((image) => (
                <div
                  key={image.id}
                  className="relative group"
                >
                  <button
                    onClick={() => onSelect?.(image.url)}
                    className="aspect-square w-full bg-neutral-100 dark:bg-neutral-800 rounded-xl overflow-hidden hover:ring-2 hover:ring-brand-500 dark:hover:ring-brand-400 hover:ring-offset-2 transition-all shadow-soft hover:shadow-lg"
                  >
                    <img 
                      src={image.url} 
                      alt={image.name}
                      className="w-full h-full object-cover"
                    />
                  </button>
                  
                  {/* Action buttons overlay */}
                  <div className="absolute top-1 right-1 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setPreviewImage(image.url);
                      }}
                      className="p-1.5 bg-white/90 dark:bg-neutral-800/90 rounded-md hover:bg-white dark:hover:bg-neutral-700 transition-colors shadow-sm"
                      title="Agrandir"
                    >
                      <ZoomIn className="w-3 h-3 text-neutral-600 dark:text-neutral-300" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        startEditing(image);
                      }}
                      className="p-1.5 bg-white/90 dark:bg-neutral-800/90 rounded-md hover:bg-brand-100 dark:hover:bg-brand-900 transition-colors shadow-sm"
                      title={t('banner.images.edit')}
                    >
                      <Edit2 className="w-3 h-3 text-brand-600 dark:text-brand-400" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteLibraryImage?.(image.id);
                      }}
                      className="p-1.5 bg-white/90 dark:bg-neutral-800/90 rounded-md hover:bg-red-100 dark:hover:bg-red-900 transition-colors shadow-sm"
                      title={t('banner.images.delete')}
                    >
                      <Trash2 className="w-3 h-3 text-red-600 dark:text-red-400" />
                    </button>
                  </div>

                  {/* Image name */}
                  {editingImageId === image.id ? (
                    <div className="absolute bottom-0 left-0 right-0 p-1.5 bg-white dark:bg-neutral-800 rounded-b-xl flex gap-1">
                      <input
                        type="text"
                        value={editingName}
                        onChange={(e) => setEditingName(e.target.value)}
                        className="flex-1 text-[10px] px-2 py-1 bg-neutral-100 dark:bg-neutral-700 rounded text-neutral-900 dark:text-white"
                        autoFocus
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') confirmRename();
                          if (e.key === 'Escape') cancelEditing();
                        }}
                      />
                      <button
                        onClick={confirmRename}
                        className="p-1 bg-green-100 dark:bg-green-900/30 rounded hover:bg-green-200 dark:hover:bg-green-900/50"
                      >
                        <Check className="w-3 h-3 text-green-600 dark:text-green-400" />
                      </button>
                      <button
                        onClick={cancelEditing}
                        className="p-1 bg-red-100 dark:bg-red-900/30 rounded hover:bg-red-200 dark:hover:bg-red-900/50"
                      >
                        <X className="w-3 h-3 text-red-600 dark:text-red-400" />
                      </button>
                    </div>
                  ) : (
                    <div className="absolute bottom-0 left-0 right-0 p-1.5 bg-gradient-to-t from-black/60 to-transparent rounded-b-xl">
                      <p className="text-[10px] text-white truncate text-center">
                        {image.name}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Image Preview Modal */}
      {previewImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Aperçu de l'image"
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setPreviewImage(null)}
        >
          <div className="relative max-w-[90%] max-h-[90%]">
            <img 
              src={previewImage} 
              alt="Preview" 
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
            />
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute -top-3 -right-3 p-2 bg-white dark:bg-neutral-800 rounded-full shadow-lg hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
            >
              <X className="w-5 h-5 text-neutral-600 dark:text-neutral-300" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
