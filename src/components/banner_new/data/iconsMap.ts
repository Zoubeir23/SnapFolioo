export interface IconDefinition {
  id: string;
  src: string;
  label: string;
  category?: string;
}

export const ALL_ICONS: IconDefinition[] = [
  // Frontend Frameworks
  { id: 'react', src: '/baniere-portfolio-cv-icon/react_dark.svg', label: 'React', category: 'frontend' },
  { id: 'react-light', src: '/baniere-portfolio-cv-icon/react_light.svg', label: 'React Light', category: 'frontend' },
  { id: 'nextjs', src: '/baniere-portfolio-cv-icon/nextjs_icon_dark.svg', label: 'Next.js', category: 'frontend' },
  { id: 'nextjs-logo', src: '/baniere-portfolio-cv-icon/nextjs_logo_dark.svg', label: 'Next.js Logo', category: 'frontend' },
  { id: 'nextjs-logo-light', src: '/baniere-portfolio-cv-icon/nextjs_logo_light.svg', label: 'Next.js Logo Light', category: 'frontend' },
  { id: 'angular', src: '/baniere-portfolio-cv-icon/angular.svg', label: 'Angular', category: 'frontend' },
  { id: 'vite', src: '/baniere-portfolio-cv-icon/vitejs.svg', label: 'Vite', category: 'frontend' },

  // Languages
  { id: 'javascript', src: '/baniere-portfolio-cv-icon/javascript.svg', label: 'JavaScript', category: 'language' },
  { id: 'python', src: '/baniere-portfolio-cv-icon/python.svg', label: 'Python', category: 'language' },
  { id: 'php', src: '/baniere-portfolio-cv-icon/php.svg', label: 'PHP', category: 'language' },
  { id: 'php-dark', src: '/baniere-portfolio-cv-icon/php_dark.svg', label: 'PHP Dark', category: 'language' },
  { id: 'java', src: '/baniere-portfolio-cv-icon/java.svg', label: 'Java', category: 'language' },
  { id: 'ruby', src: '/baniere-portfolio-cv-icon/ruby.svg', label: 'Ruby', category: 'language' },
  { id: 'c', src: '/baniere-portfolio-cv-icon/c.svg', label: 'C', category: 'language' },
  { id: 'cpp', src: '/baniere-portfolio-cv-icon/c-plusplus.svg', label: 'C++', category: 'language' },

  // Backend & Frameworks
  { id: 'nodejs', src: '/baniere-portfolio-cv-icon/nodejs.svg', label: 'Node.js', category: 'backend' },
  { id: 'django', src: '/baniere-portfolio-cv-icon/django.svg', label: 'Django', category: 'backend' },
  { id: 'laravel', src: '/baniere-portfolio-cv-icon/laravel.svg', label: 'Laravel', category: 'backend' },

  // Version Control
  { id: 'git', src: '/baniere-portfolio-cv-icon/git.svg', label: 'Git', category: 'tools' },
  { id: 'github', src: '/baniere-portfolio-cv-icon/github_dark.svg', label: 'GitHub', category: 'tools' },
  { id: 'github-light', src: '/baniere-portfolio-cv-icon/github_light.svg', label: 'GitHub Light', category: 'tools' },
  { id: 'gitlab', src: '/baniere-portfolio-cv-icon/gitlab.svg', label: 'GitLab', category: 'tools' },

  // Hosting & Deploy
  { id: 'vercel', src: '/baniere-portfolio-cv-icon/vercel_dark.svg', label: 'Vercel', category: 'hosting' },
  { id: 'vercel-light', src: '/baniere-portfolio-cv-icon/vercel.svg', label: 'Vercel Light', category: 'hosting' },
  { id: 'heroku', src: '/baniere-portfolio-cv-icon/heroku.svg', label: 'Heroku', category: 'hosting' },
  { id: 'replit', src: '/baniere-portfolio-cv-icon/replit.svg', label: 'Replit', category: 'hosting' },
  { id: 'replit-dark', src: '/baniere-portfolio-cv-icon/replit-wordmark-dark.svg', label: 'Replit Dark', category: 'hosting' },
  { id: 'replit-light', src: '/baniere-portfolio-cv-icon/replit-wordmark-light.svg', label: 'Replit Light', category: 'hosting' },

  // AI Tools
  { id: 'gemini', src: '/baniere-portfolio-cv-icon/gemini.svg', label: 'Gemini', category: 'ai' },
  { id: 'claude', src: '/baniere-portfolio-cv-icon/claude-ai-icon.svg', label: 'Claude', category: 'ai' },
  { id: 'claude-dark', src: '/baniere-portfolio-cv-icon/claude-ai-wordmark-icon_dark.svg', label: 'Claude Dark', category: 'ai' },
  { id: 'claude-light', src: '/baniere-portfolio-cv-icon/claude-ai-wordmark-icon_light.svg', label: 'Claude Light', category: 'ai' },
  { id: 'copilot', src: '/baniere-portfolio-cv-icon/copilot.svg', label: 'Copilot', category: 'ai' },
  { id: 'copilot-dark', src: '/baniere-portfolio-cv-icon/copilot_dark.svg', label: 'Copilot Dark', category: 'ai' },
  { id: 'ms-copilot', src: '/baniere-portfolio-cv-icon/microsoft-copilot.svg', label: 'MS Copilot', category: 'ai' },
  { id: 'cursor', src: '/baniere-portfolio-cv-icon/cursor_dark.svg', label: 'Cursor', category: 'ai' },
  { id: 'cursor-light', src: '/baniere-portfolio-cv-icon/cursor_light.svg', label: 'Cursor Light', category: 'ai' },

  // IDEs & Tools
  { id: 'jetbrains', src: '/baniere-portfolio-cv-icon/jetbrainsSolid.svg', label: 'JetBrains', category: 'ide' },
  { id: 'phpstorm', src: '/baniere-portfolio-cv-icon/phpstorm.svg', label: 'PhpStorm', category: 'ide' },
  { id: 'pycharm', src: '/baniere-portfolio-cv-icon/pycharm.svg', label: 'PyCharm', category: 'ide' },
  { id: 'webstorm', src: '/baniere-portfolio-cv-icon/webstorm.svg', label: 'WebStorm', category: 'ide' },

  // Design
  { id: 'photoshop', src: '/baniere-portfolio-cv-icon/photoshop.svg', label: 'Photoshop', category: 'design' },
];

export const ICON_CATEGORIES = [
  { id: 'all', label: 'Toutes' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'language', label: 'Langages' },
  { id: 'tools', label: 'Outils' },
  { id: 'hosting', label: 'Hosting' },
  { id: 'ai', label: 'IA' },
  { id: 'ide', label: 'IDEs' },
  { id: 'design', label: 'Design' },
];

export const getIconById = (id: string) => ALL_ICONS.find(i => i.id === id);
export const getIconsByCategory = (category: string) => 
  category === 'all' ? ALL_ICONS : ALL_ICONS.filter(i => i.category === category);
