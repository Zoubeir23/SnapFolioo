export interface Template {
  id: string;
  name: string;
  category: string;
  role: string;
  tagline?: string;
  stats?: string;
  tags?: string[];
  type?: 'gradient' | 'image' | 'solid' | 'mesh' | 'pattern';
  backgroundColor?: string;
  textColor?: string;
  accentColor?: string;
  icons?: string[]; // Liste des IDs d'icônes à afficher
  thumbnail?: string;
}

export const TEMPLATES: Template[] = [
  // === PREMIUM GRADIENT COLLECTION ===
  {
    id: 'aurora-borealis',
    name: 'Aurora Borealis',
    category: 'System',
    role: 'Senior Software Engineer',
    tagline: 'Crafting elegant solutions',
    stats: '892',
    tags: ['premium', 'modern'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
    textColor: '#FFFFFF',
    accentColor: '#f093fb',
    icons: ['react', 'nodejs', 'python', 'git']
  },
  {
    id: 'ocean-depths',
    name: 'Ocean Depths',
    category: 'System',
    role: 'Full Stack Developer',
    tagline: 'Diving deep into code',
    stats: '756',
    tags: ['calm', 'professional'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(135deg, #0c3483 0%, #a2b6df 50%, #6b8cce 100%)',
    textColor: '#FFFFFF',
    accentColor: '#a2b6df',
    icons: ['javascript', 'react', 'nodejs']
  },
  {
    id: 'sunset-vibes',
    name: 'Sunset Vibes',
    category: 'System',
    role: 'Creative Developer',
    tagline: 'Where creativity meets code',
    stats: '634',
    tags: ['creative', 'warm'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    textColor: '#FFFFFF',
    accentColor: '#fee140',
    icons: ['react', 'photoshop', 'vite']
  },
  {
    id: 'midnight-dream',
    name: 'Midnight Dream',
    category: 'System',
    role: 'Backend Engineer',
    tagline: 'Building robust systems',
    stats: '523',
    tags: ['dark', 'elegant'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
    textColor: '#FFFFFF',
    accentColor: '#a855f7',
    icons: ['python', 'django', 'nodejs', 'git']
  },
  {
    id: 'emerald-forest',
    name: 'Emerald Forest',
    category: 'System',
    role: 'DevOps Engineer',
    tagline: 'Automating excellence',
    stats: '489',
    tags: ['nature', 'fresh'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(135deg, #134e5e 0%, #71b280 100%)',
    textColor: '#FFFFFF',
    accentColor: '#71b280',
    icons: ['git', 'github', 'vercel']
  },
  {
    id: 'cosmic-purple',
    name: 'Cosmic Purple',
    category: 'System',
    role: 'AI/ML Engineer',
    tagline: 'Teaching machines to think',
    stats: '678',
    tags: ['ai', 'futuristic'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(135deg, #7f00ff 0%, #e100ff 100%)',
    textColor: '#FFFFFF',
    accentColor: '#e100ff',
    icons: ['python', 'gemini', 'claude', 'copilot']
  },
  {
    id: 'fire-gradient',
    name: 'Fire Storm',
    category: 'System',
    role: 'Tech Lead',
    tagline: 'Leading with passion',
    stats: '567',
    tags: ['bold', 'energetic'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(135deg, #f12711 0%, #f5af19 100%)',
    textColor: '#FFFFFF',
    accentColor: '#f5af19',
    icons: ['react', 'nextjs', 'nodejs']
  },
  {
    id: 'arctic-freeze',
    name: 'Arctic Freeze',
    category: 'System',
    role: 'Cloud Architect',
    tagline: 'Scaling to infinity',
    stats: '445',
    tags: ['cool', 'clean'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(135deg, #74ebd5 0%, #9face6 100%)',
    textColor: '#1a1a2e',
    accentColor: '#74ebd5',
    icons: ['vercel', 'nodejs', 'git']
  },

  // === MESH GRADIENT COLLECTION ===
  {
    id: 'mesh-rainbow',
    name: 'Rainbow Mesh',
    category: 'System',
    role: 'Frontend Developer',
    tagline: 'Pixel perfect experiences',
    stats: '834',
    tags: ['colorful', 'creative'],
    type: 'mesh',
    backgroundColor: 'linear-gradient(135deg, #ff6b6b 0%, #feca57 25%, #48dbfb 50%, #ff9ff3 75%, #54a0ff 100%)',
    textColor: '#FFFFFF',
    accentColor: '#48dbfb',
    icons: ['react', 'javascript', 'vite']
  },
  {
    id: 'mesh-nebula',
    name: 'Nebula Mesh',
    category: 'System',
    role: 'Data Scientist',
    tagline: 'Uncovering insights',
    stats: '612',
    tags: ['space', 'dark'],
    type: 'mesh',
    backgroundColor: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 25%, #0f3460 50%, #533483 75%, #e94560 100%)',
    textColor: '#FFFFFF',
    accentColor: '#e94560',
    icons: ['python', 'gemini', 'github']
  },

  // === SOLID COLOR COLLECTION ===
  {
    id: 'linkedin-blue',
    name: 'LinkedIn Blue',
    category: 'System',
    role: 'Product Manager',
    tagline: 'Shipping products that matter',
    stats: '1.2k',
    tags: ['professional', 'linkedin'],
    type: 'solid',
    backgroundColor: '#0A66C2',
    textColor: '#FFFFFF',
    accentColor: '#70B5F9',
    icons: ['react', 'nodejs']
  },
  {
    id: 'deep-purple',
    name: 'Deep Purple',
    category: 'System',
    role: 'Software Engineer',
    tagline: 'Code. Build. Ship.',
    stats: '178',
    tags: ['tech', 'clean'],
    type: 'solid',
    backgroundColor: '#4338CA',
    textColor: '#FFFFFF',
    accentColor: '#22D3EE',
    icons: ['javascript', 'react', 'git']
  },
  {
    id: 'electric-cyan',
    name: 'Electric Cyan',
    category: 'System',
    role: 'UI/UX Developer',
    tagline: 'Design meets code',
    stats: '156',
    tags: ['design', 'creative'],
    type: 'solid',
    backgroundColor: '#06B6D4',
    textColor: '#FFFFFF',
    accentColor: '#6366F1',
    icons: ['react', 'photoshop', 'vite']
  },
  {
    id: 'carbon-black',
    name: 'Carbon Black',
    category: 'System',
    role: 'Security Engineer',
    tagline: 'Protecting digital assets',
    stats: '389',
    tags: ['dark', 'minimal'],
    type: 'solid',
    backgroundColor: '#0a0a0a',
    textColor: '#FFFFFF',
    accentColor: '#22C55E',
    icons: ['python', 'git', 'github']
  },
  {
    id: 'clean-white',
    name: 'Clean & Minimal',
    category: 'System',
    role: 'Product Engineer',
    tagline: 'Simplicity is the ultimate sophistication',
    stats: '312',
    tags: ['minimal', 'elegant'],
    type: 'solid',
    backgroundColor: '#FFFFFF',
    textColor: '#171717',
    accentColor: '#6366F1',
    icons: ['react', 'nextjs', 'vercel']
  },
  {
    id: 'forest-green',
    name: 'Forest Green',
    category: 'System',
    role: 'Environmental Tech',
    tagline: 'Tech for a better planet',
    stats: '234',
    tags: ['nature', 'sustainable'],
    type: 'solid',
    backgroundColor: '#166534',
    textColor: '#FFFFFF',
    accentColor: '#86efac',
    icons: ['python', 'nodejs']
  },

  // === DUAL GRADIENT (LINKREFINE STYLE) ===
  {
    id: 'dual-pink-purple',
    name: 'Pink Purple Dual',
    category: 'System',
    role: 'Growth Hacker',
    tagline: 'Driving exponential growth',
    stats: '567',
    tags: ['vibrant', 'trendy'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(90deg, #ec4899 0%, #8b5cf6 100%)',
    textColor: '#FFFFFF',
    accentColor: '#fbbf24',
    icons: ['react', 'nodejs', 'git']
  },
  {
    id: 'dual-blue-teal',
    name: 'Blue Teal Dual',
    category: 'System',
    role: 'Platform Engineer',
    tagline: 'Building the foundation',
    stats: '423',
    tags: ['calm', 'trustworthy'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(90deg, #3b82f6 0%, #14b8a6 100%)',
    textColor: '#FFFFFF',
    accentColor: '#fbbf24',
    icons: ['nodejs', 'git', 'vercel']
  },
  {
    id: 'dual-orange-red',
    name: 'Orange Red Dual',
    category: 'System',
    role: 'Startup Founder',
    tagline: 'Disrupting industries',
    stats: '789',
    tags: ['bold', 'startup'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(90deg, #f97316 0%, #ef4444 100%)',
    textColor: '#FFFFFF',
    accentColor: '#fef3c7',
    icons: ['react', 'nextjs', 'vercel']
  },

  // === COMMUNITY TEMPLATES ===
  {
    id: 'startup-founder',
    name: 'Startup Founder',
    category: 'Community',
    role: 'Founder & CEO',
    tagline: 'Building the next big thing',
    stats: '412',
    tags: ['business', 'startup'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(135deg, #6366F1 0%, #22D3EE 100%)',
    textColor: '#FFFFFF',
    accentColor: '#22C55E',
    icons: ['react', 'nextjs', 'vercel']
  },
  {
    id: 'creative-designer',
    name: 'Creative Designer',
    category: 'Community',
    role: 'UX/UI Designer',
    tagline: 'Designing delightful experiences',
    stats: '356',
    tags: ['design', 'creative'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(135deg, #22D3EE 0%, #6366F1 100%)',
    textColor: '#FFFFFF',
    accentColor: '#FFFFFF',
    icons: ['photoshop', 'react']
  },
  {
    id: 'tech-educator',
    name: 'Tech Educator',
    category: 'Community',
    role: 'Software Instructor',
    tagline: 'Empowering the next generation',
    stats: '289',
    tags: ['education', 'teaching'],
    type: 'solid',
    backgroundColor: '#22C55E',
    textColor: '#FFFFFF',
    accentColor: '#6366F1',
    icons: ['python', 'javascript', 'react', 'nodejs']
  },
  {
    id: 'mobile-developer',
    name: 'Mobile Developer',
    category: 'Community',
    role: 'React Native Developer',
    tagline: 'Apps that users love',
    stats: '223',
    tags: ['mobile', 'apps'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(135deg, #22C55E 0%, #06B6D4 100%)',
    textColor: '#FFFFFF',
    accentColor: '#6366F1',
    icons: ['react', 'javascript', 'git']
  },
  {
    id: 'blockchain-dev',
    name: 'Web3 Developer',
    category: 'Community',
    role: 'Blockchain Engineer',
    tagline: 'Decentralizing the future',
    stats: '345',
    tags: ['web3', 'crypto'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(135deg, #1e3a8a 0%, #7c3aed 50%, #c026d3 100%)',
    textColor: '#FFFFFF',
    accentColor: '#fbbf24',
    icons: ['javascript', 'git', 'github']
  },
  {
    id: 'game-developer',
    name: 'Game Developer',
    category: 'Community',
    role: 'Game Programmer',
    tagline: 'Creating immersive worlds',
    stats: '456',
    tags: ['gaming', 'creative'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(135deg, #dc2626 0%, #7c2d12 100%)',
    textColor: '#FFFFFF',
    accentColor: '#fbbf24',
    icons: ['cpp', 'git', 'github']
  },

  // === NEW PREMIUM COLLECTION (15 UNIQUE STYLES) ===
  
  // 1. Glassmorphism Style
  {
    id: 'glass-frost',
    name: 'Frost Glass',
    category: 'System',
    role: 'UX Engineer',
    tagline: 'Designing with clarity',
    stats: '923',
    tags: ['glass', 'modern', 'premium'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.1) 100%), linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    textColor: '#FFFFFF',
    accentColor: '#E0E7FF',
    icons: ['react', 'photoshop', 'vite']
  },

  // 2. Neon Glow
  {
    id: 'neon-nights',
    name: 'Neon Nights',
    category: 'System',
    role: 'Creative Technologist',
    tagline: 'Where code meets art',
    stats: '1.1k',
    tags: ['neon', 'cyberpunk', 'futuristic'],
    type: 'solid',
    backgroundColor: '#0a0a0a',
    textColor: '#00ff88',
    accentColor: '#ff00ff',
    icons: ['react', 'javascript', 'nodejs']
  },

  // 3. Cyberpunk
  {
    id: 'cyberpunk-city',
    name: 'Cyberpunk City',
    category: 'System',
    role: 'Systems Architect',
    tagline: 'Building tomorrow today',
    stats: '876',
    tags: ['cyber', 'dark', 'futuristic'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(135deg, #0f0f23 0%, #1a1a3e 50%, #2d1b69 100%)',
    textColor: '#00ffff',
    accentColor: '#ff2d95',
    icons: ['python', 'git', 'github']
  },

  // 4. Warm Sunset
  {
    id: 'california-sunset',
    name: 'California Sunset',
    category: 'System',
    role: 'Product Designer',
    tagline: 'Crafting digital experiences',
    stats: '654',
    tags: ['warm', 'sunset', 'vibrant'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(135deg, #ff6a00 0%, #ee0979 50%, #ff6a00 100%)',
    textColor: '#FFFFFF',
    accentColor: '#ffecd2',
    icons: ['photoshop', 'react', 'vite']
  },

  // 5. Minimal Mono
  {
    id: 'minimal-mono',
    name: 'Minimal Mono',
    category: 'System',
    role: 'Principal Engineer',
    tagline: 'Less is more',
    stats: '432',
    tags: ['minimal', 'clean', 'professional'],
    type: 'solid',
    backgroundColor: '#fafafa',
    textColor: '#171717',
    accentColor: '#737373',
    icons: ['git', 'github', 'vercel']
  },

  // 6. Northern Lights
  {
    id: 'northern-lights',
    name: 'Northern Lights',
    category: 'System',
    role: 'Data Engineer',
    tagline: 'Illuminating data patterns',
    stats: '789',
    tags: ['aurora', 'magical', 'nature'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(180deg, #0c1445 0%, #1a3a52 25%, #2d6b4f 50%, #4ecdc4 75%, #44a08d 100%)',
    textColor: '#FFFFFF',
    accentColor: '#4ecdc4',
    icons: ['python', 'gemini', 'github']
  },

  // 7. Cherry Blossom
  {
    id: 'cherry-blossom',
    name: 'Cherry Blossom',
    category: 'System',
    role: 'Frontend Developer',
    tagline: 'Beautiful user interfaces',
    stats: '567',
    tags: ['soft', 'elegant', 'feminine'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 50%, #ee9ca7 100%)',
    textColor: '#4a0519',
    accentColor: '#ff6b6b',
    icons: ['react', 'vite', 'photoshop']
  },

  // 8. Electric Storm
  {
    id: 'electric-storm',
    name: 'Electric Storm',
    category: 'System',
    role: 'DevOps Lead',
    tagline: 'Automating at scale',
    stats: '934',
    tags: ['electric', 'bold', 'powerful'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(135deg, #141e30 0%, #243b55 50%, #5c258d 100%)',
    textColor: '#FFFFFF',
    accentColor: '#00d4ff',
    icons: ['git', 'github', 'vercel']
  },

  // 9. Mint Fresh
  {
    id: 'mint-fresh',
    name: 'Mint Fresh',
    category: 'System',
    role: 'React Developer',
    tagline: 'Fresh and fast apps',
    stats: '612',
    tags: ['fresh', 'clean', 'modern'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
    textColor: '#FFFFFF',
    accentColor: '#001a18',
    icons: ['react', 'nodejs', 'vite']
  },

  // 10. Royal Purple
  {
    id: 'royal-purple',
    name: 'Royal Purple',
    category: 'System',
    role: 'Engineering Manager',
    tagline: 'Leading with excellence',
    stats: '823',
    tags: ['royal', 'luxury', 'elegant'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(135deg, #200122 0%, #6f0000 50%, #200122 100%)',
    textColor: '#ffd700',
    accentColor: '#ffd700',
    icons: ['python', 'java', 'git']
  },

  // 11. Ocean Wave
  {
    id: 'ocean-wave',
    name: 'Ocean Wave',
    category: 'System',
    role: 'Cloud Engineer',
    tagline: 'Surfing the cloud',
    stats: '545',
    tags: ['ocean', 'calm', 'blue'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(135deg, #0077b6 0%, #00b4d8 30%, #90e0ef 60%, #caf0f8 100%)',
    textColor: '#03045e',
    accentColor: '#0077b6',
    icons: ['vercel', 'nodejs', 'git']
  },

  // 12. Retro Wave
  {
    id: 'retro-wave',
    name: 'Retro Wave',
    category: 'System',
    role: 'Creative Developer',
    tagline: '80s vibes modern code',
    stats: '678',
    tags: ['retro', '80s', 'synthwave'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(180deg, #1a0033 0%, #2d004d 40%, #ff00ff 80%, #ff6600 100%)',
    textColor: '#00ffff',
    accentColor: '#ff00ff',
    icons: ['javascript', 'react', 'nodejs']
  },

  // 13. Forest Mist
  {
    id: 'forest-mist',
    name: 'Forest Mist',
    category: 'System',
    role: 'Backend Developer',
    tagline: 'Sustainable code practices',
    stats: '456',
    tags: ['nature', 'green', 'calm'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(135deg, #2d3436 0%, #283618 50%, #606c38 100%)',
    textColor: '#fefae0',
    accentColor: '#dda15e',
    icons: ['python', 'django', 'git']
  },

  // 14. Abstract Geometry
  {
    id: 'abstract-geo',
    name: 'Abstract Geometry',
    category: 'System',
    role: 'Solution Architect',
    tagline: 'Complex problems simple solutions',
    stats: '734',
    tags: ['abstract', 'geometric', 'modern'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(135deg, #232526 0%, #414345 50%, #232526 100%)',
    textColor: '#FFFFFF',
    accentColor: '#f39c12',
    icons: ['java', 'git', 'github']
  },

  // 15. Candy Pop
  {
    id: 'candy-pop',
    name: 'Candy Pop',
    category: 'System',
    role: 'Junior Developer',
    tagline: 'Learning and growing',
    stats: '234',
    tags: ['fun', 'colorful', 'playful'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 30%, #fecfef 60%, #a18cd1 100%)',
    textColor: '#4a044e',
    accentColor: '#581c87',
    icons: ['javascript', 'react', 'git']
  },

  // === LINKREFINE INSPIRED COLLECTION ===

  // Sales & Marketing
  {
    id: 'sales-champion',
    name: 'Sales Champion',
    category: 'Community',
    role: 'Sales Director',
    tagline: 'Closing deals, building relationships',
    stats: '892',
    tags: ['sales', 'business', 'professional'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(90deg, #059669 0%, #10b981 100%)',
    textColor: '#FFFFFF',
    accentColor: '#fef3c7',
    icons: ['linkedin', 'github', 'git']
  },
  {
    id: 'marketing-guru',
    name: 'Marketing Guru',
    category: 'Community',
    role: 'Growth Marketing Lead',
    tagline: 'Data-driven growth strategies',
    stats: '1.5k',
    tags: ['marketing', 'growth', 'analytics'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(90deg, #f59e0b 0%, #ef4444 100%)',
    textColor: '#FFFFFF',
    accentColor: '#fef3c7',
    icons: ['react', 'nodejs', 'git']
  },

  // HR & Recruitment
  {
    id: 'talent-acquisition',
    name: 'Talent Finder',
    category: 'Community',
    role: 'Senior Recruiter',
    tagline: 'Connecting talent with opportunity',
    stats: '2.3k',
    tags: ['hr', 'recruitment', 'people'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(90deg, #8b5cf6 0%, #ec4899 100%)',
    textColor: '#FFFFFF',
    accentColor: '#fef3c7',
    icons: ['linkedin', 'github']
  },
  {
    id: 'hr-leader',
    name: 'People & Culture',
    category: 'Community',
    role: 'HR Director',
    tagline: 'Building thriving teams',
    stats: '1.8k',
    tags: ['hr', 'leadership', 'culture'],
    type: 'solid',
    backgroundColor: '#7c3aed',
    textColor: '#FFFFFF',
    accentColor: '#fbbf24',
    icons: ['linkedin']
  },

  // Creative & Design
  {
    id: 'brand-designer',
    name: 'Brand Designer',
    category: 'Community',
    role: 'Brand & Identity Designer',
    tagline: 'Crafting memorable brands',
    stats: '1.1k',
    tags: ['design', 'branding', 'creative'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(135deg, #ec4899 0%, #f97316 50%, #eab308 100%)',
    textColor: '#FFFFFF',
    accentColor: '#fef3c7',
    icons: ['photoshop', 'react', 'vite']
  },
  {
    id: 'motion-designer',
    name: 'Motion Graphics',
    category: 'Community',
    role: 'Motion Designer',
    tagline: 'Bringing designs to life',
    stats: '945',
    tags: ['animation', 'motion', 'creative'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(135deg, #06b6d4 0%, #8b5cf6 50%, #ec4899 100%)',
    textColor: '#FFFFFF',
    accentColor: '#fef3c7',
    icons: ['photoshop', 'vite']
  },

  // Tech Leadership
  {
    id: 'cto-vision',
    name: 'CTO Vision',
    category: 'Community',
    role: 'Chief Technology Officer',
    tagline: 'Driving technical excellence',
    stats: '3.2k',
    tags: ['leadership', 'tech', 'executive'],
    type: 'solid',
    backgroundColor: '#0a0a0a',
    textColor: '#FFFFFF',
    accentColor: '#22d3ee',
    icons: ['python', 'java', 'git', 'github']
  },
  {
    id: 'vp-engineering',
    name: 'Engineering VP',
    category: 'Community',
    role: 'VP of Engineering',
    tagline: 'Scaling teams & products',
    stats: '2.8k',
    tags: ['leadership', 'engineering', 'scale'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
    textColor: '#FFFFFF',
    accentColor: '#fbbf24',
    icons: ['react', 'nodejs', 'git', 'github']
  },

  // Data & Analytics
  {
    id: 'data-analyst',
    name: 'Data Analyst',
    category: 'Community',
    role: 'Senior Data Analyst',
    tagline: 'Transforming data into insights',
    stats: '1.4k',
    tags: ['data', 'analytics', 'insights'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(90deg, #0ea5e9 0%, #06b6d4 100%)',
    textColor: '#FFFFFF',
    accentColor: '#fef3c7',
    icons: ['python', 'gemini', 'github']
  },
  {
    id: 'ml-engineer',
    name: 'Machine Learning',
    category: 'Community',
    role: 'ML Engineer',
    tagline: 'Building intelligent systems',
    stats: '1.7k',
    tags: ['ml', 'ai', 'data'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(135deg, #4c1d95 0%, #7c3aed 50%, #a855f7 100%)',
    textColor: '#FFFFFF',
    accentColor: '#fbbf24',
    icons: ['python', 'gemini', 'claude', 'copilot']
  },

  // Consulting & Strategy
  {
    id: 'management-consultant',
    name: 'Strategy Consultant',
    category: 'Community',
    role: 'Management Consultant',
    tagline: 'Solving complex business challenges',
    stats: '2.1k',
    tags: ['consulting', 'strategy', 'business'],
    type: 'solid',
    backgroundColor: '#1e40af',
    textColor: '#FFFFFF',
    accentColor: '#fbbf24',
    icons: ['linkedin', 'github']
  },
  {
    id: 'digital-transformation',
    name: 'Digital Leader',
    category: 'Community',
    role: 'Digital Transformation Lead',
    tagline: 'Modernizing businesses',
    stats: '1.9k',
    tags: ['transformation', 'digital', 'innovation'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(90deg, #dc2626 0%, #f97316 100%)',
    textColor: '#FFFFFF',
    accentColor: '#fef3c7',
    icons: ['react', 'nodejs', 'vercel']
  },

  // Specialized Tech Roles
  {
    id: 'cybersecurity-expert',
    name: 'Cybersecurity Pro',
    category: 'Community',
    role: 'Security Architect',
    tagline: 'Protecting digital assets',
    stats: '1.6k',
    tags: ['security', 'cyber', 'protection'],
    type: 'solid',
    backgroundColor: '#0a0a0a',
    textColor: '#22c55e',
    accentColor: '#ef4444',
    icons: ['python', 'git', 'github']
  },
  {
    id: 'cloud-architect',
    name: 'Cloud Native',
    category: 'Community',
    role: 'Solutions Architect',
    tagline: 'Designing scalable cloud systems',
    stats: '2.2k',
    tags: ['cloud', 'architecture', 'aws'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(135deg, #0ea5e9 0%, #06b6d4 50%, #14b8a6 100%)',
    textColor: '#FFFFFF',
    accentColor: '#fbbf24',
    icons: ['vercel', 'nodejs', 'git']
  },

  // Entrepreneurship
  {
    id: 'saas-founder',
    name: 'SaaS Founder',
    category: 'Community',
    role: 'Founder & CEO',
    tagline: 'Building products people love',
    stats: '3.5k',
    tags: ['startup', 'saas', 'founder'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(90deg, #6366f1 0%, #a855f7 100%)',
    textColor: '#FFFFFF',
    accentColor: '#fbbf24',
    icons: ['react', 'nextjs', 'vercel']
  },
  {
    id: 'solo-entrepreneur',
    name: 'Indie Maker',
    category: 'Community',
    role: 'Solo Entrepreneur',
    tagline: 'Shipping products independently',
    stats: '2.7k',
    tags: ['indie', 'maker', 'solo'],
    type: 'gradient',
    backgroundColor: 'linear-gradient(135deg, #f59e0b 0%, #f97316 50%, #ef4444 100%)',
    textColor: '#FFFFFF',
    accentColor: '#fef3c7',
    icons: ['react', 'nodejs', 'vercel', 'git']
  }
];

export const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'system', label: 'System' },
  { id: 'community', label: 'Community' }
];

export const DOMAINS = [
  { id: 'all', label: 'Tous les domaines' },
  { id: 'shapes', label: 'Formes' },
  { id: 'general', label: 'Général' },
  { id: 'business', label: 'Business' },
  { id: 'creative', label: 'Créatif' },
  { id: 'health', label: 'Santé' },
  { id: 'education', label: 'Éducation' },
  { id: 'tech', label: 'Tech' }
];
