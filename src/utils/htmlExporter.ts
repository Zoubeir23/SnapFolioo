import { Portfolio } from '../lib/supabase';
import { escapeHtml, safeUrl } from './htmlEscape';

/**
 * Génère un HTML statique qui correspond EXACTEMENT à PortfolioPreview.tsx
 * Inclut tous les styles, la navigation mobile, le responsive complet, et le mode sombre
 */
export function generateStaticHTML(portfolio: Portfolio): string {
  const { hero_data, profile_data, services, skills, projects, experience, testimonials, blog_posts, style_config } = portfolio;

  // Convertir la couleur primaire en RGB pour les opacités
  const primaryColor = style_config.primary || '#6366f1';
  
  // Extraire les valeurs RGB de la couleur primaire
  const hexToRgb = (hex: string): string => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : '99, 102, 241';
  };
  
  const primaryRgb = hexToRgb(primaryColor);
  
  // Générer les polices Google Fonts
  const fontHead = style_config.fontHead || 'Manrope';
  const fontBody = style_config.fontBody || 'Manrope';
  const fontHeadEncoded = fontHead.replace(/\s+/g, '+');
  const fontBodyEncoded = fontBody.replace(/\s+/g, '+');

  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes">
  <meta name="description" content="${escapeHtml((profile_data.bio || '').substring(0, 160))}">
  <meta name="author" content="${escapeHtml(profile_data.name)}">
  <title>${escapeHtml(profile_data.name)} - ${escapeHtml(profile_data.role)}</title>

  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtml(profile_data.name)} - ${escapeHtml(profile_data.role)}">
  <meta property="og:description" content="${escapeHtml((profile_data.bio || '').substring(0, 160))}">
  ${profile_data.avatar ? `<meta property="og:image" content="${safeUrl(profile_data.avatar)}">` : ''}

  <!-- Twitter -->
  <meta property="twitter:card" content="summary_large_image">
  <meta property="twitter:title" content="${escapeHtml(profile_data.name)} - ${escapeHtml(profile_data.role)}">
  <meta property="twitter:description" content="${escapeHtml((profile_data.bio || '').substring(0, 160))}">

  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=${fontHeadEncoded}:wght@400;500;600;700;800&family=${fontBodyEncoded}:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">

  <!-- Icons -->
  <script src="https://unpkg.com/lucide@latest"></script>

  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    :root {
      --primary-color: ${primaryColor};
      --primary-rgb: ${primaryRgb};
      --radius: ${style_config.radius || '0.75rem'};
      --font-head: '${fontHead}', serif;
      --font-body: '${fontBody}', sans-serif;
    }

    html {
      scroll-behavior: smooth;
      font-size: 14px; /* Base pour très petits écrans */
    }

    /* Responsive font-size base */
    @media (min-width: 320px) {
      html {
        font-size: 15px;
      }
    }

    @media (min-width: 375px) {
      html {
        font-size: 16px;
      }
    }

    @media (min-width: 768px) {
      html {
        font-size: 16px;
      }
    }

    @media (min-width: 1024px) {
      html {
        font-size: 17px;
      }
    }

    @media (min-width: 1280px) {
      html {
        font-size: 18px;
      }
    }

    body {
      font-family: var(--font-body);
      line-height: 1.6;
      color: #1e293b;
      background: #ffffff;
      overflow-x: hidden;
      transition: background-color 0.3s, color 0.3s;
      width: 100%;
      max-width: 100vw;
      position: relative;
    }

    /* Prévenir le débordement horizontal */
    * {
      max-width: 100%;
    }

    img, video, iframe {
      max-width: 100%;
      height: auto;
    }

    /* Dark Mode */
    body.dark-mode {
      color: #f1f5f9;
      background: #0f172a;
    }

    body.dark-mode .section-bg-white {
      background: #0f172a;
    }

    body.dark-mode .section-bg-gray {
      background: #1e293b;
    }

    h1, h2, h3, h4, h5, h6 {
      font-family: var(--font-head);
      line-height: 1.2;
    }

    a {
      text-decoration: none;
      color: inherit;
    }

    img {
      max-width: 100%;
      height: auto;
      display: block;
    }

    /* Navigation */
    nav {
      position: sticky;
      top: 0;
      left: 0;
      right: 0;
      z-index: 50;
      transition: all 0.3s;
      background: rgba(255, 255, 255, 0.8);
      backdrop-filter: blur(12px);
      width: 100%;
      max-width: 100vw;
    }

    body.dark-mode nav {
      background: rgba(15, 23, 42, 0.8);
    }

    nav.scrolled {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(16px);
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
      border-bottom: 1px solid rgba(226, 232, 240, 0.5);
    }

    body.dark-mode nav.scrolled {
      background: rgba(15, 23, 42, 0.95);
      border-bottom: 1px solid rgba(51, 65, 85, 0.5);
    }

    nav.scrolled {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(16px);
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
      border-bottom: 1px solid rgba(226, 232, 240, 0.5);
    }

    .nav-container {
      width: 100%;
      padding: 0 0.75rem;
    }

    @media (min-width: 375px) {
      .nav-container {
        padding: 0 1rem;
      }
    }

    @media (min-width: 640px) {
      .nav-container {
        padding: 0 1.5rem;
      }
    }

    @media (min-width: 1024px) {
      .nav-container {
        padding: 0 2rem;
      }
    }

    .nav-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 3rem;
    }

    @media (min-width: 375px) {
      .nav-inner {
        height: 3.5rem;
      }
    }

    @media (min-width: 640px) {
      .nav-inner {
        height: 4rem;
      }
    }

    @media (min-width: 1024px) {
      .nav-inner {
        height: 5rem;
      }
    }

    .logo-link {
      display: flex;
      align-items: center;
      gap: 0.375rem;
      flex-shrink: 0;
      min-width: 0;
    }

    @media (min-width: 375px) {
      .logo-link {
        gap: 0.5rem;
      }
    }

    @media (min-width: 640px) {
      .logo-link {
        gap: 0.75rem;
      }
    }

    .logo-icon {
      width: 2rem;
      height: 2rem;
      border-radius: 0.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.3s;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
      flex-shrink: 0;
      background-color: var(--primary-color);
    }

    @media (min-width: 375px) {
      .logo-icon {
        width: 2.5rem;
        height: 2.5rem;
        border-radius: 0.75rem;
      }
    }

    @media (min-width: 640px) {
      .logo-icon {
        width: 3rem;
        height: 3rem;
      }
    }

    .logo-link:hover .logo-icon {
      transform: scale(1.1);
    }

    .logo-icon span {
      color: white;
      font-weight: bold;
      font-size: 0.875rem;
    }

    @media (min-width: 375px) {
      .logo-icon span {
        font-size: 1rem;
      }
    }

    @media (min-width: 640px) {
      .logo-icon span {
        font-size: 1.125rem;
      }
    }

    .logo-text {
      font-weight: bold;
      font-size: 0.875rem;
      transition: color 0.3s;
      color: #0f172a;
      font-family: var(--font-head);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    body.dark-mode .logo-text {
      color: #ffffff;
    }

    @media (min-width: 375px) {
      .logo-text {
        font-size: 1rem;
      }
    }

    @media (min-width: 640px) {
      .logo-text {
        font-size: 1.125rem;
      }
    }

    @media (min-width: 768px) {
      .logo-text {
        font-size: 1.25rem;
      }
    }

    /* Desktop Navigation */
    .nav-desktop {
      display: none;
      align-items: center;
      gap: 0.5rem;
    }

    @media (min-width: 768px) {
      .nav-desktop {
        display: flex;
        gap: 1rem;
        flex-wrap: wrap;
      }
    }

    @media (min-width: 1024px) {
      .nav-desktop {
        gap: 1.5rem;
        flex-wrap: nowrap;
      }
    }

    @media (min-width: 1280px) {
      .nav-desktop {
        gap: 2rem;
      }
    }

    .nav-link {
      font-size: 0.6875rem;
      font-weight: 500;
      transition: color 0.3s;
      position: relative;
      white-space: nowrap;
      color: #475569;
      padding: 0.25rem 0;
    }

    @media (min-width: 768px) {
      .nav-link {
        font-size: 0.75rem;
      }
    }

    @media (min-width: 1024px) {
      .nav-link {
        font-size: 0.875rem;
      }
    }

    @media (min-width: 1280px) {
      .nav-link {
        font-size: 0.9375rem;
      }
    }

    .nav-link:hover {
      color: #0f172a;
    }

    body.dark-mode .nav-link {
      color: #cbd5e1;
    }

    body.dark-mode .nav-link:hover {
      color: #ffffff;
    }

    .nav-link::after {
      content: '';
      position: absolute;
      bottom: -0.25rem;
      left: 0;
      width: 0;
      height: 2px;
      transition: width 0.3s;
      background-color: var(--primary-color);
    }

    .nav-link:hover::after {
      width: 100%;
    }

    .nav-cta {
      padding: 0.375rem 0.625rem;
      border-radius: var(--radius);
      font-weight: 600;
      font-size: 0.6875rem;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
      transition: all 0.2s;
      white-space: nowrap;
      background-color: var(--primary-color);
      color: white;
    }

    @media (min-width: 320px) {
      .nav-cta {
        padding: 0.5rem 0.75rem;
        font-size: 0.75rem;
      }
    }

    @media (min-width: 375px) {
      .nav-cta {
        padding: 0.5rem 1rem;
      }
    }

    @media (min-width: 640px) {
      .nav-cta {
        padding: 0.625rem 1.25rem;
      }
    }

    @media (min-width: 768px) {
      .nav-cta {
        font-size: 0.8125rem;
      }
    }

    @media (min-width: 1024px) {
      .nav-cta {
        padding: 0.5rem 1.5rem;
        font-size: 0.875rem;
      }
    }

    @media (min-width: 1280px) {
      .nav-cta {
        padding: 0.625rem 2rem;
        font-size: 0.9375rem;
      }
    }

    .nav-cta:hover {
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
      transform: translateY(-2px);
    }

    .nav-cta-short {
      display: inline;
    }

    @media (min-width: 1024px) {
      .nav-cta-short {
        display: none;
      }
    }

    .nav-cta-long {
      display: none;
    }

    @media (min-width: 1024px) {
      .nav-cta-long {
        display: inline;
      }
    }

    /* Theme Toggle */
    .theme-toggle {
      display: flex;
      align-items: center;
      gap: 0.25rem;
      background: #e2e8f0;
      border-radius: 9999px;
      padding: 0.25rem;
    }

    body.dark-mode .theme-toggle {
      background: #475569;
    }

    .theme-btn {
      padding: 0.375rem;
      border-radius: 50%;
      transition: all 0.3s;
      border: none;
      background: transparent;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #64748b;
    }

    body.dark-mode .theme-btn {
      color: #94a3b8;
    }

    .theme-btn:hover {
      color: #0f172a;
    }

    body.dark-mode .theme-btn:hover {
      color: #ffffff;
    }

    #theme-light.active {
      background: #f59e0b;
      color: white;
    }

    #theme-dark.active {
      background: #6366f1;
      color: white;
    }

    /* Mobile Menu Button */
    .mobile-menu-btn {
      display: flex;
      padding: 0.5rem;
      transition: color 0.3s;
      flex-shrink: 0;
      background: none;
      border: none;
      cursor: pointer;
      color: #475569;
    }

    @media (min-width: 768px) {
      .mobile-menu-btn {
        display: none;
      }
    }

    /* Mobile Menu */
    .mobile-menu {
      display: none;
      padding: 1rem 0;
      background: white;
      border-top: 1px solid #e2e8f0;
    }

    .mobile-menu.open {
      display: block;
    }

    .mobile-menu-link {
      display: block;
      padding: 0.5rem 0.75rem;
      font-weight: 500;
      font-size: 1rem;
      transition: all 0.3s;
      border-radius: 0.5rem;
      color: #475569;
      margin: 0 0.75rem 0.25rem;
    }

    .mobile-menu-link:hover {
      background: #f1f5f9;
      color: #0f172a;
    }

    body.dark-mode .mobile-menu {
      background: #0f172a;
      border-top: 1px solid #334155;
    }

    body.dark-mode .mobile-menu-link {
      color: #cbd5e1;
    }

    body.dark-mode .mobile-menu-link:hover {
      background: #1e293b;
      color: #ffffff;
    }

    .mobile-menu-cta {
      display: block;
      width: calc(100% - 1rem);
      margin: 0.5rem 0.5rem 0;
      padding: 0.625rem 1rem;
      font-weight: 600;
      text-align: center;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
      color: white;
      border-radius: var(--radius);
      background-color: var(--primary-color);
      font-size: 0.875rem;
    }

    @media (min-width: 320px) {
      .mobile-menu-cta {
        width: calc(100% - 1.5rem);
        margin: 0.5rem 0.75rem 0;
        padding: 0.75rem 1.25rem;
        font-size: 0.9375rem;
      }
    }

    @media (min-width: 375px) {
      .mobile-menu-cta {
        padding: 0.75rem 1.5rem;
        font-size: 1rem;
      }
    }

    /* Animations */
    @keyframes pulse-slow {
      0%, 100% {
        opacity: 0.3;
      }
      50% {
        opacity: 0.2;
      }
    }

    @keyframes bounce {
      0%, 100% {
        transform: translateY(0);
      }
      50% {
        transform: translateY(-10px);
      }
    }

    .animate-pulse-slow {
      animation: pulse-slow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }

    .animate-bounce {
      animation: bounce 2s infinite;
    }

    /* Hero Section */
    .hero {
      position: relative;
      min-height: 60vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.5rem 0.75rem;
      overflow: hidden;
      width: 100%;
      max-width: 100vw;
    }

    @media (min-width: 320px) {
      .hero {
        min-height: 65vh;
        padding: 2rem 1rem;
      }
    }

    @media (min-width: 375px) {
      .hero {
        min-height: 70vh;
        padding: 2rem 1.5rem;
      }
    }

    @media (min-width: 640px) {
      .hero {
        min-height: 75vh;
        padding: 2rem 2rem;
      }
    }

    @media (min-width: 768px) {
      .hero {
        min-height: 80vh;
        padding: 2.5rem 2.5rem;
      }
    }

    @media (min-width: 1024px) {
      .hero {
        min-height: 85vh;
        padding: 3rem 3rem;
      }
    }

    @media (min-width: 1280px) {
      .hero {
        padding: 4rem 4rem;
      }
    }

    @media (min-width: 1536px) {
      .hero {
        padding: 5rem 5rem;
      }
    }

    .hero-bg {
      position: absolute;
      inset: 0;
      background-size: cover;
      background-position: center;
      opacity: 0.2;
      transform: scale(1.05);
    }

    .hero-gradient {
      position: absolute;
      inset: 0;
      background: linear-gradient(to bottom right, #0f172a, #1e293b, #0f172a);
    }

    /* Effets de particules animées */
    .hero-particles {
      position: absolute;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
    }

    .hero-particle-1 {
      position: absolute;
      top: 25%;
      left: 25%;
      width: 18rem;
      height: 18rem;
      border-radius: 50%;
      filter: blur(3rem);
      opacity: 0.3;
      animation: pulse-slow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }

    .hero-particle-2 {
      position: absolute;
      bottom: 25%;
      right: 25%;
      width: 24rem;
      height: 24rem;
      border-radius: 50%;
      filter: blur(3rem);
      opacity: 0.2;
      animation: pulse-slow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }

    .hero-content {
      position: relative;
      z-index: 10;
      width: 100%;
      text-align: center;
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      padding: 0 1rem;
    }

    @media (min-width: 375px) {
      .hero-content {
        gap: 2rem;
        padding: 0 1.5rem;
      }
    }

    @media (min-width: 640px) {
      .hero-content {
        gap: 2.5rem;
        padding: 0 1.5rem;
      }
    }

    .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.375rem;
      padding: 0.375rem 0.75rem;
      border-radius: 9999px;
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(12px);
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
      font-size: 0.75rem;
      font-weight: 500;
      color: #e5e7eb;
    }

    @media (min-width: 375px) {
      .hero-badge {
        font-size: 0.875rem;
        gap: 0.5rem;
        padding: 0.375rem 0.75rem;
      }
    }

    .hero h1 {
      font-weight: 800;
      letter-spacing: -0.025em;
      color: white;
      text-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
      line-height: 1.1;
      padding: 0 0.5rem;
      margin: 0 auto;
      max-width: 100%;
      word-break: break-word;
      overflow-wrap: break-word;
      font-family: var(--font-head);
      font-size: 1.5rem;
    }

    @media (min-width: 320px) {
      .hero h1 {
        font-size: 1.75rem;
      }
    }

    @media (min-width: 375px) {
      .hero h1 {
        font-size: 2.25rem;
        max-width: 32rem;
      }
    }

    @media (min-width: 480px) {
      .hero h1 {
        font-size: 2.5rem;
        max-width: 36rem;
      }
    }

    @media (min-width: 640px) {
      .hero h1 {
        font-size: 3rem;
        max-width: 42rem;
      }
    }

    @media (min-width: 768px) {
      .hero h1 {
        font-size: 3.75rem;
        max-width: 48rem;
      }
    }

    @media (min-width: 1024px) {
      .hero h1 {
        font-size: 4.5rem;
        max-width: 64rem;
      }
    }

    @media (min-width: 1280px) {
      .hero h1 {
        font-size: 5rem;
        max-width: 72rem;
      }
    }

    @media (min-width: 1536px) {
      .hero h1 {
        font-size: 5.5rem;
        max-width: 80rem;
      }
    }

    .hero p {
      color: #d1d5db;
      font-weight: 400;
      margin: 0 auto;
      padding: 0 0.5rem;
      line-height: 1.6;
      max-width: 100%;
      word-break: break-word;
      overflow-wrap: break-word;
      font-size: 0.875rem;
    }

    @media (min-width: 320px) {
      .hero p {
        font-size: 0.9375rem;
      }
    }

    @media (min-width: 375px) {
      .hero p {
        font-size: 1.125rem;
        max-width: 36rem;
      }
    }

    @media (min-width: 480px) {
      .hero p {
        font-size: 1.1875rem;
        max-width: 40rem;
      }
    }

    @media (min-width: 640px) {
      .hero p {
        font-size: 1.25rem;
        max-width: 48rem;
      }
    }

    @media (min-width: 768px) {
      .hero p {
        font-size: 1.5rem;
        max-width: 56rem;
      }
    }

    @media (min-width: 1024px) {
      .hero p {
        font-size: 1.875rem;
        max-width: 64rem;
      }
    }

    @media (min-width: 1280px) {
      .hero p {
        font-size: 2rem;
        max-width: 72rem;
      }
    }

    .hero-buttons {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      justify-content: center;
      margin: 0 auto;
      width: 100%;
      max-width: 32rem;
      padding: 1rem 1rem 0;
    }

    @media (min-width: 640px) {
      .hero-buttons {
        flex-direction: row;
        gap: 0.75rem;
        padding: 1rem 1rem 0;
      }
    }

    /* Scroll Indicator */
    .scroll-indicator {
      position: absolute;
      bottom: 2rem;
      left: 50%;
      transform: translateX(-50%);
      display: none;
    }

    @media (min-width: 640px) {
      .scroll-indicator {
        display: block;
      }
    }

    .scroll-mouse {
      width: 1.5rem;
      height: 2.5rem;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-radius: 9999px;
      display: flex;
      justify-content: center;
      padding-top: 0.5rem;
    }

    .scroll-dot {
      width: 0.375rem;
      height: 0.75rem;
      background: rgba(255, 255, 255, 0.5);
      border-radius: 9999px;
      animation: bounce 2s infinite;
    }

    .btn-primary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.375rem;
      padding: 0.625rem 1.25rem;
      background-color: var(--primary-color);
      color: white;
      font-weight: 600;
      border-radius: var(--radius);
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06), 0 0 20px rgba(59, 130, 246, 0.3);
      transition: all 0.3s;
      font-size: 0.75rem;
      width: 100%;
      white-space: nowrap;
    }

    .btn-primary i {
      transition: transform 0.3s;
      flex-shrink: 0;
    }

    .btn-primary:hover i {
      transform: translateX(4px);
    }

    @media (min-width: 320px) {
      .btn-primary {
        padding: 0.75rem 1.5rem;
        font-size: 0.8125rem;
        gap: 0.5rem;
      }
    }

    @media (min-width: 375px) {
      .btn-primary {
        font-size: 0.875rem;
        padding: 0.875rem 1.75rem;
      }
    }

    @media (min-width: 480px) {
      .btn-primary {
        font-size: 0.9375rem;
        padding: 1rem 2rem;
      }
    }

    @media (min-width: 640px) {
      .btn-primary {
        width: auto;
        font-size: 1rem;
      }
    }

    @media (min-width: 768px) {
      .btn-primary {
        padding: 1.125rem 2.5rem;
        font-size: 1.125rem;
      }
    }

    .btn-primary:hover {
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
      transform: scale(1.02);
    }

    .btn-secondary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.375rem;
      padding: 0.625rem 1.25rem;
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.1);
      color: white;
      font-weight: 600;
      border-radius: var(--radius);
      backdrop-filter: blur(12px);
      transition: all 0.3s;
      font-size: 0.75rem;
      width: 100%;
      white-space: nowrap;
    }

    @media (min-width: 320px) {
      .btn-secondary {
        padding: 0.75rem 1.5rem;
        font-size: 0.8125rem;
        gap: 0.5rem;
      }
    }

    @media (min-width: 375px) {
      .btn-secondary {
        font-size: 0.875rem;
        padding: 0.875rem 1.75rem;
      }
    }

    @media (min-width: 480px) {
      .btn-secondary {
        font-size: 0.9375rem;
        padding: 1rem 2rem;
      }
    }

    @media (min-width: 640px) {
      .btn-secondary {
        width: auto;
        font-size: 1rem;
      }
    }

    @media (min-width: 768px) {
      .btn-secondary {
        padding: 1.125rem 2.5rem;
        font-size: 1.125rem;
      }
    }

    .btn-secondary:hover {
      background: rgba(255, 255, 255, 0.2);
    }

    /* Sections communes */
    .section {
      padding: 1.5rem 1rem;
      overflow: hidden;
    }

    @media (min-width: 375px) {
      .section {
        padding: 2rem 1.5rem;
      }
    }

    @media (min-width: 640px) {
      .section {
        padding: 3rem 2rem;
      }
    }

    @media (min-width: 768px) {
      .section {
        padding: 4rem 2rem;
      }
    }

    @media (min-width: 1024px) {
      .section {
        padding: 5rem 3rem;
      }
    }

    .section-bg-white {
      background: white;
    }

    .section-bg-gray {
      background: linear-gradient(to bottom, #f8fafc, #ffffff);
    }

    body.dark-mode .section-bg-gray {
      background: linear-gradient(to bottom, #1e293b, #0f172a);
    }

    .container {
      width: 100%;
      max-width: 72rem;
      margin: 0 auto;
      padding: 0 0.75rem;
    }

    @media (min-width: 320px) {
      .container {
        padding: 0 1rem;
      }
    }

    @media (min-width: 640px) {
      .container {
        padding: 0 1.5rem;
      }
    }

    @media (min-width: 1024px) {
      .container {
        padding: 0 2rem;
      }
    }

    @media (min-width: 1280px) {
      .container {
        max-width: 80rem;
        padding: 0 3rem;
      }
    }

    @media (min-width: 1536px) {
      .container {
        max-width: 90rem;
        padding: 0 4rem;
      }
    }

    .section-header {
      text-align: center;
      margin-bottom: 3rem;
    }

    @media (min-width: 640px) {
      .section-header {
        margin-bottom: 4rem;
      }
    }

    .section-header h2 {
      font-size: 1.25rem;
      font-weight: bold;
      color: #0f172a;
      margin-bottom: 0.5rem;
      font-family: var(--font-head);
      word-break: break-word;
      overflow-wrap: break-word;
      padding: 0 0.5rem;
    }

    body.dark-mode .section-header h2 {
      color: #ffffff;
    }

    body.dark-mode .section-header p {
      color: #94a3b8;
    }

    @media (min-width: 320px) {
      .section-header h2 {
        font-size: 1.375rem;
      }
    }

    @media (min-width: 375px) {
      .section-header h2 {
        font-size: 1.875rem;
        padding: 0;
      }
    }

    @media (min-width: 640px) {
      .section-header h2 {
        font-size: 2.25rem;
      }
    }

    @media (min-width: 768px) {
      .section-header h2 {
        font-size: 2.5rem;
      }
    }

    @media (min-width: 1024px) {
      .section-header h2 {
        font-size: 3rem;
      }
    }

    .section-header p {
      color: #64748b;
      max-width: 36rem;
      margin: 0 auto;
      font-size: 0.75rem;
      padding: 0 0.5rem;
      word-break: break-word;
      overflow-wrap: break-word;
    }

    @media (min-width: 320px) {
      .section-header p {
        font-size: 0.8125rem;
      }
    }

    @media (min-width: 375px) {
      .section-header p {
        font-size: 0.875rem;
        padding: 0;
      }
    }

    @media (min-width: 640px) {
      .section-header p {
        font-size: 1rem;
      }
    }

    @media (min-width: 1024px) {
      .section-header p {
        font-size: 1.125rem;
      }
    }

    /* Services Grid */
    .services-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    @media (min-width: 640px) {
      .services-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 2rem;
      }
    }

    @media (min-width: 1024px) {
      .services-grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }

    .service-card {
      background: white;
      padding: 1rem;
      border-radius: var(--radius);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      border: 1px solid #f1f5f9;
      transition: all 0.5s;
      width: 100%;
      position: relative;
      overflow: hidden;
    }

    .service-card:hover {
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
      transform: translateY(-4px);
    }

    @media (min-width: 320px) {
      .service-card {
        padding: 1.25rem;
      }
    }

    @media (min-width: 375px) {
      .service-card {
        padding: 1.5rem;
      }
    }

    body.dark-mode .service-card {
      background: #1e293b;
      border-color: #334155;
    }

    body.dark-mode .service-card h3 {
      color: #ffffff;
    }

    body.dark-mode .service-card p {
      color: #94a3b8;
    }

    @media (min-width: 640px) {
      .service-card {
        padding: 2rem;
      }
    }

    .service-card:hover {
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
      transform: translateY(-4px);
    }

    .service-icon {
      width: 2.5rem;
      height: 2.5rem;
      border-radius: calc(var(--radius) * 0.7);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.25rem;
      color: var(--primary-color);
      background: rgba(var(--primary-rgb, 99, 102, 241), 0.15);
      margin-bottom: 0.75rem;
      flex-shrink: 0;
    }

    .service-icon i {
      width: 1.25rem;
      height: 1.25rem;
    }

    @media (min-width: 320px) {
      .service-icon {
        width: 2.75rem;
        height: 2.75rem;
        font-size: 1.375rem;
        margin-bottom: 0.875rem;
      }
    }

    @media (min-width: 375px) {
      .service-icon {
        width: 3rem;
        height: 3rem;
        font-size: 1.5rem;
        margin-bottom: 1rem;
      }
    }

    @media (min-width: 640px) {
      .service-icon {
        width: 3.5rem;
        height: 3.5rem;
        font-size: 1.75rem;
        margin-bottom: 1.25rem;
      }
    }

    .service-card h3 {
      font-size: 1rem;
      font-weight: bold;
      margin-bottom: 0.5rem;
      color: #0f172a;
      font-family: var(--font-head);
      word-break: break-word;
      overflow-wrap: break-word;
    }

    @media (min-width: 320px) {
      .service-card h3 {
        font-size: 1.125rem;
      }
    }

    @media (min-width: 375px) {
      .service-card h3 {
        font-size: 1.25rem;
      }
    }

    @media (min-width: 640px) {
      .service-card h3 {
        font-size: 1.375rem;
      }
    }

    @media (min-width: 1024px) {
      .service-card h3 {
        font-size: 1.5rem;
      }
    }

    .service-card p {
      color: #64748b;
      line-height: 1.6;
      font-size: 0.875rem;
      word-break: break-word;
      overflow-wrap: break-word;
    }

    @media (min-width: 375px) {
      .service-card p {
        font-size: 0.9375rem;
      }
    }

    @media (min-width: 640px) {
      .service-card p {
        font-size: 1rem;
      }
    }

    /* Skills */
    .skills {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 0.5rem;
      padding-top: 1rem;
    }

    @media (min-width: 375px) {
      .skills {
        gap: 0.75rem;
        padding-top: 1rem;
      }
    }

    @media (min-width: 640px) {
      .skills {
        gap: 1rem;
        padding-top: 1.5rem;
      }
    }

    .skill-tag {
      padding: 0.375rem 0.75rem;
      background: white;
      border: 2px solid rgba(var(--primary-rgb, 99, 102, 241), 0.3);
      border-radius: 0.375rem;
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--primary-color);
      white-space: nowrap;
      background: rgba(var(--primary-rgb, 99, 102, 241), 0.1);
      transition: all 0.3s;
      cursor: default;
    }

    .skill-tag:hover {
      transform: scale(1.05);
    }

    body.dark-mode .skill-tag {
      background: rgba(var(--primary-rgb, 99, 102, 241), 0.1);
      border-color: rgba(var(--primary-rgb, 99, 102, 241), 0.3);
      color: var(--primary-color);
    }

    @media (min-width: 320px) {
      .skill-tag {
        padding: 0.5rem 1rem;
        font-size: 0.8125rem;
      }
    }

    @media (min-width: 375px) {
      .skill-tag {
        font-size: 0.875rem;
      }
    }

    @media (min-width: 640px) {
      .skill-tag {
        padding: 0.625rem 1.25rem;
        font-size: 0.9375rem;
      }
    }

    /* Projects Grid */
    .projects-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 1rem;
      width: 100%;
    }

    @media (min-width: 320px) {
      .projects-grid {
        gap: 1.25rem;
      }
    }

    @media (min-width: 480px) {
      .projects-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 1.5rem;
      }
    }

    @media (min-width: 640px) {
      .projects-grid {
        gap: 2rem;
      }
    }

    @media (min-width: 1024px) {
      .projects-grid {
        grid-template-columns: repeat(3, 1fr);
        gap: 2.5rem;
      }
    }

    @media (min-width: 1280px) {
      .projects-grid {
        gap: 3rem;
      }
    }

    .project-card {
      cursor: pointer;
    }

    .project-image {
      position: relative;
      aspect-ratio: 4/3;
      border-radius: var(--radius);
      overflow: hidden;
      margin-bottom: 1rem;
      background: linear-gradient(to bottom right, #f1f5f9, #e2e8f0);
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
    }

    body.dark-mode .project-image {
      background: linear-gradient(to bottom right, #1e293b, #334155);
    }

    .project-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s;
    }

    .project-card:hover .project-image img {
      transform: scale(1.05);
    }

    .project-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(0, 0, 0, 0.9), rgba(0, 0, 0, 0.5), transparent);
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      padding: 1rem;
      opacity: 0;
      transition: opacity 0.5s;
    }

    .project-card:hover .project-overlay {
      opacity: 1;
    }

    .project-overlay h3 {
      color: white;
      font-weight: bold;
      margin-bottom: 0.25rem;
      font-size: 1rem;
    }

    .project-overlay p {
      color: rgba(255, 255, 255, 0.8);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      font-weight: 600;
      font-size: 0.75rem;
    }

    .project-overlay span {
      padding: 0.75rem 1.5rem;
      background: white;
      color: black;
      font-weight: bold;
      border-radius: 9999px;
      font-size: 0.875rem;
    }

    .project-card h3 {
      font-size: 1rem;
      font-weight: bold;
      color: #0f172a;
      transition: opacity 0.3s;
      font-family: var(--font-head);
      word-break: break-word;
      overflow-wrap: break-word;
    }

    @media (min-width: 320px) {
      .project-card h3 {
        font-size: 1.125rem;
      }
    }

    @media (min-width: 375px) {
      .project-card h3 {
        font-size: 1.25rem;
      }
    }

    @media (min-width: 640px) {
      .project-card h3 {
        font-size: 1.375rem;
      }
    }

    @media (min-width: 1024px) {
      .project-card h3 {
        font-size: 1.5rem;
      }
    }

    body.dark-mode .project-card h3 {
      color: #ffffff;
    }

    body.dark-mode .project-category {
      color: #94a3b8;
    }

    .project-card:hover h3 {
      opacity: 0.7;
    }

    .project-category {
      font-size: 0.75rem;
      color: #64748b;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      font-weight: 500;
      margin-top: 0.25rem;
      word-break: break-word;
      overflow-wrap: break-word;
    }

    @media (min-width: 320px) {
      .project-category {
        font-size: 0.8125rem;
      }
    }

    @media (min-width: 375px) {
      .project-category {
        font-size: 0.875rem;
      }
    }

    @media (min-width: 640px) {
      .project-category {
        font-size: 0.9375rem;
      }
    }

    /* About Section */
    .about-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1rem;
      width: 100%;
    }

    @media (min-width: 320px) {
      .about-content {
        gap: 1.25rem;
      }
    }

    @media (min-width: 375px) {
      .about-content {
        gap: 1.5rem;
      }
    }

    @media (min-width: 640px) {
      .about-content {
        gap: 2rem;
      }
    }

    @media (min-width: 768px) {
      .about-content {
        gap: 2.5rem;
      }
    }

    @media (min-width: 1024px) {
      .about-content {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 3rem;
        align-items: start;
      }
    }

    @media (min-width: 1280px) {
      .about-content {
        gap: 4rem;
      }
    }

    .about-avatar {
      position: relative;
      width: 100%;
      max-width: 200px;
      margin: 0 auto;
    }

    /* Gradient blur derrière l'avatar */
    .about-avatar::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(to bottom right, rgba(59, 130, 246, 0.2), rgba(147, 51, 234, 0.2));
      filter: blur(2rem);
      z-index: -1;
      border-radius: var(--radius);
    }

    @media (min-width: 640px) {
      .about-avatar::before {
        filter: blur(3rem);
      }
    }

    @media (min-width: 320px) {
      .about-avatar {
        max-width: 220px;
      }
    }

    @media (min-width: 375px) {
      .about-avatar {
        max-width: 280px;
      }
    }

    @media (min-width: 480px) {
      .about-avatar {
        max-width: 320px;
      }
    }

    @media (min-width: 640px) {
      .about-avatar {
        max-width: 384px;
      }
    }

    @media (min-width: 768px) {
      .about-avatar {
        max-width: 448px;
      }
    }

    @media (min-width: 1024px) {
      .about-avatar {
        max-width: 100%;
        margin: 0;
      }
    }

    .about-avatar img {
      width: 100%;
      height: auto;
      border-radius: var(--radius);
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
      object-fit: cover;
    }

    .about-text {
      width: 100%;
      max-width: 100%;
      text-align: center;
    }

    @media (min-width: 1024px) {
      .about-text {
        text-align: left;
      }
    }

    .role-badge {
      display: inline-block;
      padding: 0.25rem 0.75rem;
      border-radius: 9999px;
      font-weight: 600;
      font-size: 0.625rem;
      margin-bottom: 0.5rem;
      background: rgba(var(--primary-rgb, 99, 102, 241), 0.15);
      color: var(--primary-color);
    }

    @media (min-width: 375px) {
      .role-badge {
        font-size: 0.75rem;
        padding: 0.375rem 0.875rem;
      }
    }

    @media (min-width: 640px) {
      .role-badge {
        font-size: 0.875rem;
        padding: 0.5rem 1rem;
      }
    }

    .about-text h2 {
      font-size: 1.125rem;
      font-weight: bold;
      color: #0f172a;
      line-height: 1.2;
      margin-bottom: 0.5rem;
      word-break: break-word;
      overflow-wrap: break-word;
      font-family: var(--font-head);
    }

    body.dark-mode .about-text h2 {
      color: #ffffff;
    }

    body.dark-mode .about-text p {
      color: #94a3b8;
    }

    @media (min-width: 375px) {
      .about-text h2 {
        font-size: 1.25rem;
      }
    }

    @media (min-width: 640px) {
      .about-text h2 {
        font-size: 1.5rem;
      }
    }

    @media (min-width: 768px) {
      .about-text h2 {
        font-size: 1.875rem;
      }
    }

    @media (min-width: 1024px) {
      .about-text h2 {
        font-size: 2.25rem;
      }
    }

    .about-text p {
      color: #64748b;
      line-height: 1.6;
      font-size: 0.75rem;
      word-break: break-word;
      overflow-wrap: break-word;
    }

    @media (min-width: 375px) {
      .about-text p {
        font-size: 0.875rem;
      }
    }

    @media (min-width: 640px) {
      .about-text p {
        font-size: 1rem;
      }
    }

    @media (min-width: 768px) {
      .about-text p {
        font-size: 1.125rem;
      }
    }

    /* Experience Timeline */
    .timeline {
      position: relative;
      padding: 2rem 0;
    }

    .timeline::before {
      content: '';
      position: absolute;
      left: 1.25rem;
      top: 0;
      bottom: 0;
      width: 2px;
      background: linear-gradient(to bottom, transparent, rgba(var(--primary-rgb, 99, 102, 241), 0.3), transparent);
    }

    @media (min-width: 640px) {
      .timeline::before {
        left: 2.5rem;
      }
    }

    @media (max-width: 768px) {
      .timeline::before {
        left: 1.25rem;
      }
    }

    .timeline-item {
      position: relative;
      display: flex;
      align-items: center;
      margin-bottom: 2rem;
    }

    .timeline-item::before {
      content: '';
      position: absolute;
      left: 0;
      width: 2px;
      height: 100%;
      background: rgba(var(--primary-rgb, 99, 102, 241), 0.3);
    }

    .timeline-marker {
      position: relative;
      z-index: 10;
      width: 2.5rem;
      height: 2.5rem;
      border-radius: 50%;
      border: 2px solid white;
      background: var(--primary-color);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      transition: all 0.3s;
    }

    body.dark-mode .timeline-marker {
      border-color: #0f172a;
    }

    @media (max-width: 768px) {
      .timeline-marker {
        width: 2rem;
        height: 2rem;
      }
    }

    .timeline-item:hover .timeline-marker {
      transform: scale(1.1);
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    }

    .timeline-content {
      flex: 1;
      margin-left: 1rem;
      padding: 1rem;
      background: white;
      border-radius: var(--radius);
      border: 1px solid #f1f5f9;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
      width: 100%;
      transition: all 0.3s;
    }

    .timeline-content:hover {
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
    }

    @media (min-width: 320px) {
      .timeline-content {
        margin-left: 1.25rem;
        padding: 1.25rem;
      }
    }

    @media (min-width: 375px) {
      .timeline-content {
        margin-left: 1.5rem;
        padding: 1.5rem;
      }
    }

    @media (min-width: 640px) {
      .timeline-content {
        margin-left: 2rem;
      }
    }

    @media (min-width: 768px) {
      .timeline-content {
        margin-left: 2.5rem;
      }
    }

    body.dark-mode .timeline-content {
      background: #1e293b;
      border-color: #334155;
    }

    body.dark-mode .timeline-content h3 {
      color: #ffffff;
    }

    body.dark-mode .timeline-company {
      color: #cbd5e1;
    }

    body.dark-mode .timeline-description {
      color: #94a3b8;
    }

    .timeline-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.5rem;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .timeline-content h3 {
      font-weight: bold;
      color: #0f172a;
      font-family: var(--font-head);
      font-size: 0.875rem;
      word-break: break-word;
      overflow-wrap: break-word;
    }

    @media (min-width: 320px) {
      .timeline-content h3 {
        font-size: 1rem;
      }
    }

    @media (min-width: 375px) {
      .timeline-content h3 {
        font-size: 1.125rem;
      }
    }

    @media (min-width: 640px) {
      .timeline-content h3 {
        font-size: 1.25rem;
      }
    }

    @media (min-width: 1024px) {
      .timeline-content h3 {
        font-size: 1.375rem;
      }
    }

    .timeline-date {
      font-size: 0.625rem;
      font-family: monospace;
      padding: 0.25rem 0.5rem;
      border-radius: 0.25rem;
      color: var(--primary-color);
      background: rgba(var(--primary-rgb, 99, 102, 241), 0.15);
      white-space: nowrap;
      flex-shrink: 0;
    }

    @media (min-width: 320px) {
      .timeline-date {
        font-size: 0.6875rem;
      }
    }

    @media (min-width: 375px) {
      .timeline-date {
        font-size: 0.75rem;
      }
    }

    @media (min-width: 640px) {
      .timeline-date {
        font-size: 0.8125rem;
      }
    }

    .timeline-company {
      font-size: 0.75rem;
      font-weight: 600;
      color: #334155;
      margin-bottom: 0.5rem;
      word-break: break-word;
      overflow-wrap: break-word;
    }

    @media (min-width: 320px) {
      .timeline-company {
        font-size: 0.8125rem;
      }
    }

    @media (min-width: 375px) {
      .timeline-company {
        font-size: 0.875rem;
      }
    }

    @media (min-width: 640px) {
      .timeline-company {
        font-size: 0.9375rem;
      }
    }

    .timeline-description {
      font-size: 0.75rem;
      color: #64748b;
      word-break: break-word;
      overflow-wrap: break-word;
    }

    @media (min-width: 320px) {
      .timeline-description {
        font-size: 0.8125rem;
      }
    }

    @media (min-width: 375px) {
      .timeline-description {
        font-size: 0.875rem;
      }
    }

    @media (min-width: 640px) {
      .timeline-description {
        font-size: 0.9375rem;
      }
    }

    /* Testimonials */
    .testimonials-section {
      background: linear-gradient(to bottom right, #0f172a, #1e293b, #0f172a);
      color: white;
      position: relative;
      overflow: hidden;
    }

    .testimonials-section::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 30% 50%, rgba(120, 119, 198, 0.1) 0%, transparent 50%);
      pointer-events: none;
    }

    .testimonials-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 1rem;
      width: 100%;
    }

    @media (min-width: 320px) {
      .testimonials-grid {
        gap: 1.25rem;
      }
    }

    @media (min-width: 480px) {
      .testimonials-grid {
        gap: 1.5rem;
      }
    }

    @media (min-width: 640px) {
      .testimonials-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 2rem;
      }
    }

    @media (min-width: 1024px) {
      .testimonials-grid {
        gap: 2.5rem;
      }
    }

    .testimonial-card {
      background: rgba(255, 255, 255, 0.05);
      padding: 1rem;
      border-radius: var(--radius);
      backdrop-filter: blur(24px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      position: relative;
      width: 100%;
      transition: all 0.3s;
    }

    .testimonial-card:hover {
      background: rgba(255, 255, 255, 0.1);
    }

    .testimonial-quote-icon {
      position: absolute;
      top: 1rem;
      right: 1rem;
      width: 2rem;
      height: 2rem;
      color: rgba(255, 255, 255, 0.1);
      flex-shrink: 0;
    }

    @media (min-width: 640px) {
      .testimonial-quote-icon {
        width: 2.5rem;
        height: 2.5rem;
      }
    }

    @media (min-width: 768px) {
      .testimonial-quote-icon {
        width: 3rem;
        height: 3rem;
      }
    }

    @media (min-width: 320px) {
      .testimonial-card {
        padding: 1.25rem;
      }
    }

    @media (min-width: 375px) {
      .testimonial-card {
        padding: 1.5rem;
      }
    }

    @media (min-width: 640px) {
      .testimonial-card {
        padding: 2rem;
      }
    }

    .testimonial-quote {
      position: absolute;
      top: 1.5rem;
      right: 1.5rem;
      font-size: 2.5rem;
      color: rgba(255, 255, 255, 0.2);
    }

    .testimonial-text {
      font-size: 0.875rem;
      color: #cbd5e1;
      font-style: italic;
      margin-bottom: 1rem;
      word-break: break-word;
      overflow-wrap: break-word;
      line-height: 1.6;
    }

    @media (min-width: 320px) {
      .testimonial-text {
        font-size: 0.9375rem;
        margin-bottom: 1.25rem;
      }
    }

    @media (min-width: 375px) {
      .testimonial-text {
        font-size: 1rem;
        margin-bottom: 1.5rem;
      }
    }

    @media (min-width: 640px) {
      .testimonial-text {
        font-size: 1.125rem;
      }
    }

    @media (min-width: 1024px) {
      .testimonial-text {
        font-size: 1.25rem;
      }
    }

    .testimonial-author {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .testimonial-avatar {
      width: 2.5rem;
      height: 2.5rem;
      border-radius: 50%;
      border: 2px solid rgba(255, 255, 255, 0.2);
      flex-shrink: 0;
    }

    @media (min-width: 320px) {
      .testimonial-avatar {
        width: 2.75rem;
        height: 2.75rem;
      }
    }

    @media (min-width: 375px) {
      .testimonial-avatar {
        width: 3rem;
        height: 3rem;
      }
    }

    @media (min-width: 640px) {
      .testimonial-avatar {
        width: 3.5rem;
        height: 3.5rem;
      }
    }

    .testimonial-author h4 {
      font-weight: bold;
      color: white;
      font-family: var(--font-head);
      font-size: 0.875rem;
      word-break: break-word;
      overflow-wrap: break-word;
    }

    @media (min-width: 320px) {
      .testimonial-author h4 {
        font-size: 0.9375rem;
      }
    }

    @media (min-width: 375px) {
      .testimonial-author h4 {
        font-size: 1rem;
      }
    }

    @media (min-width: 640px) {
      .testimonial-author h4 {
        font-size: 1.125rem;
      }
    }

    .testimonial-author p {
      font-size: 0.75rem;
      color: #94a3b8;
      word-break: break-word;
      overflow-wrap: break-word;
    }

    @media (min-width: 320px) {
      .testimonial-author p {
        font-size: 0.8125rem;
      }
    }

    @media (min-width: 375px) {
      .testimonial-author p {
        font-size: 0.875rem;
      }
    }

    @media (min-width: 640px) {
      .testimonial-author p {
        font-size: 0.9375rem;
      }
    }

    /* Blog */
    .blog-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 2rem;
    }

    @media (min-width: 640px) {
      .blog-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    .blog-card {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      padding: 1.5rem;
      border-radius: var(--radius);
      transition: all 0.3s;
      border: 2px solid #e2e8f0;
      cursor: pointer;
      background: white;
    }

    .blog-card:hover {
      border-color: #cbd5e1;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
    }

    body.dark-mode .blog-card {
      background: #1e293b;
      border-color: #334155;
    }

    body.dark-mode .blog-card:hover {
      border-color: #475569;
    }

    .blog-date {
      font-size: 0.75rem;
      font-weight: bold;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--primary-color);
    }

    .blog-card h3 {
      font-size: 1rem;
      font-weight: bold;
      color: #0f172a;
      font-family: var(--font-head);
      word-break: break-word;
      overflow-wrap: break-word;
      margin-bottom: 0.5rem;
    }

    @media (min-width: 320px) {
      .blog-card h3 {
        font-size: 1.125rem;
      }
    }

    @media (min-width: 375px) {
      .blog-card h3 {
        font-size: 1.25rem;
      }
    }

    @media (min-width: 640px) {
      .blog-card h3 {
        font-size: 1.375rem;
      }
    }

    @media (min-width: 768px) {
      .blog-card h3 {
        font-size: 1.5rem;
      }
    }

    @media (min-width: 1024px) {
      .blog-card h3 {
        font-size: 1.625rem;
      }
    }

    body.dark-mode .blog-card {
      background: #1e293b;
      border-color: #334155;
    }

    body.dark-mode .blog-card:hover {
      background: #334155;
    }

    body.dark-mode .blog-card h3 {
      color: #ffffff;
    }

    body.dark-mode .blog-card p {
      color: #94a3b8;
    }

    .blog-card p {
      color: #64748b;
      font-size: 0.75rem;
      word-break: break-word;
      overflow-wrap: break-word;
      line-height: 1.6;
    }

    @media (min-width: 320px) {
      .blog-card p {
        font-size: 0.8125rem;
      }
    }

    @media (min-width: 375px) {
      .blog-card p {
        font-size: 0.875rem;
      }
    }

    @media (min-width: 640px) {
      .blog-card p {
        font-size: 0.9375rem;
      }
    }

    @media (min-width: 768px) {
      .blog-card p {
        font-size: 1rem;
      }
    }

    .blog-link {
      font-size: 0.75rem;
      font-weight: bold;
      margin-top: 0.5rem;
      display: inline-flex;
      align-items: center;
      gap: 0.375rem;
      word-break: break-word;
      overflow-wrap: break-word;
    }

    .blog-card:hover .blog-link i {
      transform: translateX(4px);
    }

    @media (min-width: 320px) {
      .blog-link {
        font-size: 0.8125rem;
      }
    }

    @media (min-width: 375px) {
      .blog-link {
        font-size: 0.875rem;
      }
    }

    @media (min-width: 640px) {
      .blog-link {
        font-size: 0.9375rem;
      }
    }

    @media (min-width: 768px) {
      .blog-link {
        font-size: 1rem;
      }
    }

    /* Footer */
    footer {
      background: linear-gradient(to bottom right, #f8fafc, #ffffff);
      padding: 2rem 0.75rem 1.5rem;
      border-top: 1px solid #e2e8f0;
      width: 100%;
      max-width: 100vw;
      overflow-x: hidden;
    }

    body.dark-mode footer {
      background: linear-gradient(to bottom right, #1e293b, #0f172a);
      border-top-color: #334155;
    }

    @media (min-width: 320px) {
      footer {
        padding: 2.5rem 1rem 2rem;
      }
    }

    @media (min-width: 375px) {
      footer {
        padding: 3rem 1.5rem 2.5rem;
      }
    }

    @media (min-width: 640px) {
      footer {
        padding: 4rem 2rem 3rem;
      }
    }

    @media (min-width: 768px) {
      footer {
        padding: 5rem 2.5rem 3.5rem;
      }
    }

    @media (min-width: 1024px) {
      footer {
        padding: 6rem 3rem 4rem;
      }
    }

    .footer-content {
      display: grid;
      grid-template-columns: 1fr;
      gap: 2rem;
      margin-bottom: 2rem;
      width: 100%;
    }

    @media (min-width: 320px) {
      .footer-content {
        gap: 2.5rem;
        margin-bottom: 2.5rem;
      }
    }

    @media (min-width: 480px) {
      .footer-content {
        gap: 3rem;
        margin-bottom: 3rem;
      }
    }

    @media (min-width: 768px) {
      .footer-content {
        grid-template-columns: repeat(2, 1fr);
        gap: 3rem;
        margin-bottom: 4rem;
      }
    }

    @media (min-width: 1024px) {
      .footer-content {
        gap: 4rem;
      }
    }

    .footer-contact h2 {
      font-size: 1.25rem;
      font-weight: bold;
      color: #0f172a;
      margin-bottom: 1rem;
      font-family: var(--font-head);
      word-break: break-word;
      overflow-wrap: break-word;
    }

    body.dark-mode footer {
      background: #1e293b;
      border-top-color: #334155;
    }

    body.dark-mode .footer-contact h2 {
      color: #ffffff;
    }

    body.dark-mode .footer-contact p {
      color: #94a3b8;
    }

    body.dark-mode .contact-link {
      color: #cbd5e1;
    }

    body.dark-mode .contact-form {
      background: #1e293b;
      border-color: #334155;
    }

    body.dark-mode .contact-form h3 {
      color: #ffffff;
    }

    body.dark-mode input,
    body.dark-mode textarea {
      background: rgba(30, 41, 59, 0.5);
      border-color: #475569;
      color: #f1f5f9;
    }

    body.dark-mode input::placeholder,
    body.dark-mode textarea::placeholder {
      color: #64748b;
    }

    body.dark-mode input:focus,
    body.dark-mode textarea:focus {
      border-color: var(--primary-color);
    }

    @media (min-width: 320px) {
      .footer-contact h2 {
        font-size: 1.375rem;
        margin-bottom: 1.25rem;
      }
    }

    @media (min-width: 375px) {
      .footer-contact h2 {
        font-size: 1.5rem;
        margin-bottom: 1.5rem;
      }
    }

    @media (min-width: 640px) {
      .footer-contact h2 {
        font-size: 2rem;
      }
    }

    @media (min-width: 768px) {
      .footer-contact h2 {
        font-size: 2.5rem;
      }
    }

    @media (min-width: 1024px) {
      .footer-contact h2 {
        font-size: 3rem;
      }
    }

    .footer-contact p {
      font-size: 0.875rem;
      color: #64748b;
      margin-bottom: 1.5rem;
      word-break: break-word;
      overflow-wrap: break-word;
    }

    @media (min-width: 320px) {
      .footer-contact p {
        font-size: 0.9375rem;
        margin-bottom: 1.75rem;
      }
    }

    @media (min-width: 375px) {
      .footer-contact p {
        font-size: 1rem;
        margin-bottom: 2rem;
      }
    }

    @media (min-width: 640px) {
      .footer-contact p {
        font-size: 1.125rem;
      }
    }

    @media (min-width: 1024px) {
      .footer-contact p {
        font-size: 1.25rem;
      }
    }

    .contact-info {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      margin-bottom: 1.5rem;
    }

    .contact-link {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.625rem;
      border-radius: 0.5rem;
      background: white;
      border: 1px solid #e2e8f0;
      transition: all 0.3s;
      word-break: break-word;
      overflow-wrap: break-word;
      text-decoration: none;
    }

    @media (min-width: 320px) {
      .contact-link {
        gap: 0.625rem;
        padding: 0.75rem;
      }
    }

    @media (min-width: 375px) {
      .contact-link {
        gap: 0.75rem;
        padding: 0.875rem 1rem;
        border-radius: 0.625rem;
      }
    }

    @media (min-width: 640px) {
      .contact-link {
        gap: 1rem;
        padding: 1rem 1.25rem;
        border-radius: 0.75rem;
      }
    }

    body.dark-mode .contact-link {
      background: #1e293b;
      border-color: #334155;
    }

    .contact-link-icon {
      width: 1.5rem;
      height: 1.5rem;
      border-radius: 0.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      background: rgba(var(--primary-rgb, 99, 102, 241), 0.15);
      color: var(--primary-color);
    }

    @media (min-width: 320px) {
      .contact-link-icon {
        width: 2.25rem;
        height: 2.25rem;
      }
    }

    @media (min-width: 375px) {
      .contact-link-icon {
        width: 2.5rem;
        height: 2.5rem;
        border-radius: 0.625rem;
      }
    }

    @media (min-width: 640px) {
      .contact-link-icon {
        width: 3rem;
        height: 3rem;
        border-radius: 0.75rem;
      }
    }

    .contact-link-content {
      min-width: 0;
      flex: 1;
    }

    .contact-link-label {
      font-size: 0.5rem;
      color: #64748b;
      margin-bottom: 0.125rem;
    }

    body.dark-mode .contact-link-label {
      color: #94a3b8;
    }

    @media (min-width: 320px) {
      .contact-link-label {
        font-size: 0.625rem;
      }
    }

    @media (min-width: 375px) {
      .contact-link-label {
        font-size: 0.6875rem;
      }
    }

    @media (min-width: 640px) {
      .contact-link-label {
        font-size: 0.75rem;
      }
    }

    .contact-link-value {
      font-size: 0.5625rem;
      font-weight: 600;
      color: #0f172a;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    body.dark-mode .contact-link-value {
      color: #ffffff;
    }

    @media (min-width: 320px) {
      .contact-link-value {
        font-size: 0.625rem;
      }
    }

    @media (min-width: 375px) {
      .contact-link-value {
        font-size: 0.6875rem;
      }
    }

    @media (min-width: 640px) {
      .contact-link-value {
        font-size: 0.75rem;
      }
    }

    @media (min-width: 768px) {
      .contact-link-value {
        font-size: 0.875rem;
      }
    }

    .contact-link:hover {
      border-color: #cbd5e1;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    }

    body.dark-mode .contact-link:hover {
      border-color: #475569;
    }

    @media (min-width: 320px) {
      .contact-link {
        gap: 0.625rem;
        font-size: 0.9375rem;
      }
    }

    @media (min-width: 375px) {
      .contact-link {
        gap: 0.75rem;
        font-size: 1rem;
      }
    }

    @media (min-width: 640px) {
      .contact-link {
        font-size: 1.125rem;
      }
    }

    .contact-link:hover {
      opacity: 0.7;
    }

    .social-links {
      display: flex;
      gap: 1rem;
      margin-top: 1.5rem;
    }

    .social-link {
      width: 2.25rem;
      height: 2.25rem;
      border-radius: 0.5rem;
      background: white;
      border: 1px solid #e2e8f0;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s;
      flex-shrink: 0;
      text-decoration: none;
      color: #475569;
    }

    body.dark-mode .social-link {
      background: #1e293b;
      border-color: #334155;
      color: #94a3b8;
    }

    @media (min-width: 320px) {
      .social-link {
        width: 2.5rem;
        height: 2.5rem;
      }
    }

    @media (min-width: 375px) {
      .social-link {
        width: 2.75rem;
        height: 2.75rem;
        border-radius: 0.625rem;
      }
    }

    @media (min-width: 640px) {
      .social-link {
        width: 3rem;
        height: 3rem;
        border-radius: 0.75rem;
      }
    }

    .social-link:hover {
      border-color: #cbd5e1;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
      background: #f8fafc;
      color: #0f172a;
    }

    body.dark-mode .social-link:hover {
      border-color: #475569;
      background: #334155;
      color: #ffffff;
    }

    .social-link i {
      width: 1.125rem;
      height: 1.125rem;
    }

    @media (min-width: 375px) {
      .social-link i {
        width: 1.25rem;
        height: 1.25rem;
      }
    }

    @media (min-width: 640px) {
      .social-link i {
        width: 1.5rem;
        height: 1.5rem;
      }
    }

    .contact-form {
      background: white;
      padding: 1rem;
      border-radius: 1rem;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      border: 1px solid #f1f5f9;
      width: 100%;
    }

    .contact-form-title {
      font-family: var(--font-head);
      font-weight: bold;
      color: #0f172a;
      font-size: 1rem;
      margin-bottom: 1rem;
    }

    @media (min-width: 320px) {
      .contact-form {
        padding: 1.25rem;
      }
    }

    @media (min-width: 375px) {
      .contact-form {
        padding: 1.5rem;
      }
    }

    @media (min-width: 640px) {
      .contact-form {
        padding: 2rem;
      }
    }

    @media (min-width: 1024px) {
      .contact-form {
        padding: 2.5rem;
      }
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr;
      gap: 0.75rem;
      margin-bottom: 0.75rem;
    }

    @media (min-width: 320px) {
      .form-row {
        gap: 1rem;
        margin-bottom: 1rem;
      }
    }

    @media (min-width: 480px) {
      .form-row {
        gap: 1.25rem;
      }
    }

    @media (min-width: 640px) {
      .form-row {
        grid-template-columns: repeat(2, 1fr);
        gap: 1rem;
      }
    }

    .form-group {
      margin-bottom: 1rem;
    }

    input, textarea {
      width: 100%;
      padding: 0.625rem 0.875rem;
      background: #f8fafc;
      border: 2px solid #e2e8f0;
      border-radius: 0.5rem;
      font-family: inherit;
      font-size: 0.875rem;
      outline: none;
      transition: border-color 0.3s;
      box-sizing: border-box;
      color: #0f172a;
    }

    input::placeholder,
    textarea::placeholder {
      color: #94a3b8;
    }

    @media (min-width: 320px) {
      input, textarea {
        padding: 0.75rem 1rem;
        font-size: 0.9375rem;
      }
    }

    @media (min-width: 375px) {
      input, textarea {
        font-size: 1rem;
      }
    }

    @media (min-width: 640px) {
      input, textarea {
        padding: 0.875rem 1.125rem;
      }
    }

    input:focus, textarea:focus {
      border-color: #3b82f6;
    }

    textarea {
      resize: vertical;
      min-height: 100px;
    }

    .submit-btn {
      width: 100%;
      padding: 0.75rem 1rem;
      font-size: 0.875rem;
      background: var(--primary-color);
      color: white;
      font-weight: bold;
      border: none;
      border-radius: 0.5rem;
      cursor: pointer;
      transition: opacity 0.3s;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    }

    @media (min-width: 320px) {
      .submit-btn {
        padding: 0.875rem 1.25rem;
        font-size: 0.9375rem;
      }
    }

    @media (min-width: 375px) {
      .submit-btn {
        padding: 1rem 1.5rem;
        font-size: 1rem;
      }
    }

    @media (min-width: 640px) {
      .submit-btn {
        padding: 1.125rem 2rem;
        font-size: 1.125rem;
      }
    }

    .submit-btn:hover {
      opacity: 0.9;
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
      transform: translateY(-2px);
    }

    .footer-bottom {
      text-align: center;
      color: #94a3b8;
      font-size: 0.75rem;
      padding-top: 1.5rem;
      border-top: 1px solid #e2e8f0;
      word-break: break-word;
      overflow-wrap: break-word;
    }

    body.dark-mode .footer-bottom {
      border-top-color: #334155;
      color: #64748b;
    }

    @media (min-width: 320px) {
      .footer-bottom {
        font-size: 0.8125rem;
      }
    }

    @media (min-width: 375px) {
      .footer-bottom {
        font-size: 0.875rem;
      }
    }

    @media (min-width: 640px) {
      .footer-bottom {
        font-size: 0.9375rem;
      }
    }
  </style>
</head>
<body>
  <!-- Navigation -->
  <nav id="main-nav">
    <div class="nav-container">
      <div class="nav-inner">
        <a href="#" class="logo-link">
          <div class="logo-icon">
            <span>${escapeHtml(profile_data.name.charAt(0).toUpperCase())}</span>
          </div>
          <span class="logo-text">${escapeHtml(profile_data.name.split(' ')[0])}</span>
        </a>

        <!-- Desktop Navigation -->
        <div class="nav-desktop">
          <a href="#about" class="nav-link">À propos</a>
          <a href="#services" class="nav-link">Services</a>
          <a href="#projects" class="nav-link">Portfolio</a>
          <a href="#experience" class="nav-link">Expérience</a>
          <a href="#contact" class="nav-link">Contact</a>
          <a href="#contact" class="nav-cta">
            <span class="nav-cta-short">Contact</span>
            <span class="nav-cta-long">Travaillons ensemble</span>
          </a>
          <!-- Theme Toggle -->
          <div class="theme-toggle">
            <button id="theme-light" class="theme-btn" aria-label="Mode clair" title="Mode clair">
              <i data-lucide="sun" style="width: 16px; height: 16px;"></i>
            </button>
            <button id="theme-dark" class="theme-btn" aria-label="Mode sombre" title="Mode sombre">
              <i data-lucide="moon" style="width: 16px; height: 16px;"></i>
            </button>
          </div>
        </div>

        <!-- Mobile Menu Button -->
        <button class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Menu">
          <i data-lucide="menu" id="menu-icon"></i>
        </button>
      </div>

      <!-- Mobile Menu -->
      <div class="mobile-menu" id="mobile-menu">
        <a href="#about" class="mobile-menu-link">À propos</a>
        <a href="#services" class="mobile-menu-link">Services</a>
        <a href="#projects" class="mobile-menu-link">Portfolio</a>
        <a href="#experience" class="mobile-menu-link">Expérience</a>
        <a href="#contact" class="mobile-menu-link">Contact</a>
        <a href="#contact" class="mobile-menu-cta">Travaillons ensemble</a>
      </div>
    </div>
  </nav>

  <!-- Hero Section -->
  <section class="hero">
    ${hero_data.bgImage ? `
    <div class="hero-bg" style="background-image: url('${safeUrl(hero_data.bgImage)}');"></div>
    <div class="hero-gradient" style="background: linear-gradient(to bottom right, rgba(15, 23, 42, 0.95), rgba(30, 41, 59, 0.9), rgba(15, 23, 42, 0.95));"></div>
    ` : `
    <div class="hero-gradient" style="background: linear-gradient(to bottom right, #0f172a, #1e293b, #0f172a);"></div>
    `}
    <!-- Effets de particules animées -->
    <div class="hero-particles">
      <div class="hero-particle-1" style="background-color: var(--primary-color);"></div>
      <div class="hero-particle-2" style="background-color: var(--primary-color);"></div>
    </div>
    <div class="hero-content">
      <div class="hero-badge">
        <i data-lucide="sparkles" style="width: 16px; height: 16px;"></i>
        <span>Bienvenue sur mon portfolio</span>
      </div>
      <h1>${escapeHtml(hero_data.title || 'Votre Titre')}</h1>
      <p>${escapeHtml(hero_data.subtitle || 'Votre sous-titre')}</p>
      <div class="hero-buttons">
        <a href="#projects" class="btn-primary">
          <span>${escapeHtml(hero_data.ctaPrimary || 'Explorer mon portfolio')}</span>
          <i data-lucide="arrow-right" style="width: 18px; height: 18px;"></i>
        </a>
        ${hero_data.ctaSecondary ? `
        <a href="#contact" class="btn-secondary">
          <span>${escapeHtml(hero_data.ctaSecondary)}</span>
        </a>
        ` : ''}
      </div>
      <!-- Scroll Indicator -->
      <div class="scroll-indicator">
        <div class="scroll-mouse">
          <div class="scroll-dot"></div>
        </div>
      </div>
    </div>
  </section>

  <!-- About Section -->
  <section id="about" class="section section-bg-white">
    <div class="container">
      <div class="about-content">
        <div class="about-avatar">
          <img src="${safeUrl(profile_data.avatar) || 'https://via.placeholder.com/400'}" alt="${escapeHtml(profile_data.name)}" style="border-radius: var(--radius); box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1); object-fit: cover;">
        </div>
        <div class="about-text">
          <div class="role-badge">${escapeHtml(profile_data.role || 'Votre Rôle')}</div>
          <h2>Bonjour, je suis ${escapeHtml(profile_data.name.split(' ')[0])}</h2>
          <p>${escapeHtml(profile_data.bio || 'Votre bio')}</p>
          ${skills.length > 0 ? `
          <div class="skills">
            ${skills.slice(0, 6).map(skill => `<span class="skill-tag">${escapeHtml(skill)}</span>`).join('')}
          </div>
          ` : ''}
        </div>
      </div>
    </div>
  </section>

  <!-- Services Section -->
  <section id="services" class="section section-bg-gray">
    <div class="container">
      <div class="section-header">
        <h2>Mes Services</h2>
        <p>Des solutions sur-mesure pour répondre à vos besoins</p>
      </div>
      <div class="services-grid">
        ${services.map(service => `
        <div class="service-card">
          <div class="service-icon">
            <i data-lucide="${escapeHtml(service.icon || 'zap')}"></i>
          </div>
          <h3>${escapeHtml(service.title || 'Service')}</h3>
          <p>${escapeHtml(service.desc || 'Description du service')}</p>
        </div>
        `).join('')}
      </div>
    </div>
  </section>

  <!-- Projects Section -->
  <section id="projects" class="section section-bg-white">
    <div class="container">
      <div style="display: flex; flex-direction: column; justify-content: space-between; align-items: flex-start; margin-bottom: 2rem; gap: 1rem;">
        <div>
          <h2 style="font-family: var(--font-head); font-weight: bold; color: #0f172a; font-size: 1.5rem; margin-bottom: 0.5rem;">Portfolio</h2>
          <p style="color: #64748b; font-size: 0.875rem;">Découvrez mes dernières réalisations</p>
        </div>
        <a href="#projects" style="display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.5rem 1rem; border-radius: 0.5rem; font-weight: 600; font-size: 0.875rem; color: var(--primary-color); transition: gap 0.3s;">
          Voir tout
          <i data-lucide="arrow-right" style="width: 16px; height: 16px;"></i>
        </a>
      </div>
      <div class="projects-grid">
        ${projects.map(project => `
        <div class="project-card">
          <div class="project-image">
            <img src="${safeUrl(project.img) || 'https://via.placeholder.com/600'}" alt="${escapeHtml(project.title || 'Projet')}" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s;">
            <div class="project-overlay">
              <h3>${escapeHtml(project.title || 'Projet')}</h3>
              <p>${escapeHtml(project.category || 'Catégorie')}</p>
            </div>
          </div>
        </div>
        `).join('')}
      </div>
    </div>
  </section>

  ${experience.length > 0 ? `
  <!-- Experience Section -->
  <section id="experience" class="section section-bg-gray">
    <div class="container">
      <div class="section-header">
        <h2>Mon Parcours</h2>
      </div>
      <div class="timeline">
        ${experience.map(exp => `
        <div class="timeline-item">
          <div class="timeline-marker" style="background-color: var(--primary-color);">
          </div>
          <div class="timeline-content">
            <div class="timeline-header">
              <h3>${escapeHtml(exp.role || 'Rôle')}</h3>
              <span class="timeline-date">${escapeHtml(exp.date || 'Date')}</span>
            </div>
            <p class="timeline-company">${escapeHtml(exp.company || 'Entreprise')}</p>
            <p class="timeline-description">${escapeHtml(exp.desc || 'Description')}</p>
          </div>
        </div>
        `).join('')}
      </div>
    </div>
  </section>
  ` : ''}

  ${testimonials.length > 0 ? `
  <!-- Testimonials Section -->
  <section class="section testimonials-section">
    <div class="container">
      <div class="section-header">
        <h2 style="color: white;">Ce qu'ils disent de moi</h2>
      </div>
      <div class="testimonials-grid">
        ${testimonials.map(testimonial => `
        <div class="testimonial-card">
          <i data-lucide="quote" class="testimonial-quote-icon"></i>
          <p class="testimonial-text">"${escapeHtml(testimonial.text || 'Témoignage')}"</p>
          <div class="testimonial-author">
            <img src="${safeUrl(testimonial.avatar) || 'https://via.placeholder.com/100'}" alt="${escapeHtml(testimonial.name || 'Nom')}" class="testimonial-avatar">
            <div style="min-width: 0; flex: 1;">
              <h4>${escapeHtml(testimonial.name || 'Nom')}</h4>
              <p>${escapeHtml(testimonial.role || 'Rôle')}</p>
            </div>
          </div>
        </div>
        `).join('')}
      </div>
    </div>
  </section>
  ` : ''}

  ${blog_posts.length > 0 ? `
  <!-- Blog Section -->
  <section class="section section-bg-white">
    <div class="container">
      <div class="section-header">
        <h2>Articles Récents</h2>
      </div>
      <div class="blog-grid">
        ${blog_posts.map(post => `
        <article class="blog-card">
          <span class="blog-date">${escapeHtml(post.date || 'Date')}</span>
          <h3>${escapeHtml(post.title || 'Titre')}</h3>
          <p>${escapeHtml(post.excerpt || 'Extrait')}</p>
          <a href="#" class="blog-link" style="display: inline-flex; align-items: center; gap: 0.5rem; color: var(--primary-color); font-weight: 600; text-decoration: none; transition: gap 0.3s;">
            Lire l'article
            <i data-lucide="arrow-right" style="width: 14px; height: 14px; transition: transform 0.3s;"></i>
          </a>
        </article>
        `).join('')}
      </div>
    </div>
  </section>
  ` : ''}

  <!-- Footer -->
  <footer id="contact">
    <div class="container">
      <div class="footer-content">
        <div class="footer-contact">
          <h2>Travaillons ensemble</h2>
          <p>Vous avez un projet en tête ? Discutons-en et créons quelque chose d'exceptionnel ensemble.</p>
          <div class="contact-info">
            <a href="mailto:${escapeHtml(profile_data.email || '')}" class="contact-link">
              <div class="contact-link-icon">
                <i data-lucide="mail" style="width: 18px; height: 18px;"></i>
              </div>
              <div class="contact-link-content">
                <p class="contact-link-label">Email</p>
                <p class="contact-link-value">${escapeHtml(profile_data.email || 'email@example.com')}</p>
              </div>
            </a>
            <a href="tel:${escapeHtml(profile_data.phone || '')}" class="contact-link">
              <div class="contact-link-icon">
                <i data-lucide="phone" style="width: 18px; height: 18px;"></i>
              </div>
              <div class="contact-link-content">
                <p class="contact-link-label">Téléphone</p>
                <p class="contact-link-value">${escapeHtml(profile_data.phone || '+33 6 12 34 56 78')}</p>
              </div>
            </a>
          </div>
          <div class="social-links">
            ${profile_data.socials?.linkedin ? `
            <a href="${safeUrl(profile_data.socials.linkedin)}" class="social-link" aria-label="LinkedIn">
              <i data-lucide="linkedin" style="width: 20px; height: 20px;"></i>
            </a>
            ` : ''}
            ${profile_data.socials?.twitter ? `
            <a href="${safeUrl(profile_data.socials.twitter)}" class="social-link" aria-label="Twitter">
              <i data-lucide="twitter" style="width: 20px; height: 20px;"></i>
            </a>
            ` : ''}
            ${profile_data.socials?.instagram ? `
            <a href="${safeUrl(profile_data.socials.instagram)}" class="social-link" aria-label="Instagram">
              <i data-lucide="instagram" style="width: 20px; height: 20px;"></i>
            </a>
            ` : ''}
            ${profile_data.socials?.facebook && profile_data.socials.facebook !== '#' ? `
            <a href="${safeUrl(profile_data.socials.facebook)}" class="social-link" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
              <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NjYuNjY3IDY2Ni42NjciPjxwYXRoIGZpbGw9IiMwODY2ZmYiIGQ9Ik0wIDcwMGg3MDBWMEgwWiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDBjMCAxMzguMDcxLTExMS45MjkgMjUwLTI1MCAyNTBTLTUwMCAxMzguMDcxLTUwMCAwYzAtMTE3LjI0NSA4MC43MTUtMjE1LjYyMiAxODkuNjA2LTI0Mi42Mzh2MTY2LjI0MmgtNTEuNTUyVjBoNTEuNTUydjMyLjkxOWMwIDg1LjA5MiAzOC41MDggMTI0LjUzMiAxMjIuMDQ4IDEyNC41MzIgMTUuODM4IDAgNDMuMTY3LTMuMTA1IDU0LjM0Ny02LjIxMVY4MS45ODZjLTUuOTAxLjYyMS0xNi4xNDkuOTMyLTI4Ljg4Mi45MzItNDAuOTkzIDAtNTYuODMyLTE1LjUyOC01Ni44MzItNTUuOVYwaDgxLjY1OWwtMTQuMDI4LTc2LjM5NmgtNjcuNjMxdi0xNzEuNzczQy05NS45MjctMjMzLjIxOCAwLTEyNy44MTggMCAwIi8+PC9zdmc+" style="width: 20px; height: 20px;" alt="Facebook" />
            </a>
            ` : ''}
            ${profile_data.socials?.gmail && profile_data.socials.gmail !== '#' ? `
            <a href="mailto:${escapeHtml(profile_data.socials.gmail)}" class="social-link" aria-label="Gmail">
              <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgNDkuNCA1MTIgMzk5LjQyIj48cGF0aCBmaWxsPSIjNDI4NWY0IiBkPSJNMzQuOTEgNDQ4LjgxOGg4MS40NTRWMjUxTDAgMTYzLjcyN1Y0MTMuOTFjMCAxOS4yODcgMTUuNjIyIDM0LjkxIDM0LjkxIDM0LjkxeiIvPjxwYXRoIGZpbGw9IiMzNGE4NTMiIGQ9Ik0zOTUuNjM2IDQ0OC44MThoODEuNDU1YzE5LjI4NyAwIDM0LjkwOS0xNS42MjIgMzQuOTA5LTM0LjkwOVYxNjMuNzI3TDM5NS42MzYgMjUxeiIvPjxwYXRoIGZpbGw9IiNmYmMwNCIgZD0iTTM5NS42MzYgOTkuNzI3VjI1MUw1MTIgMTYzLjcyN3YtNDYuNTQ1YzAtNDMuMTQyLTQ5LjI1LTY3Ljc4Mi04My43ODItNDEuODkxeiIvPjxwYXRoIGZpbGw9IiNlYTQzMzUiIGQ9Ik0xMTYuMzY0IDI1MVY5OS43MjdMMjU2IDIwNC40NTUgMzk1LjYzNiA5OS43MjdWMjUxTDI1NiAzNTUuNzI3eiIvPjxwYXRoIGZpbGw9IiNjNTIyMWYiIGQ9Ik0wIDExNy4xODJ2NDYuNTQ1TDE2LjM2NCAyNTFWOTkuNzI3TDgzLjc4MiA3NS4yOTFDNDkuMjUgNDkuNCAwIDc0LjA0IDAgMTE3LjE4eiIvPjwvc3ZnPg==" style="width: 20px; height: 20px;" alt="Gmail" />
            </a>
            ` : ''}
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        &copy; ${new Date().getFullYear()} ${escapeHtml(profile_data.name)}. Tous droits réservés.
      </div>
    </div>
  </footer>

  <script>
    // Initialiser Lucide Icons
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }

    // Gestion du Dark Mode
    let isDark = localStorage.getItem('portfolio-theme') === 'dark';
    
    function applyTheme(dark) {
      isDark = dark;
      const body = document.body;
      if (dark) {
        body.classList.add('dark-mode');
        const darkBtn = document.getElementById('theme-dark');
        const lightBtn = document.getElementById('theme-light');
        if (darkBtn) darkBtn.classList.add('active');
        if (lightBtn) lightBtn.classList.remove('active');
        localStorage.setItem('portfolio-theme', 'dark');
      } else {
        body.classList.remove('dark-mode');
        const darkBtn = document.getElementById('theme-dark');
        const lightBtn = document.getElementById('theme-light');
        if (lightBtn) lightBtn.classList.add('active');
        if (darkBtn) darkBtn.classList.remove('active');
        localStorage.setItem('portfolio-theme', 'light');
      }
      // Réinitialiser les icônes après changement de thème
      if (typeof lucide !== 'undefined') {
        lucide.createIcons();
      }
    }

    // Appliquer le thème au chargement
    applyTheme(isDark);

    // Toggle de thème
    const themeLightBtn = document.getElementById('theme-light');
    const themeDarkBtn = document.getElementById('theme-dark');
    
    if (themeLightBtn) {
      themeLightBtn.addEventListener('click', () => {
        applyTheme(false);
      });
    }

    if (themeDarkBtn) {
      themeDarkBtn.addEventListener('click', () => {
        applyTheme(true);
      });
    }

    // Navigation scroll effect
    const nav = document.getElementById('main-nav');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
      const currentScroll = window.scrollY;
      if (currentScroll > 20) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
      lastScroll = currentScroll;
    });

    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    
    if (mobileMenuBtn && mobileMenu) {
      mobileMenuBtn.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.toggle('open');
        if (menuIcon) {
          if (isOpen) {
            menuIcon.setAttribute('data-lucide', 'x');
          } else {
            menuIcon.setAttribute('data-lucide', 'menu');
          }
          if (typeof lucide !== 'undefined') {
            lucide.createIcons();
          }
        }
      });

      // Close menu when clicking on a link
      const menuLinks = mobileMenu.querySelectorAll('.mobile-menu-link, .mobile-menu-cta');
      menuLinks.forEach(link => {
        link.addEventListener('click', () => {
          mobileMenu.classList.remove('open');
          if (menuIcon) {
            menuIcon.setAttribute('data-lucide', 'menu');
            if (typeof lucide !== 'undefined') {
              lucide.createIcons();
            }
          }
        });
      });
    }
  </script>
</body>
</html>`;
}

export function downloadHTML(portfolio: Portfolio): void {
  const html = generateStaticHTML(portfolio);
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `portfolio-${Date.now()}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

