import { Type, Heading1, Heading2, AlignLeft } from 'lucide-react';
import { useLanguage } from '../../../contexts/LanguageContext';
import { useBannerStore } from '../store/bannerStore';

interface TextElementStyle {
  fontSize: number;
  fontWeight: string;
  fontFamily: string;
  color: string;
}

type TextElementType = 'heading' | 'subheading' | 'body';

export function TextPanel() {
  const { t } = useLanguage();
  const { addElement } = useBannerStore();

  const handleAddText = (_type: TextElementType, text: string, style: TextElementStyle) => {
      addElement({
          type: 'text',
          content: text,
          style,
          x: 100,
          y: 100,
          width: 300,
          height: 60,
          rotation: 0,
          opacity: 1,
      });
  };

  const textOptions: Array<{
    id: TextElementType;
    label: string;
    icon: typeof Heading1;
    defaultText: string;
    style: TextElementStyle;
  }> = [
    {
      id: 'heading',
      label: t('banner.text.addHeading'),
      icon: Heading1,
      defaultText: t('banner.text.defaultHeading'),
      style: {
        fontSize: 48,
        fontWeight: 'bold',
        fontFamily: 'Inter',
        color: '#FFFFFF'
      }
    },
    {
      id: 'subheading',
      label: t('banner.text.addSubheading'),
      icon: Heading2,
      defaultText: t('banner.text.defaultSubheading'),
      style: {
        fontSize: 32,
        fontWeight: 'semibold',
        fontFamily: 'Inter',
        color: '#FFFFFF'
      }
    },
    {
      id: 'body',
      label: t('banner.text.addBody'),
      icon: AlignLeft,
      defaultText: t('banner.text.defaultBody'),
      style: {
        fontSize: 16,
        fontWeight: 'normal',
        fontFamily: 'Inter',
        color: '#FFFFFF'
      }
    }
  ];

  return (
    <div className="w-80 h-full bg-white dark:bg-neutral-900 border-r border-neutral-200 dark:border-neutral-800 flex flex-col overflow-y-auto z-20">
      <div className="p-4 border-b border-neutral-200 dark:border-neutral-800">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <Type className="w-5 h-5" />
          {t('banner.panel.text') || 'Texte'}
        </h2>
      </div>

      <div className="p-4 flex flex-col gap-3">
        {textOptions.map((option) => (
          <button
            key={option.id}
            onClick={() => handleAddText(option.id, option.defaultText, option.style)}
            className="flex items-center gap-3 p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-all hover:scale-[1.02] active:scale-[0.98] group text-left"
          >
            <div className="w-10 h-10 rounded-lg bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center group-hover:bg-white dark:group-hover:bg-neutral-700 transition-colors">
              <option.icon className="w-5 h-5 text-neutral-600 dark:text-neutral-400 group-hover:text-brand-500 transition-colors" />
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-sm text-neutral-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                {option.label}
              </h3>
            </div>
          </button>
        ))}
      </div>

      <div className="p-4 mt-auto">
        <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg text-xs text-blue-600 dark:text-blue-400">
          {t('banner.text.tip')}
        </div>
      </div>
    </div>
  );
}
