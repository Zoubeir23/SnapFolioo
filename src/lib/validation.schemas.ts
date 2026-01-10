/**
 * ============================================================================
 * VALIDATION SCHEMAS - SNAPFOLIOO
 * ============================================================================
 *
 * Schémas de validation Zod pour tous les formulaires de l'application.
 * Centralisation des règles de validation pour cohérence et maintenabilité.
 */

import { z } from 'zod';

// ============================================================================
// TYPES PERSONNALISÉS RÉUTILISABLES
// ============================================================================

/**
 * Validation d'URL avec protocole optionnel
 */
const urlSchema = z.string().refine(
  (url) => {
    if (!url) return true; // URL optionnelle
    try {
      // Ajouter https:// si pas de protocole
      const urlWithProtocol = url.startsWith('http') ? url : `https://${url}`;
      new URL(urlWithProtocol);
      return true;
    } catch {
      return false;
    }
  },
  { message: "URL invalide. Format attendu: https://exemple.com" }
);

/**
 * Validation d'email stricte
 */
const emailSchema = z.string()
  .min(1, "L'email est requis")
  .email("Format d'email invalide")
  .toLowerCase();

/**
 * Validation de téléphone international
 */
const phoneSchema = z.string().refine(
  (phone) => {
    if (!phone) return true; // Téléphone optionnel
    // Accepte formats: +33612345678, +1-555-123-4567, (555) 123-4567
    const phoneRegex = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,9}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  },
  { message: "Numéro de téléphone invalide" }
);

/**
 * Validation de slug (URL-friendly)
 */
const slugSchema = z.string()
  .min(3, "Le slug doit contenir au moins 3 caractères")
  .max(100, "Le slug ne peut pas dépasser 100 caractères")
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Le slug ne peut contenir que des lettres minuscules, chiffres et tirets"
  );

/**
 * Validation de couleur hexadécimale
 */
const hexColorSchema = z.string().regex(
  /^#[0-9A-Fa-f]{6}$/,
  "Couleur invalide. Format attendu: #RRGGBB"
);

// ============================================================================
// AUTHENTIFICATION
// ============================================================================

export const signInSchema = z.object({
  email: emailSchema,
  password: z.string()
    .min(8, "Le mot de passe doit contenir au moins 8 caractères")
});

export const signUpSchema = z.object({
  email: emailSchema,
  password: z.string()
    .min(8, "Le mot de passe doit contenir au moins 8 caractères")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      "Le mot de passe doit contenir au moins une majuscule, une minuscule et un chiffre"
    ),
  confirmPassword: z.string()
}).refine(
  (data) => data.password === data.confirmPassword,
  {
    message: "Les mots de passe ne correspondent pas",
    path: ["confirmPassword"]
  }
);

export const resetPasswordSchema = z.object({
  email: emailSchema
});

// ============================================================================
// PORTFOLIO - SECTIONS
// ============================================================================

export const heroDataSchema = z.object({
  title: z.string()
    .min(3, "Le titre doit contenir au moins 3 caractères")
    .max(100, "Le titre ne peut pas dépasser 100 caractères"),
  subtitle: z.string()
    .max(200, "Le sous-titre ne peut pas dépasser 200 caractères")
    .optional(),
  backgroundImage: urlSchema.optional(),
  ctaText: z.string()
    .max(50, "Le texte du CTA ne peut pas dépasser 50 caractères")
    .optional(),
  ctaLink: urlSchema.optional()
});

export const profileDataSchema = z.object({
  name: z.string()
    .min(2, "Le nom doit contenir au moins 2 caractères")
    .max(100, "Le nom ne peut pas dépasser 100 caractères"),
  role: z.string()
    .min(2, "Le rôle doit contenir au moins 2 caractères")
    .max(100, "Le rôle ne peut pas dépasser 100 caractères"),
  bio: z.string()
    .max(1000, "La bio ne peut pas dépasser 1000 caractères")
    .optional(),
  avatar: urlSchema.optional(),
  location: z.string().max(100).optional(),
  email: emailSchema.optional(),
  phone: phoneSchema.optional(),
  website: urlSchema.optional(),
  github: z.string().max(100).optional(),
  linkedin: z.string().max(100).optional(),
  twitter: z.string().max(100).optional(),
  instagram: z.string().max(100).optional()
});

export const serviceSchema = z.object({
  id: z.string(),
  title: z.string()
    .min(3, "Le titre du service doit contenir au moins 3 caractères")
    .max(100, "Le titre ne peut pas dépasser 100 caractères"),
  description: z.string()
    .max(500, "La description ne peut pas dépasser 500 caractères"),
  icon: z.string().optional()
});

export const projectSchema = z.object({
  id: z.string(),
  title: z.string()
    .min(3, "Le titre du projet doit contenir au moins 3 caractères")
    .max(100, "Le titre ne peut pas dépasser 100 caractères"),
  description: z.string()
    .max(1000, "La description ne peut pas dépasser 1000 caractères"),
  image: urlSchema.optional(),
  link: urlSchema.optional(),
  github: z.string().max(200).optional(),
  tags: z.array(z.string().max(50)).optional(),
  category: z.string().max(50).optional(),
  featured: z.boolean().optional()
});

export const experienceSchema = z.object({
  id: z.string(),
  company: z.string()
    .min(2, "Le nom de l'entreprise doit contenir au moins 2 caractères")
    .max(100, "Le nom ne peut pas dépasser 100 caractères"),
  role: z.string()
    .min(2, "Le rôle doit contenir au moins 2 caractères")
    .max(100, "Le rôle ne peut pas dépasser 100 caractères"),
  startDate: z.string()
    .regex(/^\d{4}-\d{2}$/, "Format de date invalide. Attendu: YYYY-MM"),
  endDate: z.string()
    .regex(/^(\d{4}-\d{2}|present)$/, "Format de date invalide. Attendu: YYYY-MM ou 'present'")
    .optional(),
  description: z.string()
    .max(1000, "La description ne peut pas dépasser 1000 caractères")
    .optional(),
  location: z.string().max(100).optional(),
  achievements: z.array(z.string().max(500)).optional()
});

export const testimonialSchema = z.object({
  id: z.string(),
  name: z.string()
    .min(2, "Le nom doit contenir au moins 2 caractères")
    .max(100, "Le nom ne peut pas dépasser 100 caractères"),
  role: z.string()
    .max(100, "Le rôle ne peut pas dépasser 100 caractères")
    .optional(),
  company: z.string().max(100).optional(),
  content: z.string()
    .min(10, "Le témoignage doit contenir au moins 10 caractères")
    .max(1000, "Le témoignage ne peut pas dépasser 1000 caractères"),
  avatar: urlSchema.optional(),
  rating: z.number().min(1).max(5).optional()
});

export const blogPostSchema = z.object({
  id: z.string(),
  title: z.string()
    .min(3, "Le titre doit contenir au moins 3 caractères")
    .max(200, "Le titre ne peut pas dépasser 200 caractères"),
  excerpt: z.string()
    .max(500, "L'extrait ne peut pas dépasser 500 caractères")
    .optional(),
  content: z.string()
    .min(50, "Le contenu doit contenir au moins 50 caractères"),
  image: urlSchema.optional(),
  publishedAt: z.string().optional(),
  tags: z.array(z.string().max(50)).optional(),
  slug: slugSchema.optional()
});

// ============================================================================
// PORTFOLIO - COMPLET
// ============================================================================

export const portfolioSchema = z.object({
  title: z.string()
    .min(3, "Le titre doit contenir au moins 3 caractères")
    .max(100, "Le titre ne peut pas dépasser 100 caractères"),
  slug: slugSchema.optional(),
  is_published: z.boolean().optional(),
  hero_data: heroDataSchema.optional(),
  profile_data: profileDataSchema.optional(),
  services: z.array(serviceSchema).optional(),
  skills: z.array(z.string().max(50)).optional(),
  projects: z.array(projectSchema).optional(),
  experience: z.array(experienceSchema).optional(),
  testimonials: z.array(testimonialSchema).optional(),
  blog_posts: z.array(blogPostSchema).optional(),
  style_config: z.object({
    primary: hexColorSchema.optional(),
    secondary: hexColorSchema.optional(),
    accent: hexColorSchema.optional(),
    background: hexColorSchema.optional(),
    primaryDark: hexColorSchema.optional(),
    secondaryDark: hexColorSchema.optional(),
    accentDark: hexColorSchema.optional(),
    backgroundDark: hexColorSchema.optional(),
    fontBody: z.string().optional(),
    fontHead: z.string().optional(),
    radius: z.enum(['none', 'sm', 'md', 'lg', 'xl', 'full']).optional(),
    shadow: z.enum(['none', 'soft', 'hard', 'glow']).optional()
  }).optional()
});

// ============================================================================
// CV (RESUME)
// ============================================================================

export const resumePersonalInfoSchema = z.object({
  full_name: z.string()
    .min(2, "Le nom complet doit contenir au moins 2 caractères")
    .max(100, "Le nom ne peut pas dépasser 100 caractères"),
  email: emailSchema,
  phone: phoneSchema.optional(),
  location: z.string().max(100).optional(),
  website: urlSchema.optional(),
  linkedin: z.string().max(200).optional(),
  github: z.string().max(200).optional(),
  photo: urlSchema.optional()
});

export const resumeExperienceSchema = z.object({
  id: z.string(),
  job_title: z.string()
    .min(2, "L'intitulé du poste doit contenir au moins 2 caractères")
    .max(100, "L'intitulé ne peut pas dépasser 100 caractères"),
  company: z.string()
    .min(2, "Le nom de l'entreprise doit contenir au moins 2 caractères")
    .max(100, "Le nom ne peut pas dépasser 100 caractères"),
  start_date: z.string()
    .regex(/^\d{4}-\d{2}$/, "Format de date invalide. Attendu: YYYY-MM"),
  end_date: z.string()
    .regex(/^(\d{4}-\d{2}|present)$/, "Format de date invalide. Attendu: YYYY-MM ou 'present'")
    .optional(),
  location: z.string().max(100).optional(),
  description: z.string()
    .max(1000, "La description ne peut pas dépasser 1000 caractères")
    .optional(),
  achievements: z.array(z.string().max(500)).optional()
});

export const resumeEducationSchema = z.object({
  id: z.string(),
  degree: z.string()
    .min(2, "Le diplôme doit contenir au moins 2 caractères")
    .max(100, "Le diplôme ne peut pas dépasser 100 caractères"),
  institution: z.string()
    .min(2, "L'établissement doit contenir au moins 2 caractères")
    .max(100, "L'établissement ne peut pas dépasser 100 caractères"),
  start_date: z.string()
    .regex(/^\d{4}$/, "Format de date invalide. Attendu: YYYY"),
  end_date: z.string()
    .regex(/^(\d{4}|present)$/, "Format de date invalide. Attendu: YYYY ou 'present'")
    .optional(),
  location: z.string().max(100).optional(),
  description: z.string().max(500).optional(),
  gpa: z.string().max(20).optional()
});

export const resumeSkillSchema = z.object({
  name: z.string()
    .min(1, "Le nom de la compétence est requis")
    .max(50, "Le nom ne peut pas dépasser 50 caractères"),
  level: z.enum(['beginner', 'intermediate', 'advanced', 'expert']).optional(),
  category: z.string().max(50).optional()
});

export const resumeLanguageSchema = z.object({
  language: z.string()
    .min(2, "Le nom de la langue doit contenir au moins 2 caractères")
    .max(50, "Le nom ne peut pas dépasser 50 caractères"),
  proficiency: z.enum(['basic', 'conversational', 'professional', 'native']),
  certification: z.string().max(100).optional()
});

export const resumeCertificationSchema = z.object({
  id: z.string(),
  name: z.string()
    .min(2, "Le nom de la certification doit contenir au moins 2 caractères")
    .max(100, "Le nom ne peut pas dépasser 100 caractères"),
  issuer: z.string()
    .min(2, "L'émetteur doit contenir au moins 2 caractères")
    .max(100, "L'émetteur ne peut pas dépasser 100 caractères"),
  date: z.string()
    .regex(/^\d{4}-\d{2}$/, "Format de date invalide. Attendu: YYYY-MM"),
  expiry_date: z.string()
    .regex(/^\d{4}-\d{2}$/, "Format de date invalide. Attendu: YYYY-MM")
    .optional(),
  credential_id: z.string().max(100).optional(),
  url: urlSchema.optional()
});

export const resumeSchema = z.object({
  title: z.string()
    .min(3, "Le titre doit contenir au moins 3 caractères")
    .max(100, "Le titre ne peut pas dépasser 100 caractères"),
  template_id: z.string().optional(),
  personal_info: resumePersonalInfoSchema,
  professional_summary: z.string()
    .max(1000, "Le résumé professionnel ne peut pas dépasser 1000 caractères")
    .optional(),
  experience: z.array(resumeExperienceSchema).optional(),
  education: z.array(resumeEducationSchema).optional(),
  skills: z.array(resumeSkillSchema).optional(),
  languages: z.array(resumeLanguageSchema).optional(),
  certifications: z.array(resumeCertificationSchema).optional(),
  projects: z.array(projectSchema).optional(),
  status: z.enum(['draft', 'published', 'archived']).optional()
});

// ============================================================================
// BANNIÈRE LINKEDIN
// ============================================================================

export const bannerDataSchema = z.object({
  name: z.string()
    .min(2, "Le nom doit contenir au moins 2 caractères")
    .max(100, "Le nom ne peut pas dépasser 100 caractères"),
  role: z.string()
    .max(100, "Le rôle ne peut pas dépasser 100 caractères")
    .optional(),
  tagline: z.string()
    .max(200, "Le slogan ne peut pas dépasser 200 caractères")
    .optional(),
  profile_photo: urlSchema.optional(),
  contact: z.object({
    email: emailSchema.optional(),
    phone: phoneSchema.optional(),
    website: urlSchema.optional()
  }).optional(),
  socials: z.object({
    linkedin: z.string().max(200).optional(),
    twitter: z.string().max(200).optional(),
    instagram: z.string().max(200).optional(),
    github: z.string().max(200).optional(),
    email: emailSchema.optional(),
    website: urlSchema.optional()
  }).optional()
});

export const bannerSchema = z.object({
  title: z.string()
    .min(3, "Le titre doit contenir au moins 3 caractères")
    .max(100, "Le titre ne peut pas dépasser 100 caractères"),
  template_id: z.string().optional(),
  data: bannerDataSchema,
  style_config: z.object({
    background_color: hexColorSchema.optional(),
    background_image: urlSchema.optional(),
    primary_color: hexColorSchema.optional(),
    secondary_color: hexColorSchema.optional(),
    font_head: z.string().optional(),
    font_body: z.string().optional()
  }).optional()
});

// ============================================================================
// FORMULAIRE DE CONTACT
// ============================================================================

export const contactFormSchema = z.object({
  name: z.string()
    .min(2, "Le nom doit contenir au moins 2 caractères")
    .max(100, "Le nom ne peut pas dépasser 100 caractères"),
  email: emailSchema,
  subject: z.string()
    .min(3, "Le sujet doit contenir au moins 3 caractères")
    .max(200, "Le sujet ne peut pas dépasser 200 caractères")
    .optional(),
  message: z.string()
    .min(10, "Le message doit contenir au moins 10 caractères")
    .max(5000, "Le message ne peut pas dépasser 5000 caractères"),
  portfolio_id: z.string().optional(),
  resume_id: z.string().optional()
});

// ============================================================================
// TYPES INFÉRÉS
// ============================================================================

export type SignInInput = z.infer<typeof signInSchema>;
export type SignUpInput = z.infer<typeof signUpSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type PortfolioInput = z.infer<typeof portfolioSchema>;
export type ResumeInput = z.infer<typeof resumeSchema>;
export type BannerInput = z.infer<typeof bannerSchema>;
export type ContactFormInput = z.infer<typeof contactFormSchema>;

// ============================================================================
// HELPER: FORMATAGE DES ERREURS ZOD
// ============================================================================

/**
 * Formate les erreurs Zod en messages lisibles pour l'utilisateur
 */
export function formatZodErrors(errors: z.ZodError): Record<string, string> {
  const formattedErrors: Record<string, string> = {};

  errors.errors.forEach((error) => {
    const path = error.path.join('.');
    formattedErrors[path] = error.message;
  });

  return formattedErrors;
}

/**
 * Valide les données et retourne soit les données validées, soit les erreurs
 */
export function validateData<T>(
  schema: z.ZodSchema<T>,
  data: unknown
): { success: true; data: T } | { success: false; errors: Record<string, string> } {
  const result = schema.safeParse(data);

  if (result.success) {
    return { success: true, data: result.data };
  } else {
    return { success: false, errors: formatZodErrors(result.error) };
  }
}
