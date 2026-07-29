import { describe, it, expect } from 'vitest';
import { escapeHtml, safeUrl } from './htmlEscape';

describe('escapeHtml', () => {
  it('echappe les caracteres HTML dangereux', () => {
    expect(escapeHtml('<script>alert(1)</script>')).toBe(
      '&lt;script&gt;alert(1)&lt;/script&gt;'
    );
  });

  it("echappe les guillemets pour empecher l'evasion d'attribut", () => {
    expect(escapeHtml('"><img src=x onerror=alert(1)>')).toBe(
      '&quot;&gt;&lt;img src=x onerror=alert(1)&gt;'
    );
  });

  it('echappe les apostrophes', () => {
    expect(escapeHtml("it's a test")).toBe('it&#039;s a test');
  });

  it('echappe les esperluettes', () => {
    expect(escapeHtml('Tom & Jerry')).toBe('Tom &amp; Jerry');
  });

  it('retourne une chaine vide pour undefined/null', () => {
    expect(escapeHtml(undefined)).toBe('');
    expect(escapeHtml(null)).toBe('');
  });

  it('laisse le texte normal inchange', () => {
    expect(escapeHtml('Développeur Full-Stack')).toBe('Développeur Full-Stack');
  });
});

describe('safeUrl', () => {
  it('accepte les URLs http', () => {
    expect(safeUrl('http://example.com/image.png')).toBe('http://example.com/image.png');
  });

  it('accepte les URLs https', () => {
    expect(safeUrl('https://example.com/image.png')).toBe('https://example.com/image.png');
  });

  it('accepte les URLs relatives', () => {
    expect(safeUrl('/images/photo.jpg')).toBe('/images/photo.jpg');
  });

  it('accepte les ancres', () => {
    expect(safeUrl('#')).toBe('#');
  });

  it('rejette le schema javascript:', () => {
    expect(safeUrl('javascript:alert(1)')).toBe('');
  });

  it('rejette le schema data:', () => {
    expect(safeUrl('data:text/html,<script>alert(1)</script>')).toBe('');
  });

  it('retourne une chaine vide pour undefined/null/vide', () => {
    expect(safeUrl(undefined)).toBe('');
    expect(safeUrl(null)).toBe('');
    expect(safeUrl('')).toBe('');
  });
});
