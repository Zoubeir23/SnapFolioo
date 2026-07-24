import { Resume, ResumePersonalInfo, ResumeStyleConfig } from '../lib/supabase';
import { ClassicTemplate } from '../components/resume/templates/ClassicTemplate';
import { ModernTemplate } from '../components/resume/templates/ModernTemplate';
import { CreativeTemplate } from '../components/resume/templates/CreativeTemplate';
import { MinimalTemplate } from '../components/resume/templates/MinimalTemplate';
import { ExecutiveTemplate } from '../components/resume/templates/ExecutiveTemplate';
import { ElegantTemplate } from '../components/resume/templates/ElegantTemplate';
import { ProfessionalTemplate } from '../components/resume/templates/ProfessionalTemplate';

export interface ResumeTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  thumbnail: string;
  component: React.ComponentType<{ resume: Resume; scale?: number }>;
  data: Omit<Resume, 'id' | 'user_id' | 'created_at' | 'updated_at'>;
}

/**
 * Templates de CV professionnels
 * Collection de templates avec styles visuels différents adaptés aux CV
 */
export const resumeTemplates: ResumeTemplate[] = [
  // Template 1: Classic (Sidebar gauche)
  {
    id: 'classic',
    name: 'Classique',
    description: 'Design professionnel avec sidebar colorée à gauche, idéal pour tous les secteurs',
    category: 'Professional',
    thumbnail: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=600',
    component: ClassicTemplate,
    data: {
      title: 'Mon CV',
      template_id: 'classic',
      personal_info: {
        first_name: 'Prénom',
        last_name: 'Nom',
        email: 'email@exemple.com',
        phone: '+33 6 12 34 56 78',
        city: 'Paris',
        country: 'France',
        linkedin: 'linkedin.com/in/votrenom',
        github: 'github.com/votrenom',
      },
      professional_summary: 'Professionnel expérimenté avec une passion pour l\'excellence et l\'innovation.',
      experience: [
        {
          id: '1',
          company: 'Nom de l\'entreprise',
          position: 'Poste occupé',
          location: 'Paris, France',
          start_date: '2020-01',
          end_date: '',
          current: true,
          description: 'Description de vos responsabilités et réalisations.',
        },
      ],
      education: [
        {
          id: '1',
          institution: 'Nom de l\'établissement',
          degree: 'Diplôme obtenu',
          field: 'Domaine d\'études',
          start_date: '2015-09',
          end_date: '2018-06',
        },
      ],
      skills: [
        { id: '1', name: 'Compétence 1', level: 5 },
        { id: '2', name: 'Compétence 2', level: 4 },
        { id: '3', name: 'Compétence 3', level: 5 },
      ],
      languages: [
        { id: '1', language: 'Français', level: 'Natif' },
        { id: '2', language: 'Anglais', level: 'Avancé' },
      ],
      style_config: {
        template: 'classic',
        primary_color: '#2563eb',
        secondary_color: '#1e40af',
        font_head: 'Inter',
        font_body: 'Inter',
        spacing: 'normal',
        photo_style: 'round',
      },
    },
  },

  // Template 2: Modern (Sidebar droite)
  {
    id: 'modern',
    name: 'Moderne',
    description: 'Design contemporain avec sidebar à droite et effets de gradient',
    category: 'Professional',
    thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=600',
    component: ModernTemplate,
    data: {
      title: 'Mon CV',
      template_id: 'modern',
      personal_info: {
        first_name: 'Prénom',
        last_name: 'Nom',
        email: 'email@exemple.com',
        phone: '+33 6 12 34 56 78',
        city: 'Paris',
        country: 'France',
        linkedin: 'linkedin.com/in/votrenom',
        website: 'votresite.com',
      },
      professional_summary: 'Professionnel moderne avec une approche innovante et créative.',
      experience: [
        {
          id: '1',
          company: 'Nom de l\'entreprise',
          position: 'Poste occupé',
          location: 'Paris, France',
          start_date: '2020-01',
          end_date: '',
          current: true,
          description: 'Description de vos responsabilités et réalisations.',
        },
      ],
      education: [
        {
          id: '1',
          institution: 'Nom de l\'établissement',
          degree: 'Diplôme obtenu',
          start_date: '2015-09',
          end_date: '2018-06',
        },
      ],
      skills: [
        { id: '1', name: 'Compétence 1', level: 5 },
        { id: '2', name: 'Compétence 2', level: 4 },
      ],
      languages: [
        { id: '1', language: 'Français', level: 'Natif' },
        { id: '2', language: 'Anglais', level: 'Avancé' },
      ],
      style_config: {
        template: 'modern',
        primary_color: '#7c3aed',
        secondary_color: '#a855f7',
        font_head: 'Inter',
        font_body: 'Inter',
        spacing: 'normal',
        photo_style: 'round',
      },
    },
  },

  // Template 3: Creative (Coloré et audacieux)
  {
    id: 'creative',
    name: 'Créatif',
    description: 'Design audacieux avec couleurs vives, parfait pour les profils créatifs',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=600',
    component: CreativeTemplate,
    data: {
      title: 'Mon CV',
      template_id: 'creative',
      personal_info: {
        first_name: 'Prénom',
        last_name: 'Nom',
        email: 'email@exemple.com',
        phone: '+33 6 12 34 56 78',
        city: 'Paris',
        country: 'France',
        linkedin: 'linkedin.com/in/votrenom',
        github: 'github.com/votrenom',
        website: 'votresite.com',
      },
      professional_summary: 'Créatif passionné qui transforme les idées en réalisations exceptionnelles.',
      experience: [
        {
          id: '1',
          company: 'Nom de l\'entreprise',
          position: 'Poste occupé',
          location: 'Paris, France',
          start_date: '2020-01',
          end_date: '',
          current: true,
          description: 'Description de vos responsabilités et réalisations.',
        },
      ],
      education: [
        {
          id: '1',
          institution: 'Nom de l\'établissement',
          degree: 'Diplôme obtenu',
          field: 'Domaine d\'études',
          start_date: '2015-09',
          end_date: '2018-06',
        },
      ],
      skills: [
        { id: '1', name: 'Compétence 1', level: 5 },
        { id: '2', name: 'Compétence 2', level: 4 },
        { id: '3', name: 'Compétence 3', level: 5 },
      ],
      languages: [
        { id: '1', language: 'Français', level: 'Natif' },
        { id: '2', language: 'Anglais', level: 'Avancé' },
      ],
      style_config: {
        template: 'creative',
        primary_color: '#ec4899',
        secondary_color: '#f97316',
        font_head: 'Inter',
        font_body: 'Inter',
        spacing: 'normal',
        photo_style: 'round',
      },
    },
  },

  // Template 4: Minimal (Ultra-clean)
  {
    id: 'minimal',
    name: 'Minimaliste',
    description: 'Design ultra-épuré et scannable, optimisé pour les ATS',
    category: 'Professional',
    thumbnail: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=600',
    component: MinimalTemplate,
    data: {
      title: 'Mon CV',
      template_id: 'minimal',
      personal_info: {
        first_name: 'Prénom',
        last_name: 'Nom',
        email: 'email@exemple.com',
        phone: '+33 6 12 34 56 78',
        city: 'Paris',
        country: 'France',
        linkedin: 'linkedin.com/in/votrenom',
        website: 'votresite.com',
      },
      professional_summary: 'Professionnel avec une approche claire et directe.',
      experience: [
        {
          id: '1',
          company: 'Nom de l\'entreprise',
          position: 'Poste occupé',
          location: 'Paris, France',
          start_date: '2020-01',
          end_date: '',
          current: true,
          description: 'Description de vos responsabilités et réalisations.',
        },
      ],
      education: [
        {
          id: '1',
          institution: 'Nom de l\'établissement',
          degree: 'Diplôme obtenu',
          start_date: '2015-09',
          end_date: '2018-06',
        },
      ],
      skills: [
        { id: '1', name: 'Compétence 1', level: 5 },
        { id: '2', name: 'Compétence 2', level: 4 },
        { id: '3', name: 'Compétence 3', level: 5 },
      ],
      languages: [
        { id: '1', language: 'Français', level: 'Natif' },
        { id: '2', language: 'Anglais', level: 'Avancé' },
      ],
      certifications: [
        {
          id: '1',
          name: 'Certification professionnelle',
          issuer: 'Organisme',
          date: '2022',
        },
      ],
      style_config: {
        template: 'minimal',
        primary_color: '#000000',
        secondary_color: '#4b5563',
        font_head: 'Inter',
        font_body: 'Inter',
        spacing: 'spacious',
        photo_style: 'round',
      },
    },
  },

  // Template 5: Minimaliste Élégant (ancien template conservé)
  {
    id: 'minimalist-elegant',
    name: 'Minimaliste Élégant',
    description: 'Design minimaliste avec beaucoup d\'espace blanc, élégant et sophistiqué',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=600',
    component: MinimalTemplate,
    data: {
      title: 'Mon CV',
      template_id: 'minimalist-elegant',
      personal_info: {
        first_name: 'Prénom',
        last_name: 'Nom',
        email: 'email@exemple.com',
        phone: '+33 6 12 34 56 78',
        city: 'Paris',
        country: 'France',
        linkedin: 'linkedin.com/in/votrenom',
      },
      professional_summary: 'Professionnel créatif avec une approche minimaliste et moderne.',
      experience: [
        {
          id: '1',
          company: 'Nom de l\'entreprise',
          position: 'Poste occupé',
          start_date: '2020-01',
          end_date: '',
          current: true,
          description: 'Description de vos responsabilités et réalisations.',
        },
      ],
      education: [
        {
          id: '1',
          institution: 'Nom de l\'établissement',
          degree: 'Diplôme obtenu',
          start_date: '2015-09',
          end_date: '2018-06',
        },
      ],
      skills: [
        { id: '1', name: 'Compétence 1', level: 5 },
        { id: '2', name: 'Compétence 2', level: 4 },
      ],
      languages: [
        { id: '1', language: 'Français', level: 'Natif' },
        { id: '2', language: 'Anglais', level: 'Avancé' },
      ],
      style_config: {
        template: 'minimalist-elegant',
        primary_color: '#000000',
        secondary_color: '#4b5563',
        font_head: 'Playfair Display',
        font_body: 'Inter',
        spacing: 'spacious',
        photo_style: 'square',
      },
    },
  },

  // Template 6: Moderne Coloré (ancien template conservé)
  {
    id: 'modern-colored',
    name: 'Moderne Coloré',
    description: 'Design moderne avec touches de couleur, parfait pour les profils créatifs',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=600',
    component: CreativeTemplate,
    data: {
      title: 'Mon CV',
      template_id: 'modern-colored',
      personal_info: {
        first_name: 'Prénom',
        last_name: 'Nom',
        email: 'email@exemple.com',
        phone: '+33 6 12 34 56 78',
        city: 'Paris',
        country: 'France',
        linkedin: 'linkedin.com/in/votrenom',
        github: 'github.com/votrenom',
        website: 'votresite.com',
      },
      professional_summary: 'Créatif passionné qui transforme les idées en réalisations exceptionnelles.',
      experience: [
        {
          id: '1',
          company: 'Nom de l\'entreprise',
          position: 'Poste occupé',
          location: 'Paris, France',
          start_date: '2020-01',
          end_date: '',
          current: true,
          description: 'Description de vos responsabilités et réalisations.',
          achievements: [
            'Réalisation notable 1',
            'Réalisation notable 2',
          ],
        },
      ],
      education: [
        {
          id: '1',
          institution: 'Nom de l\'établissement',
          degree: 'Diplôme obtenu',
          field: 'Domaine d\'études',
          start_date: '2015-09',
          end_date: '2018-06',
        },
      ],
      skills: [
        { id: '1', name: 'Compétence 1', category: 'Design', level: 5 },
        { id: '2', name: 'Compétence 2', category: 'Design', level: 4 },
        { id: '3', name: 'Compétence 3', category: 'Technique', level: 5 },
      ],
      languages: [
        { id: '1', language: 'Français', level: 'Natif' },
        { id: '2', language: 'Anglais', level: 'Avancé' },
      ],
      projects: [
        {
          id: '1',
          name: 'Projet personnel',
          description: 'Description du projet et des technologies utilisées.',
          technologies: ['React', 'TypeScript', 'Node.js'],
          url: 'https://exemple.com',
        },
      ],
      style_config: {
        template: 'modern-colored',
        primary_color: '#7c3aed',
        secondary_color: '#a855f7',
        font_head: 'Inter',
        font_body: 'Inter',
        spacing: 'normal',
        photo_style: 'round',
      },
    },
  },

  // Template 7: Corporate Professionnel (ancien template conservé)
  {
    id: 'corporate-professional',
    name: 'Corporate Professionnel',
    description: 'Style corporate classique et professionnel, idéal pour le secteur business',
    category: 'Business',
    thumbnail: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600',
    component: ClassicTemplate,
    data: {
      title: 'Mon CV',
      template_id: 'corporate-professional',
      personal_info: {
        first_name: 'Prénom',
        last_name: 'Nom',
        email: 'email@exemple.com',
        phone: '+33 6 12 34 56 78',
        address: 'Adresse complète',
        city: 'Paris',
        postal_code: '75001',
        country: 'France',
        linkedin: 'linkedin.com/in/votrenom',
      },
      professional_summary: 'Expert professionnel avec une solide expérience dans le domaine.',
      experience: [
        {
          id: '1',
          company: 'Nom de l\'entreprise',
          position: 'Poste occupé',
          location: 'Paris, France',
          start_date: '2020-01',
          end_date: '',
          current: true,
          description: 'Description détaillée de vos responsabilités et réalisations.',
          achievements: [
            'Réalisation notable 1',
            'Réalisation notable 2',
            'Réalisation notable 3',
          ],
        },
      ],
      education: [
        {
          id: '1',
          institution: 'Nom de l\'établissement',
          degree: 'Diplôme obtenu',
          field: 'Domaine d\'études',
          start_date: '2015-09',
          end_date: '2018-06',
          grade: 'Mention',
        },
      ],
      skills: [
        { id: '1', name: 'Compétence 1', category: 'Management', level: 5 },
        { id: '2', name: 'Compétence 2', category: 'Technique', level: 4 },
        { id: '3', name: 'Compétence 3', category: 'Communication', level: 5 },
      ],
      languages: [
        { id: '1', language: 'Français', level: 'Natif' },
        { id: '2', language: 'Anglais', level: 'Avancé' },
        { id: '3', language: 'Espagnol', level: 'Intermédiaire' },
      ],
      certifications: [
        {
          id: '1',
          name: 'Certification professionnelle',
          issuer: 'Organisme de certification',
          date: '2022-06',
        },
      ],
      style_config: {
        template: 'corporate-professional',
        primary_color: '#1e40af',
        secondary_color: '#3b82f6',
        font_head: 'Inter',
        font_body: 'Inter',
        spacing: 'compact',
        photo_style: 'square',
      },
    },
  },

  // Template 8: Executive - Nouveau template luxueux
  {
    id: 'executive',
    name: 'Executive',
    description: 'Design luxueux avec en-tête full-width dégradé, idéal pour cadres supérieurs',
    category: 'Business',
    thumbnail: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=600',
    component: ExecutiveTemplate,
    data: {
      title: 'Mon CV',
      template_id: 'executive',
      personal_info: {
        first_name: 'Prénom',
        last_name: 'Nom',
        email: 'email@exemple.com',
        phone: '+33 6 12 34 56 78',
        city: 'Paris',
        country: 'France',
        linkedin: 'linkedin.com/in/votrenom',
        website: 'votresite.com',
      },
      professional_summary: 'Leader expérimenté avec une vision stratégique et un historique prouvé de transformation organisationnelle et de croissance des revenus.',
      experience: [
        {
          id: '1',
          company: 'Nom de l\'entreprise',
          position: 'Directeur Général',
          location: 'Paris, France',
          start_date: '2020-01',
          end_date: '',
          current: true,
          description: 'Direction stratégique et opérationnelle de l\'entreprise avec responsabilité P&L complète.',
        },
      ],
      education: [
        {
          id: '1',
          institution: 'Grande École de Commerce',
          degree: 'MBA Executive',
          start_date: '2015-09',
          end_date: '2017-06',
        },
      ],
      skills: [
        { id: '1', name: 'Leadership Stratégique', level: 'expert' },
        { id: '2', name: 'Transformation Digitale', level: 'expert' },
        { id: '3', name: 'Gestion P&L', level: 'advanced' },
      ],
      languages: [
        { id: '1', name: 'Français', level: 'Natif' },
        { id: '2', name: 'Anglais', level: 'Courant' },
        { id: '3', name: 'Espagnol', level: 'Avancé' },
      ],
      certifications: [
        {
          id: '1',
          name: 'Certified Board Director',
          issuer: 'IFA',
          date: '2022',
        },
      ],
      style_config: {
        template: 'executive',
        primary_color: '#1e3a8a',
        secondary_color: '#3b82f6',
        font_head: 'Inter',
        font_body: 'Inter',
        spacing: 'normal',
        photo_style: 'round',
      },
    },
  },

  // Template 9: Elegant - Nouveau template sophistiqué
  {
    id: 'elegant',
    name: 'Élégant',
    description: 'Design minimaliste et sophistiqué avec typographie serif, pour profils créatifs',
    category: 'Creative',
    thumbnail: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?q=80&w=600',
    component: ElegantTemplate,
    data: {
      title: 'Mon CV',
      template_id: 'elegant',
      personal_info: {
        first_name: 'Prénom',
        last_name: 'Nom',
        email: 'email@exemple.com',
        phone: '+33 6 12 34 56 78',
        city: 'Paris',
        country: 'France',
        linkedin: 'linkedin.com/in/votrenom',
        website: 'portfolio.com',
      },
      professional_summary: 'Designer créatif passionné par l\'esthétique et l\'expérience utilisateur, alliant sensibilité artistique et expertise technique.',
      experience: [
        {
          id: '1',
          company: 'Studio Créatif',
          position: 'Designer Senior',
          location: 'Paris, France',
          start_date: '2020-01',
          end_date: '',
          current: true,
          description: 'Conception et direction artistique de projets digitaux haut de gamme pour des clients prestigieux.',
        },
      ],
      education: [
        {
          id: '1',
          institution: 'École de Design',
          degree: 'Master Design Graphique',
          start_date: '2015-09',
          end_date: '2018-06',
        },
      ],
      skills: [
        { id: '1', name: 'Design UX/UI', level: 'expert' },
        { id: '2', name: 'Branding', level: 'advanced' },
        { id: '3', name: 'Illustration', level: 'advanced' },
      ],
      languages: [
        { id: '1', name: 'Français', level: 'Natif' },
        { id: '2', name: 'Anglais', level: 'Courant' },
      ],
      style_config: {
        template: 'elegant',
        primary_color: '#000000',
        secondary_color: '#8b5cf6',
        font_head: 'Playfair Display',
        font_body: 'Inter',
        spacing: 'spacious',
        photo_style: 'round',
      },
    },
  },

  // Template 10: Professional - Nouveau template corporate moderne
  {
    id: 'professional',
    name: 'Professional',
    description: 'Design corporate moderne avec sidebar compacte, parfait pour secteur business',
    category: 'Business',
    thumbnail: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600',
    component: ProfessionalTemplate,
    data: {
      title: 'Mon CV',
      template_id: 'professional',
      personal_info: {
        first_name: 'Prénom',
        last_name: 'Nom',
        email: 'email@exemple.com',
        phone: '+33 6 12 34 56 78',
        city: 'Paris',
        country: 'France',
        linkedin: 'linkedin.com/in/votrenom',
      },
      professional_summary: 'Professionnel chevronné avec expertise avérée en gestion de projets complexes et développement business.',
      experience: [
        {
          id: '1',
          company: 'Entreprise Internationale',
          position: 'Chef de Projet Senior',
          location: 'Paris, France',
          start_date: '2020-01',
          end_date: '',
          current: true,
          description: 'Pilotage de projets stratégiques avec équipes multiculturelles et budgets multi-millions.',
        },
      ],
      education: [
        {
          id: '1',
          institution: 'École de Commerce',
          degree: 'Master Management',
          start_date: '2015-09',
          end_date: '2018-06',
        },
      ],
      skills: [
        { id: '1', name: 'Gestion de Projet', level: 'expert' },
        { id: '2', name: 'Analyse Business', level: 'advanced' },
        { id: '3', name: 'Négociation', level: 'advanced' },
      ],
      languages: [
        { id: '1', name: 'Français', level: 'Natif' },
        { id: '2', name: 'Anglais', level: 'Courant' },
      ],
      certifications: [
        {
          id: '1',
          name: 'PMP Certification',
          issuer: 'PMI',
          date: '2021',
        },
      ],
      style_config: {
        template: 'professional',
        primary_color: '#0f172a',
        secondary_color: '#0ea5e9',
        font_head: 'Inter',
        font_body: 'Inter',
        spacing: 'normal',
        photo_style: 'square',
      },
    },
  },
];

