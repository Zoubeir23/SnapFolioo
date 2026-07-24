export type TechIconId = string;

export interface TechIcon {
  id: TechIconId;
  name: string;
  shortLabel: string;
  keywords: string[];
  /** SVG string (not data URL) */
  svg: string;
}

export interface TechStack {
  id: string;
  name: string;
  iconIds: TechIconId[];
}

function makeBadgeSvg(opts: { label: string; bg: string; fg: string }) {
  const { label, bg, fg } = opts;

  // Simple badge-style icon (avoids brand logo copyright/trademark issues)
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
  <rect x="1" y="1" width="34" height="34" rx="8" fill="${bg}"/>
  <rect x="1" y="1" width="34" height="34" rx="8" fill="none" stroke="rgba(0,0,0,0.08)"/>
  <text x="18" y="19" text-anchor="middle" dominant-baseline="middle" font-family="Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial" font-size="12" font-weight="700" fill="${fg}">${label}</text>
</svg>`;
}

const RAW: Array<{
  id: TechIconId;
  name: string;
  shortLabel: string;
  bg: string;
  fg: string;
  keywords: string[];
}> = [
  // --- Icônes (≈62) ---
  { id: 'react', name: 'React', shortLabel: 'R', bg: '#EAE3DE', fg: '#040C13', keywords: ['react', 'frontend', 'ui'] },
  { id: 'typescript', name: 'TypeScript', shortLabel: 'TS', bg: '#EAE3DE', fg: '#040C13', keywords: ['ts', 'typescript'] },
  { id: 'nextjs', name: 'Next.js', shortLabel: 'N', bg: '#EAE3DE', fg: '#040C13', keywords: ['next', 'nextjs', 'react'] },
  { id: 'javascript', name: 'JavaScript', shortLabel: 'JS', bg: '#EAE3DE', fg: '#040C13', keywords: ['js', 'javascript'] },
  { id: 'tailwind', name: 'Tailwind', shortLabel: 'TW', bg: '#EAE3DE', fg: '#040C13', keywords: ['tailwind', 'css'] },
  { id: 'vue', name: 'Vue.js', shortLabel: 'V', bg: '#EAE3DE', fg: '#040C13', keywords: ['vue', 'vuejs'] },
  { id: 'angular', name: 'Angular', shortLabel: 'A', bg: '#EAE3DE', fg: '#040C13', keywords: ['angular'] },
  { id: 'node', name: 'Node.js', shortLabel: 'N', bg: '#EAE3DE', fg: '#040C13', keywords: ['node', 'nodejs', 'backend'] },
  { id: 'go', name: 'Go', shortLabel: 'Go', bg: '#EAE3DE', fg: '#040C13', keywords: ['go', 'golang'] },
  { id: 'python', name: 'Python', shortLabel: 'Py', bg: '#EAE3DE', fg: '#040C13', keywords: ['python', 'ml', 'data'] },
  { id: 'rust', name: 'Rust', shortLabel: 'Rs', bg: '#EAE3DE', fg: '#040C13', keywords: ['rust'] },
  { id: 'postgres', name: 'PostgreSQL', shortLabel: 'PG', bg: '#EAE3DE', fg: '#040C13', keywords: ['postgres', 'postgresql', 'db'] },
  { id: 'supabase', name: 'Supabase', shortLabel: 'SB', bg: '#EAE3DE', fg: '#040C13', keywords: ['supabase', 'db', 'auth'] },
  { id: 'prisma', name: 'Prisma', shortLabel: 'PR', bg: '#EAE3DE', fg: '#040C13', keywords: ['prisma', 'orm'] },
  { id: 'mongodb', name: 'MongoDB', shortLabel: 'MG', bg: '#EAE3DE', fg: '#040C13', keywords: ['mongo', 'mongodb', 'db'] },
  { id: 'vercel', name: 'Vercel', shortLabel: 'VC', bg: '#EAE3DE', fg: '#040C13', keywords: ['vercel', 'deploy'] },
  { id: 'docker', name: 'Docker', shortLabel: 'DK', bg: '#EAE3DE', fg: '#040C13', keywords: ['docker', 'devops'] },
  { id: 'git', name: 'Git', shortLabel: 'Git', bg: '#EAE3DE', fg: '#040C13', keywords: ['git', 'scm'] },
  { id: 'figma', name: 'Figma', shortLabel: 'Fg', bg: '#EAE3DE', fg: '#040C13', keywords: ['figma', 'design'] },
  { id: 'openai', name: 'OpenAI', shortLabel: 'AI', bg: '#EAE3DE', fg: '#040C13', keywords: ['openai', 'ai'] },
  { id: 'pandas', name: 'Pandas', shortLabel: 'Pd', bg: '#EAE3DE', fg: '#040C13', keywords: ['pandas', 'data'] },
  { id: 'jupyter', name: 'Jupyter', shortLabel: 'Jp', bg: '#EAE3DE', fg: '#040C13', keywords: ['jupyter', 'notebook'] },
  { id: 'pytorch', name: 'PyTorch', shortLabel: 'PT', bg: '#EAE3DE', fg: '#040C13', keywords: ['pytorch', 'ml'] },
  { id: 'tensorflow', name: 'TensorFlow', shortLabel: 'TF', bg: '#EAE3DE', fg: '#040C13', keywords: ['tensorflow', 'ml'] },
  { id: 'php', name: 'PHP', shortLabel: 'PHP', bg: '#EAE3DE', fg: '#040C13', keywords: ['php'] },
  { id: 'laravel', name: 'Laravel', shortLabel: 'Lv', bg: '#EAE3DE', fg: '#040C13', keywords: ['laravel', 'php'] },
  { id: 'mysql', name: 'MySQL', shortLabel: 'SQL', bg: '#EAE3DE', fg: '#040C13', keywords: ['mysql', 'sql', 'db'] },
  { id: 'sklearn', name: 'scikit-learn', shortLabel: 'SK', bg: '#EAE3DE', fg: '#040C13', keywords: ['scikit', 'sklearn', 'ml'] },

  // Compléments pour atteindre ~62 (badges génériques)
  { id: 'aws', name: 'AWS', shortLabel: 'AWS', bg: '#EAE3DE', fg: '#040C13', keywords: ['aws', 'cloud'] },
  { id: 'gcp', name: 'GCP', shortLabel: 'GCP', bg: '#EAE3DE', fg: '#040C13', keywords: ['gcp', 'cloud'] },
  { id: 'azure', name: 'Azure', shortLabel: 'Az', bg: '#EAE3DE', fg: '#040C13', keywords: ['azure', 'cloud'] },
  { id: 'kubernetes', name: 'Kubernetes', shortLabel: 'K8s', bg: '#EAE3DE', fg: '#040C13', keywords: ['k8s', 'kubernetes'] },
  { id: 'terraform', name: 'Terraform', shortLabel: 'Tf', bg: '#EAE3DE', fg: '#040C13', keywords: ['terraform', 'iac'] },
  { id: 'github', name: 'GitHub', shortLabel: 'GH', bg: '#EAE3DE', fg: '#040C13', keywords: ['github', 'git'] },
  { id: 'gitlab', name: 'GitLab', shortLabel: 'GL', bg: '#EAE3DE', fg: '#040C13', keywords: ['gitlab', 'git'] },
  { id: 'bitbucket', name: 'Bitbucket', shortLabel: 'BB', bg: '#EAE3DE', fg: '#040C13', keywords: ['bitbucket', 'git'] },
  { id: 'linux', name: 'Linux', shortLabel: 'Lx', bg: '#EAE3DE', fg: '#040C13', keywords: ['linux', 'os'] },
  { id: 'windows', name: 'Windows', shortLabel: 'Win', bg: '#EAE3DE', fg: '#040C13', keywords: ['windows', 'os'] },
  { id: 'macos', name: 'macOS', shortLabel: 'Mac', bg: '#EAE3DE', fg: '#040C13', keywords: ['mac', 'os'] },
  { id: 'vite', name: 'Vite', shortLabel: 'Vi', bg: '#EAE3DE', fg: '#040C13', keywords: ['vite', 'build'] },
  { id: 'webpack', name: 'Webpack', shortLabel: 'Wp', bg: '#EAE3DE', fg: '#040C13', keywords: ['webpack', 'build'] },
  { id: 'eslint', name: 'ESLint', shortLabel: 'ES', bg: '#EAE3DE', fg: '#040C13', keywords: ['eslint', 'lint'] },
  { id: 'prettier', name: 'Prettier', shortLabel: 'Pr', bg: '#EAE3DE', fg: '#040C13', keywords: ['prettier', 'format'] },
  { id: 'jest', name: 'Jest', shortLabel: 'Js', bg: '#EAE3DE', fg: '#040C13', keywords: ['jest', 'test'] },
  { id: 'playwright', name: 'Playwright', shortLabel: 'PW', bg: '#EAE3DE', fg: '#040C13', keywords: ['playwright', 'test'] },
  { id: 'cypress', name: 'Cypress', shortLabel: 'Cy', bg: '#EAE3DE', fg: '#040C13', keywords: ['cypress', 'test'] },
  { id: 'storybook', name: 'Storybook', shortLabel: 'SB', bg: '#EAE3DE', fg: '#040C13', keywords: ['storybook', 'ui'] },
  { id: 'svelte', name: 'Svelte', shortLabel: 'Sv', bg: '#EAE3DE', fg: '#040C13', keywords: ['svelte'] },
  { id: 'solid', name: 'SolidJS', shortLabel: 'So', bg: '#EAE3DE', fg: '#040C13', keywords: ['solid', 'solidjs'] },
  { id: 'astro', name: 'Astro', shortLabel: 'As', bg: '#EAE3DE', fg: '#040C13', keywords: ['astro'] },
  { id: 'remix', name: 'Remix', shortLabel: 'Rx', bg: '#EAE3DE', fg: '#040C13', keywords: ['remix'] },
  { id: 'deno', name: 'Deno', shortLabel: 'Dn', bg: '#EAE3DE', fg: '#040C13', keywords: ['deno'] },
  { id: 'bun', name: 'Bun', shortLabel: 'Bn', bg: '#EAE3DE', fg: '#040C13', keywords: ['bun'] },
  { id: 'graphql', name: 'GraphQL', shortLabel: 'GQ', bg: '#EAE3DE', fg: '#040C13', keywords: ['graphql', 'api'] },
  { id: 'rest', name: 'REST API', shortLabel: 'API', bg: '#EAE3DE', fg: '#040C13', keywords: ['rest', 'api'] },
  { id: 'redis', name: 'Redis', shortLabel: 'Rd', bg: '#EAE3DE', fg: '#040C13', keywords: ['redis', 'cache'] },
  { id: 'rabbitmq', name: 'RabbitMQ', shortLabel: 'RM', bg: '#EAE3DE', fg: '#040C13', keywords: ['rabbitmq', 'queue'] },
  { id: 'nginx', name: 'Nginx', shortLabel: 'Nx', bg: '#EAE3DE', fg: '#040C13', keywords: ['nginx'] },
  { id: 'postgresql', name: 'Postgres', shortLabel: 'PG', bg: '#EAE3DE', fg: '#040C13', keywords: ['postgres', 'db'] },
  { id: 'sqlite', name: 'SQLite', shortLabel: 'SQ', bg: '#EAE3DE', fg: '#040C13', keywords: ['sqlite', 'db'] },
  { id: 'firebase', name: 'Firebase', shortLabel: 'Fb', bg: '#EAE3DE', fg: '#040C13', keywords: ['firebase'] },
  { id: 'stripe', name: 'Stripe', shortLabel: 'St', bg: '#EAE3DE', fg: '#040C13', keywords: ['stripe', 'payments'] },
  { id: 'sentry', name: 'Sentry', shortLabel: 'Sn', bg: '#EAE3DE', fg: '#040C13', keywords: ['sentry', 'monitoring'] },
  { id: 'datadog', name: 'Datadog', shortLabel: 'DD', bg: '#EAE3DE', fg: '#040C13', keywords: ['datadog', 'monitoring'] },
  { id: 'numpy', name: 'NumPy', shortLabel: 'NP', bg: '#EAE3DE', fg: '#040C13', keywords: ['numpy', 'data'] },
  { id: 'matplotlib', name: 'Matplotlib', shortLabel: 'MP', bg: '#EAE3DE', fg: '#040C13', keywords: ['matplotlib', 'data'] },
  { id: 'opencv', name: 'OpenCV', shortLabel: 'CV', bg: '#EAE3DE', fg: '#040C13', keywords: ['opencv', 'cv'] },
  { id: 'llm', name: 'LLM', shortLabel: 'LLM', bg: '#EAE3DE', fg: '#040C13', keywords: ['llm', 'ai'] },
  { id: 'langchain', name: 'LangChain', shortLabel: 'LC', bg: '#EAE3DE', fg: '#040C13', keywords: ['langchain', 'ai'] },
  { id: 'huggingface', name: 'HuggingFace', shortLabel: 'HF', bg: '#EAE3DE', fg: '#040C13', keywords: ['huggingface', 'ai'] },
  { id: 'swift', name: 'Swift', shortLabel: 'Sw', bg: '#EAE3DE', fg: '#040C13', keywords: ['swift', 'ios'] },
  { id: 'kotlin', name: 'Kotlin', shortLabel: 'Kt', bg: '#EAE3DE', fg: '#040C13', keywords: ['kotlin', 'android'] },
  { id: 'java', name: 'Java', shortLabel: 'JV', bg: '#EAE3DE', fg: '#040C13', keywords: ['java'] },
  { id: 'csharp', name: 'C#', shortLabel: 'C#', bg: '#EAE3DE', fg: '#040C13', keywords: ['c#', 'dotnet'] },
  { id: 'dotnet', name: '.NET', shortLabel: '.N', bg: '#EAE3DE', fg: '#040C13', keywords: ['dotnet', '.net'] },
];

export const techIcons: TechIcon[] = RAW.map((x) => ({
  id: x.id,
  name: x.name,
  shortLabel: x.shortLabel,
  keywords: x.keywords,
  svg: makeBadgeSvg({ label: x.shortLabel, bg: x.bg, fg: x.fg }),
}));

export const popularTechIconIds: TechIconId[] = [
  'react',
  'typescript',
  'nextjs',
  'javascript',
  'tailwind',
  'vue',
  'angular',
  'node',
  'go',
  'python',
  'rust',
  'postgres',
  'supabase',
  'prisma',
  'mongodb',
  'vercel',
  'docker',
  'git',
  'figma',
  'openai',
  'pandas',
  'jupyter',
  'pytorch',
  'tensorflow',
  'laravel',
  'mysql',
  'php',
  'sklearn',
];

export const techStacks: TechStack[] = [
  {
    id: 'nextjs-frontend',
    name: 'Next.js Frontend',
    iconIds: ['nextjs', 'react', 'typescript', 'tailwind', 'vercel'],
  },
  {
    id: 'laravel-fullstack',
    name: 'Laravel Full Stack',
    iconIds: ['php', 'laravel', 'mysql', 'tailwind', 'docker'],
  },
  {
    id: 'ai-fullstack',
    name: 'AI Full Stack',
    iconIds: ['nextjs', 'react', 'typescript', 'openai', 'postgres'],
  },
  {
    id: 'data-scientist',
    name: 'Data Scientist',
    iconIds: ['python', 'pandas', 'sklearn', 'jupyter', 'pytorch'],
  },
];
