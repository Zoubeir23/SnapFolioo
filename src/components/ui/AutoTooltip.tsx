import React, { ReactNode, useRef, useState, useEffect, useCallback } from 'react';

export type TooltipPosition = 'top' | 'bottom' | 'left' | 'right';

interface AutoTooltipProps {
  children: ReactNode;
  content: ReactNode;
  preferredPosition?: TooltipPosition;
  offset?: number;
  disabled?: boolean;
  className?: string;
  tooltipClassName?: string;
}

export function AutoTooltip({
  children,
  content,
  preferredPosition = 'top',
  offset = 8,
  disabled = false,
  className = '',
  tooltipClassName = '',
}: AutoTooltipProps) {
  const targetRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [position, setPosition] = useState<TooltipPosition>(preferredPosition);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  // Définir des dimensions par défaut pour le calcul initial
  const DEFAULT_TOOLTIP_SIZE = {
    width: 120,
    height: 32,
  };

  const calculatePosition = useCallback(() => {
    if (!targetRef.current) return;

    const target = targetRef.current.getBoundingClientRect();
    const viewport = {
      width: window.innerWidth,
      height: window.innerHeight,
    };

    // Obtenir les dimensions réelles du tooltip si disponible, sinon utiliser les dimensions par défaut
    let tooltipWidth = DEFAULT_TOOLTIP_SIZE.width;
    let tooltipHeight = DEFAULT_TOOLTIP_SIZE.height;

    if (tooltipRef.current) {
      const tooltipRect = tooltipRef.current.getBoundingClientRect();
      if (tooltipRect.width > 0) tooltipWidth = tooltipRect.width;
      if (tooltipRect.height > 0) tooltipHeight = tooltipRect.height;
    }

    // Calculer l'espace disponible pour chaque position
    const spaces = {
      top: target.top,
      bottom: viewport.height - target.bottom,
      left: target.left,
      right: viewport.width - target.right,
    };

    // Déterminer la meilleure position
    let bestPosition: TooltipPosition = preferredPosition;

    // Vérifier si la position préférée a assez d'espace
    switch (preferredPosition) {
      case 'top':
        if (spaces.top < tooltipHeight + offset) {
          if (spaces.bottom > tooltipHeight + offset) {
            bestPosition = 'bottom';
          } else if (spaces.right > tooltipWidth + offset) {
            bestPosition = 'right';
          } else if (spaces.left > tooltipWidth + offset) {
            bestPosition = 'left';
          }
        }
        break;
      case 'bottom':
        if (spaces.bottom < tooltipHeight + offset) {
          if (spaces.top > tooltipHeight + offset) {
            bestPosition = 'top';
          } else if (spaces.right > tooltipWidth + offset) {
            bestPosition = 'right';
          } else if (spaces.left > tooltipWidth + offset) {
            bestPosition = 'left';
          }
        }
        break;
      case 'left':
        if (spaces.left < tooltipWidth + offset + 10) { // +10 pour marge de sécurité
          if (spaces.right > tooltipWidth + offset) {
            bestPosition = 'right';
          } else if (spaces.bottom > tooltipHeight + offset) {
            bestPosition = 'bottom';
          } else if (spaces.top > tooltipHeight + offset) {
            bestPosition = 'top';
          }
        }
        break;
      case 'right':
        // Pour la sidebar collapsed, vérifier plus strictement l'espace disponible
        if (spaces.right < tooltipWidth + offset + 10) { // +10 pour marge de sécurité
          // Prioriser left si disponible (pour sidebar collapsed)
          if (spaces.left > tooltipWidth + offset) {
            bestPosition = 'left';
          } else if (spaces.bottom > tooltipHeight + offset) {
            bestPosition = 'bottom';
          } else if (spaces.top > tooltipHeight + offset) {
            bestPosition = 'top';
          }
        }
        break;
    }

    // Calculer les coordonnées selon la position
    let x = 0;
    let y = 0;

    switch (bestPosition) {
      case 'top':
        x = target.left + target.width / 2;
        y = target.top - offset;
        // S'assurer que le tooltip ne dépasse pas les bords horizontaux
        x = Math.max(tooltipWidth / 2 + 8, Math.min(x, viewport.width - tooltipWidth / 2 - 8));
        break;
      case 'bottom':
        x = target.left + target.width / 2;
        y = target.bottom + offset;
        // S'assurer que le tooltip ne dépasse pas les bords horizontaux
        x = Math.max(tooltipWidth / 2 + 8, Math.min(x, viewport.width - tooltipWidth / 2 - 8));
        break;
      case 'left':
        x = target.left - offset;
        y = target.top + target.height / 2;
        // S'assurer que le tooltip ne dépasse pas les bords verticaux
        y = Math.max(tooltipHeight / 2 + 8, Math.min(y, viewport.height - tooltipHeight / 2 - 8));
        break;
      case 'right':
        x = target.right + offset;
        y = target.top + target.height / 2;
        // S'assurer que le tooltip ne dépasse pas les bords verticaux
        y = Math.max(tooltipHeight / 2 + 8, Math.min(y, viewport.height - tooltipHeight / 2 - 8));
        break;
    }

    setPosition(bestPosition);
    setCoords({ x, y });
  }, [preferredPosition, offset]);

  // Gérer l'affichage du tooltip
  useEffect(() => {
    if (!isHovered || !targetRef.current) {
      setIsVisible(false);
      return;
    }

    // Attendre un tick pour que le tooltip soit rendu
    const timeoutId = setTimeout(() => {
      if (!targetRef.current) return;
      setIsVisible(true);
      
      // Forcer un recalcul après le rendu
      requestAnimationFrame(() => {
        calculatePosition();
      });
    }, 50);

    return () => clearTimeout(timeoutId);
  }, [isHovered, calculatePosition]);

  // Recalculer la position quand visible ou quand le viewport change
  useEffect(() => {
    if (!isVisible || !targetRef.current) return;

    calculatePosition();

    // Écouter les changements de taille et scroll
    window.addEventListener('resize', calculatePosition);
    window.addEventListener('scroll', calculatePosition, true);

    return () => {
      window.removeEventListener('resize', calculatePosition);
      window.removeEventListener('scroll', calculatePosition, true);
    };
  }, [isVisible, calculatePosition]);

  // Recalculer après que le tooltip soit rendu pour avoir les vraies dimensions
  useEffect(() => {
    if (!isVisible || !tooltipRef.current) return;

    const observer = new ResizeObserver(() => {
      calculatePosition();
    });

    if (tooltipRef.current) {
      observer.observe(tooltipRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible, calculatePosition]);

  const getTransformForPosition = (pos: TooltipPosition): string => {
    switch (pos) {
      case 'top':
        return 'translate(-50%, -100%)';
      case 'bottom':
        return 'translate(-50%, 0)';
      case 'left':
        return 'translate(-100%, -50%)';
      case 'right':
        return 'translate(0, -50%)';
      default:
        return 'translate(-50%, -100%)';
    }
  };

  return (
    <div
      ref={targetRef}
      className={`relative inline-block ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
    >
      {children}
      {!disabled && isVisible && (
        <div
          ref={tooltipRef}
          style={{
            position: 'fixed',
            left: `${coords.x}px`,
            top: `${coords.y}px`,
            transform: getTransformForPosition(position),
            zIndex: 10001,
          }}
          className={`px-2.5 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-medium rounded-lg opacity-100 transition-opacity duration-150 pointer-events-none shadow-xl border border-neutral-700 dark:border-neutral-300 whitespace-nowrap ${tooltipClassName}`}
          role="tooltip"
        >
          {content}
        </div>
      )}
    </div>
  );
}
