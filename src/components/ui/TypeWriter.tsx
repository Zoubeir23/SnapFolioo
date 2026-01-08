import React, { useEffect, useRef } from 'react';

interface TypeWriterProps {
  strings: string[];
  typeSpeed?: number;
  backSpeed?: number;
  loop?: boolean;
  showCursor?: boolean;
  cursorChar?: string;
  className?: string;
}

/**
 * TypeWriter component - Animated typing effect
 */
export function TypeWriter({
  strings,
  typeSpeed = 80,
  backSpeed = 20,
  loop = true,
  showCursor = true,
  cursorChar = '|',
  className = '',
}: TypeWriterProps) {
  const textRef = useRef<HTMLSpanElement>(null);
  const currentStringIndex = useRef(0);
  const currentCharIndex = useRef(0);
  const isDeleting = useRef(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (!textRef.current || strings.length === 0) return;

    const type = () => {
      const currentString = strings[currentStringIndex.current];
      
      if (!currentString) {
        if (loop && currentStringIndex.current >= strings.length - 1) {
          currentStringIndex.current = 0;
        } else {
          return;
        }
      }

      if (isDeleting.current) {
        if (currentCharIndex.current > 0) {
          currentCharIndex.current--;
          if (textRef.current) {
            textRef.current.textContent = currentString.substring(0, currentCharIndex.current);
          }
          timeoutRef.current = window.setTimeout(type, backSpeed);
        } else {
          isDeleting.current = false;
          currentStringIndex.current = (currentStringIndex.current + 1) % strings.length;
          timeoutRef.current = window.setTimeout(type, 500);
        }
      } else {
        if (currentCharIndex.current < currentString.length) {
          currentCharIndex.current++;
          if (textRef.current) {
            textRef.current.textContent = currentString.substring(0, currentCharIndex.current);
          }
          timeoutRef.current = window.setTimeout(type, typeSpeed);
        } else {
          timeoutRef.current = window.setTimeout(() => {
            isDeleting.current = true;
            type();
          }, 2000);
        }
      }
    };

    type();

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [strings, typeSpeed, backSpeed, loop]);

  return (
    <span className={className}>
      <span ref={textRef}></span>
      {showCursor && <span className="animate-pulse">{cursorChar}</span>}
    </span>
  );
}

