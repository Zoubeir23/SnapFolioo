import {
  Star,
  Lightning,
  Code,
  Palette,
  ChartBar,
  Rocket,
  Globe,
  DeviceMobile,
  Database,
  ShoppingCart,
  ChatCircle,
  Camera,
  Icon,
  IconProps,
} from '@phosphor-icons/react';

interface DynamicIconProps {
  iconName: string;
  size?: number | string;
  weight?: IconProps['weight'];
  className?: string;
}

// Map des icônes disponibles
const iconMap: Record<string, Icon> = {
  'ph-star': Star,
  'ph-lightning': Lightning,
  'ph-code': Code,
  'ph-palette': Palette,
  'ph-chart-bar': ChartBar,
  'ph-rocket': Rocket,
  'ph-globe': Globe,
  'ph-device-mobile': DeviceMobile,
  'ph-database': Database,
  'ph-shopping-cart': ShoppingCart,
  'ph-chat-circle': ChatCircle,
  'ph-camera': Camera,
};

export function DynamicIcon({ iconName, size = 24, weight = 'regular', className = '' }: DynamicIconProps) {
  const IconComponent = iconMap[iconName] || Star; // Par défaut: Star

  return <IconComponent size={size} weight={weight} className={className} />;
}
