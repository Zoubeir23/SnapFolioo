
import { Resume } from '../lib/supabase';

export interface ScoreDetail {
  earned: number;
  max: number;
  label: string;
  isComplete: boolean;
}

export function calculateResumeScore(resume: Resume) {
  let score = 0;
  const details: ScoreDetail[] = [];

  // 1. Contact (20%)
  const hasEmail = !!resume.personal_info.email;
  const hasPhone = !!resume.personal_info.phone;
  const hasName = !!resume.personal_info.first_name && !!resume.personal_info.last_name;

  if (hasEmail) score += 5;
  if (hasPhone) score += 5;
  if (hasName) score += 10;

  details.push({
      earned: (hasEmail ? 5 : 0) + (hasPhone ? 5 : 0) + (hasName ? 10 : 0),
      max: 20,
      label: 'Informations de contact',
      isComplete: hasEmail && hasPhone && hasName
  });

  // 2. Summary (10%)
  const hasSummary = !!resume.professional_summary && resume.professional_summary.length > 50;
  if (hasSummary) score += 10;
  details.push({
      earned: hasSummary ? 10 : 0,
      max: 10,
      label: 'Résumé professionnel',
      isComplete: hasSummary
  });

  // 3. Experience (30%)
  const expCount = resume.experience?.length || 0;
  if (expCount >= 1) score += 15;
  if (expCount >= 2) score += 15;
  details.push({
      earned: Math.min(expCount * 15, 30),
      max: 30,
      label: 'Expériences',
      isComplete: expCount >= 2
  });

  // 4. Education (20%)
  const eduCount = resume.education?.length || 0;
  if (eduCount >= 1) score += 20;
  details.push({
      earned: Math.min(eduCount * 20, 20),
      max: 20,
      label: 'Formation',
      isComplete: eduCount >= 1
  });

  // 5. Skills (20%)
  const skillCount = resume.skills?.length || 0;
  if (skillCount >= 3) score += 10;
  if (skillCount >= 5) score += 10;
  details.push({
      earned: Math.min(skillCount >= 5 ? 20 : (skillCount >= 3 ? 10 : 0), 20),
      max: 20,
      label: 'Compétences',
      isComplete: skillCount >= 5
  });

  return { total: Math.min(score, 100), details };
}
