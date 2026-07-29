import { Portfolio } from '../lib/supabase';
import { escapeHtml, safeUrl } from './htmlEscape';
import { generatePortfolioStyles } from './htmlExporter/portfolioStyles';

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

${generatePortfolioStyles({ primaryColor, primaryRgb, radius: style_config.radius || '0.75rem', fontHead, fontBody })}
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

