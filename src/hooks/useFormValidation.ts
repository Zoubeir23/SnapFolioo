/**
 * ============================================================================
 * HOOK DE VALIDATION DE FORMULAIRES - SNAPFOLIOO
 * ============================================================================
 *
 * Hook personnalisé pour gérer la validation de formulaires avec Zod
 * et afficher des messages d'erreur via Toast.
 */

import { useState, useCallback } from 'react';
import { z } from 'zod';
import { useToast } from '../contexts/ToastContext';
import { formatZodErrors } from '../lib/validation.schemas';

interface UseFormValidationOptions<T> {
  schema: z.ZodSchema<T>;
  onSuccess?: (data: T) => void | Promise<void>;
  onError?: (errors: Record<string, string>) => void;
  showToastOnError?: boolean;
  showToastOnSuccess?: boolean;
  successMessage?: string;
}

interface FormState<T> {
  data: Partial<T>;
  errors: Record<string, string>;
  isValidating: boolean;
  isSubmitting: boolean;
  touched: Record<string, boolean>;
}

export function useFormValidation<T extends Record<string, unknown>>(
  initialData: Partial<T>,
  options: UseFormValidationOptions<T>
) {
  const { showToast } = useToast();
  const {
    schema,
    onSuccess,
    onError,
    showToastOnError = true,
    showToastOnSuccess = false,
    successMessage = 'Données validées avec succès'
  } = options;

  const [formState, setFormState] = useState<FormState<T>>({
    data: initialData,
    errors: {},
    isValidating: false,
    isSubmitting: false,
    touched: {}
  });

  /**
   * Met à jour la valeur d'un champ
   */
  const setFieldValue = useCallback((field: keyof T, value: T[keyof T]) => {
    setFormState((prev) => ({
      ...prev,
      data: {
        ...prev.data,
        [field]: value
      },
      // Efface l'erreur du champ quand on modifie sa valeur
      errors: {
        ...prev.errors,
        [field as string]: ''
      }
    }));
  }, []);

  /**
   * Met à jour plusieurs champs à la fois
   */
  const setValues = useCallback((values: Partial<T>) => {
    setFormState((prev) => ({
      ...prev,
      data: {
        ...prev.data,
        ...values
      }
    }));
  }, []);

  /**
   * Marque un champ comme touché
   */
  const setFieldTouched = useCallback((field: keyof T, touched = true) => {
    setFormState((prev) => ({
      ...prev,
      touched: {
        ...prev.touched,
        [field as string]: touched
      }
    }));
  }, []);

  /**
   * Valide un champ spécifique
   */
  const validateField = useCallback(
    async (field: keyof T): Promise<boolean> => {
      try {
        // Valide l'ensemble du formulaire et n'extrait que l'erreur de ce champ
        await schema.parseAsync(formState.data);

        // Efface l'erreur si la validation réussit
        setFormState((prev) => ({
          ...prev,
          errors: {
            ...prev.errors,
            [field as string]: ''
          }
        }));

        return true;
      } catch (error) {
        if (error instanceof z.ZodError) {
          const errors = formatZodErrors(error);
          const fieldError = errors[field as string];

          setFormState((prev) => ({
            ...prev,
            errors: {
              ...prev.errors,
              [field as string]: fieldError ?? ''
            }
          }));

          return !fieldError;
        }
        return false;
      }
    },
    [schema, formState.data]
  );

  /**
   * Valide tous les champs du formulaire
   */
  const validateForm = useCallback(async (): Promise<boolean> => {
    setFormState((prev) => ({ ...prev, isValidating: true }));

    try {
      await schema.parseAsync(formState.data);

      // Pas d'erreurs
      setFormState((prev) => ({
        ...prev,
        errors: {},
        isValidating: false
      }));

      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errors = formatZodErrors(error);

        setFormState((prev) => ({
          ...prev,
          errors,
          isValidating: false
        }));

        if (showToastOnError) {
          // Affiche la première erreur dans un toast
          const firstError = Object.values(errors)[0];
          showToast('error', firstError);
        }

        if (onError) {
          onError(errors);
        }
      }

      return false;
    }
  }, [schema, formState.data, showToastOnError, showToast, onError]);

  /**
   * Soumet le formulaire avec validation
   */
  const handleSubmit = useCallback(
    async (e?: React.FormEvent) => {
      if (e) {
        e.preventDefault();
      }

      // Marque tous les champs comme touchés
      const allTouched = Object.keys(formState.data).reduce(
        (acc, key) => ({ ...acc, [key]: true }),
        {}
      );
      setFormState((prev) => ({ ...prev, touched: allTouched }));

      // Valide le formulaire
      const isValid = await validateForm();

      if (!isValid) {
        return false;
      }

      // Si validation réussie, exécute onSuccess
      setFormState((prev) => ({ ...prev, isSubmitting: true }));

      try {
        if (onSuccess) {
          await onSuccess(formState.data as T);
        }

        if (showToastOnSuccess) {
          showToast('success', successMessage);
        }

        setFormState((prev) => ({ ...prev, isSubmitting: false }));
        return true;
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : 'Une erreur est survenue';

        showToast('error', errorMessage);
        setFormState((prev) => ({ ...prev, isSubmitting: false }));
        return false;
      }
    },
    [
      formState.data,
      validateForm,
      onSuccess,
      showToastOnSuccess,
      successMessage,
      showToast
    ]
  );

  /**
   * Réinitialise le formulaire
   */
  const resetForm = useCallback(() => {
    setFormState({
      data: initialData,
      errors: {},
      isValidating: false,
      isSubmitting: false,
      touched: {}
    });
  }, [initialData]);

  /**
   * Définit une erreur manuellement
   */
  const setFieldError = useCallback((field: keyof T, error: string) => {
    setFormState((prev) => ({
      ...prev,
      errors: {
        ...prev.errors,
        [field as string]: error
      }
    }));
  }, []);

  /**
   * Efface toutes les erreurs
   */
  const clearErrors = useCallback(() => {
    setFormState((prev) => ({ ...prev, errors: {} }));
  }, []);

  /**
   * Obtient l'erreur d'un champ spécifique
   */
  const getFieldError = useCallback(
    (field: keyof T): string | undefined => {
      // Ne retourne l'erreur que si le champ a été touché
      return formState.touched[field as string] ? formState.errors[field as string] : undefined;
    },
    [formState.errors, formState.touched]
  );

  /**
   * Vérifie si un champ a une erreur
   */
  const hasFieldError = useCallback(
    (field: keyof T): boolean => {
      return Boolean(getFieldError(field));
    },
    [getFieldError]
  );

  /**
   * Vérifie si le formulaire a des erreurs
   */
  const hasErrors = Object.keys(formState.errors).length > 0;

  /**
   * Vérifie si le formulaire est valide (pas d'erreurs et au moins un champ touché)
   */
  const isValid = !hasErrors && Object.keys(formState.touched).length > 0;

  return {
    // État
    values: formState.data,
    errors: formState.errors,
    touched: formState.touched,
    isValidating: formState.isValidating,
    isSubmitting: formState.isSubmitting,
    hasErrors,
    isValid,

    // Méthodes de modification
    setFieldValue,
    setValues,
    setFieldTouched,
    setFieldError,
    clearErrors,
    resetForm,

    // Méthodes de validation
    validateField,
    validateForm,
    handleSubmit,

    // Helpers
    getFieldError,
    hasFieldError,

    // Helper pour les props d'input
    getFieldProps: (field: keyof T) => ({
      value: formState.data[field] ?? '',
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setFieldValue(field, e.target.value as T[keyof T]),
      onBlur: () => {
        setFieldTouched(field);
        validateField(field);
      }
    })
  };
}
