import React, { useState, useEffect, useRef, RefObject, useCallback } from 'react';

export type TooltipPosition = 'top' | 'bottom' | 'left' | 'right';

interface UseAutoTooltipOptions {
  preferredPosition?: TooltipPosition;
  offset?: number;
  enabled?: boolean;
}

interface TooltipState {
  position: TooltipPosition;
  x: number;
  y: number;
  visible: boolean;
}

export function useAutoTooltip(
  targetRef: RefObject<HTMLElement>,
  options: UseAutoTooltipOptions = {}
) {
  const { preferredPosition = 'top', offset = 8, enabled = true } = options;
  const tooltipRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<TooltipState>({
    position: preferredPosition,
    x: 0,
    y: 0,
    visible: false,
  });

  const calculatePosition = useCallback((): TooltipState => {
    if (!targetRef.current || !tooltipRef.current) {
      return { position: preferredPosition, x: 0, y: 0, visible: false };
    }

    const target = targetRef.current.getBoundingClientRect();
    const tooltip = tooltipRef.current.getBoundingClientRect();
    const viewport = {
      width: window.innerWidth,
      height: window.innerHeight,
    };

    // Calculer l'espace disponible pour chaque position
    const spaces = {
      top: target.top,
      bottom: viewport.height - target.bottom,
      left: target.left,
      right: viewport.width - target.right,
    };

    const tooltipSizes = {
      width: tooltip.width || 150,
      height: tooltip.height || 32,
    };

    // Déterminer la meilleure position
    let bestPosition: TooltipPosition = preferredPosition;

    // Vérifier si la position préférée a assez d'espace
    switch (preferredPosition) {
      case 'top':
        if (spaces.top < tooltipSizes.height + offset) {
          if (spaces.bottom > tooltipSizes.height + offset) {
            bestPosition = 'bottom';
          } else if (spaces.right > tooltipSizes.width + offset) {
            bestPosition = 'right';
          } else if (spaces.left > tooltipSizes.width + offset) {
            bestPosition = 'left';
          }
        }
        break;
      case 'bottom':
        if (spaces.bottom < tooltipSizes.height + offset) {
          if (spaces.top > tooltipSizes.height + offset) {
            bestPosition = 'top';
          } else if (spaces.right > tooltipSizes.width + offset) {
            bestPosition = 'right';
          } else if (spaces.left > tooltipSizes.width + offset) {
            bestPosition = 'left';
          }
        }
        break;
      case 'left':
        if (spaces.left < tooltipSizes.width + offset) {
          if (spaces.right > tooltipSizes.width + offset) {
            bestPosition = 'right';
          } else if (spaces.bottom > tooltipSizes.height + offset) {
            bestPosition = 'bottom';
          } else if (spaces.top > tooltipSizes.height + offset) {
            bestPosition = 'top';
          }
        }
        break;
      case 'right':
        if (spaces.right < tooltipSizes.width + offset) {
          if (spaces.left > tooltipSizes.width + offset) {
            bestPosition = 'left';
          } else if (spaces.bottom > tooltipSizes.height + offset) {
            bestPosition = 'bottom';
          } else if (spaces.top > tooltipSizes.height + offset) {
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
        break;
      case 'bottom':
        x = target.left + target.width / 2;
        y = target.bottom + offset;
        break;
      case 'left':
        x = target.left - offset;
        y = target.top + target.height / 2;
        break;
      case 'right':
        x = target.right + offset;
        y = target.top + target.height / 2;
        break;
    }

    return {
      position: bestPosition,
      x,
      y,
      visible: true,
    };
  }, [preferredPosition, offset, targetRef]);

  const updatePosition = useCallback(() => {
    if (!enabled || !state.visible) return;
    const newState = calculatePosition();
    setState(newState);
  }, [enabled, state.visible, calculatePosition]);

  useEffect(() => {
    if (!enabled || !state.visible) return;

    // Recalculer après le rendu initial
    const timeoutId = setTimeout(updatePosition, 10);
    
    // Écouter les changements
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
    };
  }, [state.visible, enabled, updatePosition]);

  const setVisible = useCallback((visible: boolean) => {
    if (visible) {
      setState(prev => ({ ...prev, visible: true }));
      // Le calcul sera fait dans useEffect après le rendu
      requestAnimationFrame(() => {
        const newState = calculatePosition();
        setState(newState);
      });
    } else {
      setState(prev => ({ ...prev, visible: false }));
    }
  }, [calculatePosition]);

  return {
    tooltipRef,
    position: state.position,
    x: state.x,
    y: state.y,
    visible: state.visible,
    setVisible,
  };
}
