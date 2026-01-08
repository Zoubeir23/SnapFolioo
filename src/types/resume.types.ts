/**
 * Types enrichis pour le système de CV
 * Inclut cycle de vie, versioning et analytics
 */

import {
  ResumePersonalInfo,
  ResumeExperience,
  ResumeEducation,
  ResumeSkill,
  ResumeLanguage,
  ResumeCertification,
  ResumeProject,
  ResumeReference,
  ResumeStyleConfig
} from '../lib/supabase';

export type ResumeStatus = 'draft' | 'published' | 'archived';

export interface ResumeAnalytics {
  views_count: number;
  downloads_count: number;
  last_viewed_at?: string;
  shares_count: number;
}

export interface ResumeVersion {
  version: number;
  created_at: string;
  snapshot?: Record<string, unknown>;
}

export interface ResumeFilters {
  status?: ResumeStatus[];
  search?: string;
  template_id?: string;
  date_from?: string;
  date_to?: string;
}

export interface ResumePagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ResumeCreateData {
  title: string;
  template_id: string;
  personal_info: ResumePersonalInfo | Record<string, unknown>;
  professional_summary?: string;
  experience?: ResumeExperience[] | unknown[];
  education?: ResumeEducation[] | unknown[];
  skills?: ResumeSkill[] | unknown[];
  languages?: ResumeLanguage[] | unknown[];
  certifications?: ResumeCertification[] | unknown[];
  projects?: ResumeProject[] | unknown[];
  interests?: string[] | unknown[];
  resume_references?: ResumeReference[] | unknown[];
  style_config?: ResumeStyleConfig | Record<string, unknown>;
}

export interface ResumeUpdateData extends Partial<ResumeCreateData> {
  status?: ResumeStatus;
}

export interface ResumeWithAnalytics {
  id: string;
  user_id: string;
  title: string;
  template_id: string;

  // Cycle de vie
  status: ResumeStatus;
  version: number;

  // Timestamps
  created_at: string;
  updated_at: string;
  published_at?: string;
  archived_at?: string;

  // Analytics
  views_count?: number;
  downloads_count?: number;
  analytics?: ResumeAnalytics;

  // Contenu
  personal_info: ResumePersonalInfo | Record<string, unknown>;
  professional_summary?: string;
  experience?: ResumeExperience[] | unknown[];
  education?: ResumeEducation[] | unknown[];
  skills?: ResumeSkill[] | unknown[];
  languages?: ResumeLanguage[] | unknown[];
  certifications?: ResumeCertification[] | unknown[];
  projects?: ResumeProject[] | unknown[];
  interests?: string[] | unknown[];
  resume_references?: ResumeReference[] | unknown[];
  style_config?: ResumeStyleConfig | Record<string, unknown>;
}

export interface ResumeServiceResult<T = unknown> {
  data?: T;
  error?: string;
  code?: string;
}

export interface UserQuota {
  current: number;
  limit: number;
  canCreate: boolean;
}
