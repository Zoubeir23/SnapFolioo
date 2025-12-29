import { useState, useRef } from 'react';
import { Upload, X, Loader } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { logger } from '../../lib/logger';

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
    if (!file || !user) return;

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

  return (
    <div className="overlay">
      <div className="modal max-w-2xl overflow-hidden">
        <div className="flex justify-between items-center p-6 border-b border-slate-200">
          <h2 className="text-2xl font-bold text-slate-900">Ajouter une image</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          {/* Mode selector */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setMode('upload')}
              className={`flex-1 py-2 px-4 rounded-lg font-semibold transition ${
                mode === 'upload'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Télécharger une image
            </button>
            <button
              onClick={() => setMode('url')}
              className={`flex-1 py-2 px-4 rounded-lg font-semibold transition ${
                mode === 'url'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              URL d'image
            </button>
          </div>

          {mode === 'upload' ? (
            <>
              {/* Upload area */}
              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition ${
                  isDragging
                    ? 'border-blue-500 bg-blue-50 scale-105'
                    : 'border-slate-300 hover:border-blue-500 hover:bg-blue-50/50'
                }`}
              >
                {preview ? (
                  <div className="relative">
                    <img
                      src={preview}
                      alt="Aperçu"
                      className="max-h-64 mx-auto rounded-lg shadow-lg"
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
                      className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <>
                    <Upload className="w-16 h-16 mx-auto text-slate-400 mb-4" />
                    <p className="text-lg font-semibold text-slate-700 mb-2">
                      {isDragging ? 'Déposez l\'image ici' : 'Glissez-déposez ou cliquez pour sélectionner'}
                    </p>
                    <p className="text-sm text-slate-500">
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
                <div className="mt-6 flex gap-3">
                  <button
                    onClick={onClose}
                    className="btn-secondary flex-1"
                  >
                    Annuler
                  </button>
                  <button
                    onClick={uploadImage}
                    disabled={uploading}
                    className="btn-primary flex-1"
                  >
                    {uploading ? (
                      <>
                        <Loader className="w-5 h-5 animate-spin" />
                        Téléchargement...
                      </>
                    ) : (
                      <>
                        <Upload className="w-5 h-5" />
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
              <div className="space-y-4">
                <div>
                  <label className="label">
                    URL de l'image
                  </label>
                  <input
                    type="url"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder="https://exemple.com/image.jpg"
                    className="input"
                  />
                </div>

                {urlInput && (
                  <div className="border border-slate-200 rounded-lg p-4 bg-slate-50">
                    <p className="text-sm font-semibold text-slate-700 mb-2">Aperçu :</p>
                    <img
                      src={urlInput}
                      alt="Aperçu"
                      className="max-h-48 mx-auto rounded-lg"
                      onError={(e) => {
                        e.currentTarget.src = 'https://via.placeholder.com/400x300?text=Image+invalide';
                      }}
                    />
                  </div>
                )}

                <div className="flex gap-3">
                  <button
                    onClick={onClose}
                    className="btn-secondary flex-1"
                  >
                    Annuler
                  </button>
                  <button
                    onClick={handleUrlSubmit}
                    disabled={!urlInput.trim()}
                    className="btn-primary flex-1"
                  >
                    Utiliser cette URL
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
