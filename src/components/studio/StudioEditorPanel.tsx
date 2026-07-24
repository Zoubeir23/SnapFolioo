import React, { ReactNode } from 'react';
import { ArrowLeft, Type, Sparkles } from 'lucide-react';

interface StudioEditorPanelProps {
  title: string;
  lastSaved?: Date | null;
  onBack?: () => void;
  children: ReactNode;
}

/**
 * Panneau d'édition flottant - Style Glassmorphism
 * Fond sombre semi-transparent avec inputs low-contrast
 */
export function StudioEditorPanel({ title, lastSaved, onBack, children }: StudioEditorPanelProps) {
  const formatTime = (date: Date | null | undefined) => {
    if (!date) return '';
    return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <aside className="w-80 flex flex-col border-r border-white/10 bg-slate-900/95 backdrop-blur-sm z-10">
      {/* Header du panneau */}
      <div className="h-16 flex items-center justify-between px-6 border-b border-white/5">
        <div>
          <h2 className="font-semibold text-sm tracking-wide text-white">{title}</h2>
          {lastSaved && (
            <p className="text-xs text-slate-300 mt-0.5">
              Sauvegardé • {formatTime(lastSaved)}
            </p>
          )}
        </div>
        {onBack && (
          <button
            onClick={onBack}
            className="text-slate-400 hover:text-white transition"
            aria-label="Retour"
          >
            <ArrowLeft size={18} />
          </button>
        )}
      </div>

      {/* Zone de scroll avec les contrôles */}
      <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
        {children}
      </div>
    </aside>
  );
}

/**
 * Groupe de champ d'édition
 */
interface FieldGroupProps {
  label: string;
  icon?: typeof Type;
  children: ReactNode;
}

export function EditorFieldGroup({ label, icon: Icon, children }: FieldGroupProps) {
  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          {label}
        </label>
        {Icon && <Icon size={14} className="text-slate-500" />}
      </div>
      {children}
    </div>
  );
}

/**
 * Input Textarea style Studio
 */
interface StudioTextareaProps {
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  placeholder?: string;
}

export function StudioTextarea({ value, onChange, rows = 3, placeholder }: StudioTextareaProps) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      rows={rows}
      placeholder={placeholder}
      className="
        w-full bg-slate-700 text-white text-sm rounded-lg p-3
        border border-transparent focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500
        outline-none transition resize-none placeholder-slate-400 shadow-sm
      "
      spellCheck={false}
    />
  );
}

/**
 * Input simple style Studio
 */
interface StudioInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

export function StudioInput({ value, onChange, placeholder, disabled }: StudioInputProps) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      disabled={disabled}
      className="
        flex-1 bg-slate-800 text-slate-400 text-xs rounded px-2 py-1.5
        border border-white/5 outline-none focus:border-indigo-500 transition
        disabled:opacity-50 disabled:cursor-not-allowed
      "
    />
  );
}

/**
 * Bouton avec icône AI
 */
interface AIButtonProps {
  onClick?: () => void;
  children: ReactNode;
}

export function AIButton({ onClick, children }: AIButtonProps) {
  return (
    <button
      onClick={onClick}
      className="
        w-full py-2.5 rounded-lg border border-slate-600 text-slate-300
        hover:border-white hover:text-white transition text-sm
        flex items-center justify-center gap-2
      "
    >
      <Sparkles size={16} />
      {children}
    </button>
  );
}
