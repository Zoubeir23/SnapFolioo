/**
 * Validation des données de portfolio pour la sécurité et la cohérence
 */

import { Portfolio } from '../lib/supabase';

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

/**
 * Valide les données d'un portfolio avant sauvegarde
 */
export function validatePortfolio(portfolio: Partial<Portfolio>): ValidationResult {
  const errors: string[] = [];

  // Validation du titre
  if (portfolio.title) {
    const title = portfolio.title.trim();
    if (title.length === 0) {
      errors.push('Le titre ne peut pas être vide');
    } else if (title.length > 200) {
      errors.push('Le titre ne peut pas dépasser 200 caractères');
    }
  }

  // Validation du slug
  if (portfolio.slug) {
    const slug = portfolio.slug.trim();
    if (slug.length === 0) {
      errors.push('Le slug ne peut pas être vide');
    } else if (!/^[a-z0-9-]+$/.test(slug)) {
      errors.push('Le slug ne peut contenir que des lettres minuscules, chiffres et tirets');
    } else if (slug.length > 100) {
      errors.push('Le slug ne peut pas dépasser 100 caractères');
    }
  }

  // Validation des données hero
  if (portfolio.hero_data) {
    if (portfolio.hero_data.title && portfolio.hero_data.title.length > 500) {
      errors.push('Le titre hero ne peut pas dépasser 500 caractères');
    }
    if (portfolio.hero_data.subtitle && portfolio.hero_data.subtitle.length > 1000) {
      errors.push('Le sous-titre hero ne peut pas dépasser 1000 caractères');
    }
  }

  // Validation des données de profil
  if (portfolio.profile_data) {
    if (portfolio.profile_data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(portfolio.profile_data.email)) {
      errors.push('L\'email du profil n\'est pas valide');
    }
    if (portfolio.profile_data.bio && portfolio.profile_data.bio.length > 2000) {
      errors.push('La bio ne peut pas dépasser 2000 caractères');
    }
  }

  // Validation des services
  if (portfolio.services && Array.isArray(portfolio.services)) {
    if (portfolio.services.length > 20) {
      errors.push('Vous ne pouvez pas avoir plus de 20 services');
    }
    portfolio.services.forEach((service, index) => {
      if (service.title && service.title.length > 200) {
        errors.push(`Le titre du service ${index + 1} ne peut pas dépasser 200 caractères`);
      }
      if (service.desc && service.desc.length > 1000) {
        errors.push(`La description du service ${index + 1} ne peut pas dépasser 1000 caractères`);
      }
    });
  }

  // Validation des projets
  if (portfolio.projects && Array.isArray(portfolio.projects)) {
    if (portfolio.projects.length > 50) {
      errors.push('Vous ne pouvez pas avoir plus de 50 projets');
    }
    portfolio.projects.forEach((project, index) => {
      if (project.title && project.title.length > 200) {
        errors.push(`Le titre du projet ${index + 1} ne peut pas dépasser 200 caractères`);
      }
      if (project.category && project.category.length > 100) {
        errors.push(`La catégorie du projet ${index + 1} ne peut pas dépasser 100 caractères`);
      }
    });
  }

  // Validation de l'expérience
  if (portfolio.experience && Array.isArray(portfolio.experience)) {
    if (portfolio.experience.length > 30) {
      errors.push('Vous ne pouvez pas avoir plus de 30 expériences');
    }
    portfolio.experience.forEach((exp, index) => {
      if (exp.role && exp.role.length > 200) {
        errors.push(`Le rôle de l'expérience ${index + 1} ne peut pas dépasser 200 caractères`);
      }
      if (exp.company && exp.company.length > 200) {
        errors.push(`L'entreprise de l'expérience ${index + 1} ne peut pas dépasser 200 caractères`);
      }
    });
  }

  // Validation des témoignages
  if (portfolio.testimonials && Array.isArray(portfolio.testimonials)) {
    if (portfolio.testimonials.length > 20) {
      errors.push('Vous ne pouvez pas avoir plus de 20 témoignages');
    }
    portfolio.testimonials.forEach((testimonial, index) => {
      if (testimonial.text && testimonial.text.length > 2000) {
        errors.push(`Le texte du témoignage ${index + 1} ne peut pas dépasser 2000 caractères`);
      }
    });
  }

  // Validation des articles de blog
  if (portfolio.blog_posts && Array.isArray(portfolio.blog_posts)) {
    if (portfolio.blog_posts.length > 50) {
      errors.push('Vous ne pouvez pas avoir plus de 50 articles de blog');
    }
    portfolio.blog_posts.forEach((post, index) => {
      if (post.title && post.title.length > 200) {
        errors.push(`Le titre de l'article ${index + 1} ne peut pas dépasser 200 caractères`);
      }
      if (post.excerpt && post.excerpt.length > 500) {
        errors.push(`L'extrait de l'article ${index + 1} ne peut pas dépasser 500 caractères`);
      }
    });
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Nettoie et normalise les données d'un portfolio
 */
export function sanitizePortfolio(portfolio: Partial<Portfolio>): Partial<Portfolio> {
  const sanitized = { ...portfolio };

  // Nettoyer le titre
  if (sanitized.title) {
    sanitized.title = sanitized.title.trim().substring(0, 200);
  }

  // Nettoyer le slug
  if (sanitized.slug) {
    sanitized.slug = sanitized.slug
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9-]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
      .substring(0, 100);
  }

  // Nettoyer les données hero
  if (sanitized.hero_data) {
    sanitized.hero_data = {
      ...sanitized.hero_data,
      title: sanitized.hero_data.title?.trim().substring(0, 500) || '',
      subtitle: sanitized.hero_data.subtitle?.trim().substring(0, 1000) || '',
      ctaPrimary: sanitized.hero_data.ctaPrimary?.trim().substring(0, 100) || '',
      ctaSecondary: sanitized.hero_data.ctaSecondary?.trim().substring(0, 100) || '',
    };
  }

  // Nettoyer les données de profil
  if (sanitized.profile_data) {
    sanitized.profile_data = {
      ...sanitized.profile_data,
      name: sanitized.profile_data.name?.trim().substring(0, 200) || '',
      role: sanitized.profile_data.role?.trim().substring(0, 200) || '',
      email: sanitized.profile_data.email?.trim().toLowerCase().substring(0, 255) || '',
      phone: sanitized.profile_data.phone?.trim().substring(0, 50) || '',
      bio: sanitized.profile_data.bio?.trim().substring(0, 2000) || '',
    };
  }

  return sanitized;
}

