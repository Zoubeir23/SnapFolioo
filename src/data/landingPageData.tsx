import {
  Briefcase,
  FileText,
  Image,
  Zap,
  Globe,
  Shield,
  Sparkles,
} from 'lucide-react';

export const features = [
  {
    icon: Briefcase,
    title: 'Portfolios Professionnels',
    description: 'Créez des portfolios modernes et élégants qui mettent en valeur vos projets et compétences.',
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: FileText,
    title: 'CVs Personnalisés',
    description: 'Générez des CVs professionnels avec plusieurs templates et exportez-les en PDF.',
    color: 'from-emerald-500 to-emerald-600'
  },
  {
    icon: Image,
    title: 'Bannières LinkedIn',
    description: 'Créez des bannières LinkedIn percutantes pour vous démarquer sur le réseau professionnel.',
    color: 'from-purple-500 to-purple-600'
  }
];

export const benefits = [
  { icon: Zap, text: 'Création rapide et intuitive' },
  { icon: Globe, text: 'Partagez votre portfolio en un clic' },
  { icon: Shield, text: 'Vos données sécurisées' },
  { icon: Sparkles, text: 'Templates modernes et professionnels' }
];
