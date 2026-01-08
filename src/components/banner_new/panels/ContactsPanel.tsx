import { Github, Linkedin, Mail, Globe, Twitter, Instagram, Youtube, Facebook, Plus, X } from 'lucide-react';
import React, { useState } from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';

export interface ContactInfo {
  github?: string;
  linkedin?: string;
  email?: string;
  website?: string;
  twitter?: string;
  instagram?: string;
  youtube?: string;
  facebook?: string;
}

// Track which contacts are "added" to the banner
export interface AddedContacts {
  github?: boolean;
  linkedin?: boolean;
  email?: boolean;
  website?: boolean;
  twitter?: boolean;
  instagram?: boolean;
  youtube?: boolean;
  facebook?: boolean;
}

interface ContactsPanelProps {
  contacts: ContactInfo;
  onChange: (contacts: ContactInfo) => void;
  addedContacts: AddedContacts;
  onToggleAddedContact: (key: keyof ContactInfo, added: boolean) => void;
  showContactsOnBanner: boolean;
  onToggleShowContacts: (show: boolean) => void;
}

const CONTACT_FIELDS = [
  { key: 'github', label: 'GitHub', icon: Github, placeholder: 'username' },
  { key: 'linkedin', label: 'LinkedIn', icon: Linkedin, placeholder: 'in/username' },
  { key: 'email', label: 'Email', icon: Mail, placeholder: 'you@email.com' },
  { key: 'website', label: 'Website', icon: Globe, placeholder: 'yoursite.com' },
  { key: 'twitter', label: 'X', icon: Twitter, placeholder: '@username' },
  { key: 'instagram', label: 'Instagram', icon: Instagram, placeholder: '@username' },
  { key: 'youtube', label: 'YouTube', icon: Youtube, placeholder: '@channel' },
  { key: 'facebook', label: 'Facebook', icon: Facebook, placeholder: 'username' },
] as const;

export function ContactsPanel({ 
  contacts, 
  onChange, 
  addedContacts,
  onToggleAddedContact,
  showContactsOnBanner, 
  onToggleShowContacts 
}: ContactsPanelProps) {
  const { t } = useLanguage();
  const [editingField, setEditingField] = useState<string | null>(null);

  const handleChange = (key: keyof ContactInfo, value: string) => {
    onChange({
      ...contacts,
      [key]: value
    });
  };

  const handleAddContact = (key: keyof ContactInfo) => {
    const value = contacts[key];
    if (value && value.trim()) {
      onToggleAddedContact(key, true);
      setEditingField(null);
    }
  };

  const handleRemoveContact = (key: keyof ContactInfo) => {
    onToggleAddedContact(key, false);
  };

  // Count active contacts
  const activeCount = Object.values(addedContacts).filter(Boolean).length;

  return (
    <div className="fixed md:relative inset-0 md:inset-auto top-14 md:top-0 bottom-16 md:bottom-0 w-full md:w-[320px] h-auto md:h-full bg-white dark:bg-neutral-900 border-r-0 md:border-r border-neutral-200 dark:border-neutral-800 flex flex-col z-40 md:z-auto md:shrink-0 overflow-hidden">
      <div className="p-4 md:p-5 border-b border-neutral-200 dark:border-neutral-800">
        <h2 className="text-base md:text-lg font-bold text-neutral-900 dark:text-white">{t('banner.contacts.title')}</h2>
        <p className="text-[10px] md:text-xs text-neutral-500 dark:text-neutral-400 mt-1">{t('banner.contacts.subtitle')}</p>
      </div>

      <div className="p-4 md:p-5 space-y-4 flex-1 overflow-y-auto">
        {/* Toggle affichage sur bannière */}
        <div className="flex items-center justify-between p-3 bg-neutral-50 dark:bg-neutral-800 rounded-xl">
          <div>
            <p className="text-sm font-medium text-neutral-900 dark:text-white">{t('banner.contacts.showOnBanner')}</p>
            <p className="text-[10px] text-neutral-500 dark:text-neutral-400">
              {t('banner.contacts.iconsWillAppear')} ({activeCount}/6)
            </p>
          </div>
          <button
            onClick={() => onToggleShowContacts(!showContactsOnBanner)}
            className={`relative w-12 h-6 rounded-full transition-colors ${
              showContactsOnBanner 
                ? 'bg-brand-500' 
                : 'bg-neutral-300 dark:bg-neutral-600'
            }`}
          >
            <div 
              className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-md transition-transform ${
                showContactsOnBanner ? 'translate-x-7' : 'translate-x-1'
              }`} 
            />
          </button>
        </div>

        {/* Contact Fields */}
        <div className="space-y-3">
          {CONTACT_FIELDS.map(({ key, label, icon: Icon, placeholder }) => {
            const value = contacts[key as keyof ContactInfo] || '';
            const isAdded = addedContacts[key as keyof AddedContacts] || false;
            const hasValue = value.trim().length > 0;

            return (
              <div key={key} className="space-y-1.5">
                <label className="flex items-center gap-2 text-xs font-medium text-neutral-700 dark:text-neutral-300">
                  <Icon className="w-4 h-4" />
                  {label}
                  {isAdded && (
                    <span className="ml-auto text-[10px] bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-0.5 rounded-full">
                      ✓ {t('banner.contacts.add')}
                    </span>
                  )}
                </label>
                
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={value}
                    onChange={(e) => handleChange(key as keyof ContactInfo, e.target.value)}
                    onFocus={() => setEditingField(key)}
                    placeholder={placeholder}
                    className={`flex-1 px-3 py-2.5 bg-white dark:bg-neutral-800 border rounded-lg text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all ${
                      isAdded 
                        ? 'border-green-300 dark:border-green-700 bg-green-50 dark:bg-green-900/10' 
                        : 'border-neutral-200 dark:border-neutral-700'
                    }`}
                    disabled={isAdded}
                  />
                  
                  {/* Add/Remove Button */}
                  {isAdded ? (
                    <button
                      onClick={() => handleRemoveContact(key as keyof ContactInfo)}
                      className="p-2.5 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors"
                      title={t('banner.images.delete')}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={() => handleAddContact(key as keyof ContactInfo)}
                      disabled={!hasValue || activeCount >= 6}
                      className={`p-2.5 rounded-lg transition-colors ${
                        hasValue && activeCount < 6
                          ? 'bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 hover:bg-brand-200 dark:hover:bg-brand-900/50'
                          : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-400 cursor-not-allowed'
                      }`}
                      title={activeCount >= 6 ? 'Maximum 6 contacts' : t('banner.contacts.add')}
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Warning if max reached */}
        {activeCount >= 6 && (
          <div className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl border border-amber-200 dark:border-amber-800">
            <p className="text-xs text-amber-700 dark:text-amber-300">
              ⚠️ <strong>Maximum:</strong> 6/6 contacts
            </p>
          </div>
        )}

        {/* Tip */}
        <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
          <p className="text-xs text-blue-700 dark:text-blue-300">
            💡 <strong>Tip:</strong> {t('banner.contacts.tip')}
          </p>
        </div>
      </div>
    </div>
  );
}
