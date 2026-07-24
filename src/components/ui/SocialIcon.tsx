import React, { memo } from 'react';

interface SocialIconProps {
  platform: 'linkedin' | 'twitter' | 'instagram' | 'facebook' | 'gmail';
  className?: string;
  size?: number;
}

export const SocialIcon = memo(({ platform, className = '', size = 24 }: SocialIconProps) => {
  const iconPaths: Record<string, string> = {
    linkedin: '/src/icons/linkedin(1).svg',
    twitter: '/src/icons/x_dark.svg',
    instagram: '/src/icons/instagram-icon.svg',
    facebook: '/src/icons/facebook-icon.svg',
    gmail: '/src/icons/gmail.svg',
  };

  const path = iconPaths[platform];
  
  if (!path) return null;

  return (
    <img
      src={path}
      alt={platform}
      className={className}
      style={{ width: size, height: size }}
    />
  );
});

SocialIcon.displayName = 'SocialIcon';

