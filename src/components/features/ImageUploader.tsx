import React, { useState, useRef } from 'react';
import { Upload, X, Loader } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { logger } from '../../lib/logger';
import { useEscapeKey } from '../../hooks/useEscapeKey';

interface ImageUploaderProps {
  onUploadComplete: (url: string) => void;
  onClose: () => void;
  currentImage?: string;
}

export function ImageUploader({ onUploadComplete, onClose, currentImage }: ImageUploaderProps) {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(currentImage || null);
  const [file, setFile] = useState<File | null>(null);
  const [urlInput, setUrlInput] = useState(currentImage || '');
  const [mode, setMode] = useState<'upload' | 'url'>('upload');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = (selectedFile: File) => {
    // Vérifier le type de fichier
    if (!selectedFile.type.startsWith('image/')) {
      showToast('error', 'Veuillez sélectionner une image valide');
      return;
    }

    // Vérifier la taille (max 5MB)
    if (selectedFile.size > 5 * 1024 * 1024) {
      showToast('error', 'L\'image ne doit pas dépasser 5MB');
      return;
    }

    setFile(selectedFile);

    // Créer un aperçu
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(selectedFile);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      processFile(selectedFile);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      processFile(droppedFile);
    }
  };

  const uploadImage = async () => {
    if (!file) {
      showToast('error', 'Aucun fichier sélectionné');
      return;
    }

    if (!user) {
      showToast('error', 'Vous devez être connecté pour télécharger des images');
      logger.error('Tentative d\'upload sans session utilisateur');
      return;
    }

    try {
      setUploading(true);

      // Créer un nom de fichier unique
      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}/${Date.now()}.${fileExt}`;

      // Upload vers Supabase Storage
      const { data, error } = await supabase.storage
        .from('portfolio-images')
        .upload(fileName, file, {
          cacheControl: '3600',
          upsert: false,
        });

      if (error) throw error;

      // Obtenir l'URL publique
      const { data: urlData } = supabase.storage
        .from('portfolio-images')
        .getPublicUrl(data.path);

      onUploadComplete(urlData.publicUrl);
      showToast('success', 'Image téléchargée avec succès!');
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Erreur inconnue lors de l\'upload';
      
      logger.error('Error uploading image', error);
      
      // Messages d'erreur spécifiques
      let userMessage = errorMessage;
      if (errorMessage.includes('Bucket not found')) {
        userMessage = 'Le bucket de stockage n\'existe pas. Veuillez créer le bucket "portfolio-images" dans Supabase.';
      } else if (errorMessage.includes('new row violates row-level security')) {
        userMessage = 'Erreur de permissions. Vérifiez les politiques RLS du bucket.';
      } else if (errorMessage.includes('File size exceeds')) {
        userMessage = 'Le fichier est trop volumineux. Taille maximale: 5MB.';
      }
      
      showToast('error', `Erreur lors de l'upload : ${userMessage}`);
    } finally {
      setUploading(false);
    }
  };

  const handleUrlSubmit = () => {
    if (urlInput.trim()) {
      onUploadComplete(urlInput.trim());
    }
  };

  useEscapeKey(onClose);

  return (
    <div role="dialog" aria-modal="true" aria-label="Ajouter une image" className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div 
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white dark:bg-neutral-900 rounded-xl sm:rounded-2xl shadow-2xl border border-neutral-200 dark:border-neutral-700"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-4 sm:p-6 border-b border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800/50 sticky top-0 z-10">
          <h2 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-white">Ajouter une image</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700 hover:text-neutral-900 dark:hover:text-white transition-colors"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 bg-white dark:bg-neutral-900">
          {/* Mode selector */}
          <div className="flex gap-2 mb-4 sm:mb-6">
            <button
              onClick={() => setMode('upload')}
              className={`flex-1 py-2 sm:py-2.5 px-3 sm:px-4 rounded-lg sm:rounded-xl font-semibold text-xs sm:text-sm transition-all duration-200 ${
                mode === 'upload'
                  ? 'bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-lg shadow-brand-500/30'
                  : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700'
              }`}
            >
              Télécharger
            </button>
            <button
              onClick={() => setMode('url')}
              className={`flex-1 py-2 sm:py-2.5 px-3 sm:px-4 rounded-lg sm:rounded-xl font-semibold text-xs sm:text-sm transition-all duration-200 ${
                mode === 'url'
                  ? 'bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-lg shadow-brand-500/30'
                  : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700'
              }`}
            >
              URL
            </button>
          </div>

          {mode === 'upload' ? (
            <>
              {/* Upload area */}
              <div
                role="button"
                tabIndex={0}
                aria-label="Glissez-déposez une image ou appuyez pour sélectionner un fichier"
                onClick={() => fileInputRef.current?.click()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-lg sm:rounded-xl p-6 sm:p-12 text-center cursor-pointer transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 ${
                  isDragging
                    ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 scale-[1.02]'
                    : 'border-neutral-300 dark:border-neutral-600 hover:border-brand-500 dark:hover:border-brand-400 hover:bg-neutral-50 dark:hover:bg-neutral-800/50'
                }`}
              >
                {preview ? (
                  <div className="relative inline-block">
                    <img
                      src={preview}
                      alt="Aperçu"
                      className="max-h-48 sm:max-h-64 max-w-full rounded-lg sm:rounded-xl shadow-xl object-contain"
                    />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setPreview(null);
                        setFile(null);
                        if (fileInputRef.current) {
                          fileInputRef.current.value = '';
                        }
                      }}
                      className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition shadow-lg z-10"
                      aria-label="Supprimer l'image"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <>
                    <Upload className="w-12 h-12 sm:w-16 sm:h-16 mx-auto text-neutral-400 dark:text-neutral-500 mb-3 sm:mb-4" />
                    <p className="text-sm sm:text-base font-semibold text-neutral-700 dark:text-neutral-300 mb-1 sm:mb-2">
                      {isDragging ? 'Déposez l\'image ici' : 'Glissez-déposez ou cliquez pour sélectionner'}
                    </p>
                    <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
                      PNG, JPG, GIF jusqu'à 5MB
                    </p>
                  </>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />

              {file && (
                <div className="mt-4 sm:mt-6 flex gap-2 sm:gap-3">
                  <button
                    onClick={onClose}
                    className="flex-1 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl border-2 border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 font-semibold text-sm sm:text-base hover:bg-neutral-50 dark:hover:bg-neutral-800 hover:border-brand-400 dark:hover:border-brand-500 transition-all duration-200 active:scale-[0.98]"
                  >
                    Annuler
                  </button>
                  <button
                    onClick={uploadImage}
                    disabled={uploading}
                    className="flex-1 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 text-white font-semibold text-sm sm:text-base hover:from-brand-600 hover:to-brand-700 shadow-lg shadow-brand-500/30 hover:shadow-xl hover:shadow-brand-500/40 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 active:scale-[0.98]"
                  >
                    {uploading ? (
                      <>
                        <Loader className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
                        <span className="hidden sm:inline">Téléchargement...</span>
                        <span className="sm:hidden">Chargement...</span>
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 sm:w-5 sm:h-5" />
                        Télécharger
                      </>
                    )}
                  </button>
                </div>
              )}
            </>
          ) : (
            <>
              {/* URL input */}
              <div className="space-y-3 sm:space-y-4">
                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                    URL de l'image
                  </label>
                  <input
                    type="url"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder="https://exemple.com/image.jpg"
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base bg-neutral-50 dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 rounded-lg sm:rounded-xl text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-500 focus:border-brand-500 dark:focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 outline-none transition-all duration-200"
                  />
                </div>

                {urlInput && (
                  <div className="border-2 border-neutral-200 dark:border-neutral-700 rounded-lg sm:rounded-xl p-3 sm:p-4 bg-neutral-50 dark:bg-neutral-800/50">
                    <p className="text-xs sm:text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2 sm:mb-3">Aperçu :</p>
                    <div className="relative">
                      <img
                        src={urlInput}
                        alt="Aperçu"
                        className="max-h-48 sm:max-h-64 w-full mx-auto rounded-lg object-contain"
                        onError={(e) => {
                          e.currentTarget.src = 'https://via.placeholder.com/400x300?text=Image+invalide';
                        }}
                      />
                    </div>
                  </div>
                )}

                <div className="flex gap-2 sm:gap-3 pt-2">
                  <button
                    onClick={onClose}
                    className="flex-1 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl border-2 border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 font-semibold text-sm sm:text-base hover:bg-neutral-50 dark:hover:bg-neutral-800 hover:border-brand-400 dark:hover:border-brand-500 transition-all duration-200 active:scale-[0.98]"
                  >
                    Annuler
                  </button>
                  <button
                    onClick={handleUrlSubmit}
                    disabled={!urlInput.trim()}
                    className="flex-1 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 text-white font-semibold text-sm sm:text-base hover:from-brand-600 hover:to-brand-700 shadow-lg shadow-brand-500/30 hover:shadow-xl hover:shadow-brand-500/40 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
                  >
                    <span className="hidden sm:inline">Utiliser cette URL</span>
                    <span className="sm:hidden">Utiliser</span>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
