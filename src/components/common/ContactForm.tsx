/**
 * ============================================================================
 * COMPOSANT FORMULAIRE DE CONTACT - SNAPFOLIOO
 * ============================================================================
 *
 * Formulaire de contact validé avec Zod et intégration SendGrid.
 * Peut être intégré dans les portfolios publics pour recevoir des messages.
 */

import React, { useState } from 'react';
import { Send, Loader2, CheckCircle } from 'lucide-react';
import { useFormValidation } from '../../hooks/useFormValidation';
import { contactFormSchema, type ContactFormInput } from '../../lib/validation.schemas';
import { useDarkMode } from '../../hooks/useDarkMode';

interface ContactFormProps {
  portfolioId?: string;
  resumeId?: string;
  onSuccess?: () => void;
  recipientEmail?: string;
  className?: string;
}

export function ContactForm({
  portfolioId,
  resumeId,
  onSuccess,
  recipientEmail,
  className = ''
}: ContactFormProps) {
  const { isDark } = useDarkMode();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    values,
    getFieldProps,
    getFieldError,
    hasFieldError,
    handleSubmit,
    isSubmitting,
    resetForm
  } = useFormValidation<ContactFormInput>(
    {
      name: '',
      email: '',
      subject: '',
      message: '',
      portfolio_id: portfolioId,
      resume_id: resumeId
    },
    {
      schema: contactFormSchema,
      showToastOnError: true,
      showToastOnSuccess: false,
      onSuccess: async (data) => {
        try {
          // Envoyer l'email via l'API
          const response = await fetch('/api/contact', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              ...data,
              recipientEmail
            })
          });

          if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Échec de l\'envoi du message');
          }

          setIsSubmitted(true);

          // Callback optionnel
          if (onSuccess) {
            onSuccess();
          }

          // Réinitialiser après 3 secondes
          setTimeout(() => {
            setIsSubmitted(false);
            resetForm();
          }, 3000);
        } catch (error) {
          throw error;
        }
      }
    }
  );

  if (isSubmitted) {
    return (
      <div className={`bg-green-50 dark:bg-green-900/20 border-2 border-green-200 dark:border-green-800 rounded-xl p-8 ${className}`}>
        <div className="flex flex-col items-center justify-center text-center gap-4">
          <div className="w-16 h-16 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center">
            <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-300" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-green-900 dark:text-green-100 mb-2">
              Message envoyé !
            </h3>
            <p className="text-green-700 dark:text-green-300">
              Merci de votre message. Vous recevrez une réponse dans les plus brefs délais.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-6 shadow-sm ${className}`}
    >
      <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6">
        Contactez-moi
      </h3>

      {/* Nom */}
      <div className="mb-4">
        <label
          htmlFor="contact-name"
          className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2"
        >
          Nom <span className="text-red-500">*</span>
        </label>
        <input
          id="contact-name"
          type="text"
          {...getFieldProps('name')}
          className={`w-full px-4 py-2.5 rounded-lg border ${
            hasFieldError('name')
              ? 'border-red-500 dark:border-red-500'
              : 'border-neutral-300 dark:border-neutral-700'
          } bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all`}
          placeholder="Votre nom"
          disabled={isSubmitting}
        />
        {hasFieldError('name') && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {getFieldError('name')}
          </p>
        )}
      </div>

      {/* Email */}
      <div className="mb-4">
        <label
          htmlFor="contact-email"
          className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2"
        >
          Email <span className="text-red-500">*</span>
        </label>
        <input
          id="contact-email"
          type="email"
          {...getFieldProps('email')}
          className={`w-full px-4 py-2.5 rounded-lg border ${
            hasFieldError('email')
              ? 'border-red-500 dark:border-red-500'
              : 'border-neutral-300 dark:border-neutral-700'
          } bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all`}
          placeholder="votre.email@exemple.com"
          disabled={isSubmitting}
        />
        {hasFieldError('email') && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {getFieldError('email')}
          </p>
        )}
      </div>

      {/* Sujet */}
      <div className="mb-4">
        <label
          htmlFor="contact-subject"
          className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2"
        >
          Sujet
        </label>
        <input
          id="contact-subject"
          type="text"
          {...getFieldProps('subject')}
          className={`w-full px-4 py-2.5 rounded-lg border ${
            hasFieldError('subject')
              ? 'border-red-500 dark:border-red-500'
              : 'border-neutral-300 dark:border-neutral-700'
          } bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all`}
          placeholder="Sujet de votre message"
          disabled={isSubmitting}
        />
        {hasFieldError('subject') && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {getFieldError('subject')}
          </p>
        )}
      </div>

      {/* Message */}
      <div className="mb-6">
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2"
        >
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="contact-message"
          {...getFieldProps('message')}
          rows={6}
          className={`w-full px-4 py-2.5 rounded-lg border ${
            hasFieldError('message')
              ? 'border-red-500 dark:border-red-500'
              : 'border-neutral-300 dark:border-neutral-700'
          } bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 resize-none transition-all`}
          placeholder="Écrivez votre message ici..."
          disabled={isSubmitting}
        />
        {hasFieldError('message') && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {getFieldError('message')}
          </p>
        )}
      </div>

      {/* Bouton de soumission */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Envoi en cours...</span>
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            <span>Envoyer le message</span>
          </>
        )}
      </button>

      <p className="mt-4 text-xs text-neutral-500 dark:text-neutral-400 text-center">
        Vos informations sont sécurisées et ne seront jamais partagées avec des tiers.
      </p>
    </form>
  );
}
