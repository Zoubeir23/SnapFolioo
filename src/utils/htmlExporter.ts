import { Portfolio } from '../lib/supabase';

export function generateStaticHTML(portfolio: Portfolio): string {
  const { hero_data, profile_data, services, skills, projects, experience, testimonials, blog_posts, style_config } = portfolio;

  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="${profile_data.bio}">
  <meta name="author" content="${profile_data.name}">
  <title>${profile_data.name} - ${profile_data.role}</title>

  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="website">
  <meta property="og:title" content="${profile_data.name} - ${profile_data.role}">
  <meta property="og:description" content="${profile_data.bio}">
  ${profile_data.avatar ? `<meta property="og:image" content="${profile_data.avatar}">` : ''}

  <!-- Twitter -->
  <meta property="twitter:card" content="summary_large_image">
  <meta property="twitter:title" content="${profile_data.name} - ${profile_data.role}">
  <meta property="twitter:description" content="${profile_data.bio}">

  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet">

  <!-- Icons -->
  <script src="https://unpkg.com/@phosphor-icons/web"></script>

  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: '${style_config.fontBody}', sans-serif;
      line-height: 1.6;
      color: #1e293b;
      background: #ffffff;
    }

    h1, h2, h3, h4, h5, h6 {
      font-family: '${style_config.fontHead}', serif;
      line-height: 1.2;
    }

    a {
      text-decoration: none;
      color: inherit;
    }

    img {
      max-width: 100%;
      height: auto;
    }

    /* Navigation */
    nav {
      position: sticky;
      top: 0;
      z-index: 1000;
      background: rgba(255, 255, 255, 0.8);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid #f1f5f9;
      padding: 1rem 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    nav .logo {
      font-family: '${style_config.fontHead}', serif;
      font-weight: bold;
      font-size: 1.5rem;
    }

    nav .nav-links {
      display: flex;
      gap: 2rem;
      align-items: center;
    }

    nav .nav-links a {
      font-weight: 500;
      font-size: 0.875rem;
      color: ${style_config.primary};
      transition: opacity 0.3s;
    }

    nav .nav-links a:hover {
      opacity: 0.7;
    }

    nav .cta-btn {
      padding: 0.5rem 1rem;
      background: ${style_config.primary};
      color: white;
      border-radius: ${style_config.radius};
      transition: opacity 0.3s;
    }

    nav .cta-btn:hover {
      opacity: 0.9;
    }

    /* Hero Section */
    .hero {
      position: relative;
      min-height: 80vh;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 5rem 1.5rem;
      background: #0f172a;
      color: white;
      overflow: hidden;
    }

    .hero-bg {
      position: absolute;
      inset: 0;
      opacity: 0.4;
      background-size: cover;
      background-position: center;
      ${hero_data.bgImage ? `background-image: url('${hero_data.bgImage}');` : ''}
    }

    .hero-gradient {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, #0f172a, rgba(15, 23, 42, 0.8), transparent);
    }

    .hero-content {
      position: relative;
      z-index: 10;
      max-width: 64rem;
      margin: 0 auto;
    }

    .hero-badge {
      display: inline-block;
      padding: 0.5rem 1rem;
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 9999px;
      font-size: 0.875rem;
      font-weight: 500;
      margin-bottom: 1.5rem;
    }

    .hero h1 {
      font-size: clamp(2.5rem, 8vw, 4.5rem);
      font-weight: bold;
      line-height: 1.1;
      margin-bottom: 1.5rem;
    }

    .hero p {
      font-size: clamp(1rem, 3vw, 1.25rem);
      color: #cbd5e1;
      max-width: 42rem;
      margin: 0 auto 2rem;
    }

    .hero-buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      justify-content: center;
      margin-top: 2rem;
    }

    .btn-primary {
      padding: 0.75rem 2rem;
      background: ${style_config.primary};
      color: white;
      font-weight: bold;
      border-radius: ${style_config.radius};
      transition: opacity 0.3s;
    }

    .btn-primary:hover {
      opacity: 0.9;
    }

    .btn-secondary {
      padding: 0.75rem 2rem;
      background: white;
      color: #0f172a;
      font-weight: bold;
      border-radius: ${style_config.radius};
      transition: background 0.3s;
    }

    .btn-secondary:hover {
      background: #cbd5e1;
    }

    /* Services Section */
    .services {
      padding: 5rem 1.5rem;
      background: #f8fafc;
    }

    .services .container {
      max-width: 72rem;
      margin: 0 auto;
    }

    .section-header {
      text-align: center;
      margin-bottom: 4rem;
    }

    .section-header h2 {
      font-size: clamp(2rem, 5vw, 2.5rem);
      font-weight: bold;
      color: #0f172a;
      margin-bottom: 1rem;
    }

    .section-header p {
      color: #64748b;
      max-width: 36rem;
      margin: 0 auto;
    }

    .services-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 2rem;
      margin-bottom: 4rem;
    }

    .service-card {
      background: white;
      padding: 2rem;
      border-radius: 0.75rem;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      border: 1px solid #f1f5f9;
      transition: all 0.3s;
    }

    .service-card:hover {
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
      transform: translateY(-4px);
    }

    .service-icon {
      width: 3rem;
      height: 3rem;
      border-radius: 0.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
      color: ${style_config.primary};
      background: ${style_config.primary}15;
      margin-bottom: 1.5rem;
    }

    .service-card h3 {
      font-size: 1.25rem;
      font-weight: bold;
      margin-bottom: 0.75rem;
    }

    .service-card p {
      color: #64748b;
      line-height: 1.6;
    }

    .skills {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 0.75rem;
    }

    .skill-tag {
      padding: 0.5rem 1rem;
      background: white;
      border: 1px solid #e2e8f0;
      border-radius: 9999px;
      font-size: 0.875rem;
      font-weight: 600;
      color: #475569;
    }

    /* Projects Section */
    .projects {
      padding: 5rem 1.5rem;
      background: white;
    }

    .projects .container {
      max-width: 80rem;
      margin: 0 auto;
    }

    .projects-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      margin-bottom: 3rem;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 2rem;
    }

    .project-card {
      cursor: pointer;
    }

    .project-image {
      position: relative;
      aspect-ratio: 4/3;
      border-radius: 0.75rem;
      overflow: hidden;
      margin-bottom: 1rem;
      background: #f1f5f9;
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
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 0.3s;
    }

    .project-card:hover .project-overlay {
      opacity: 1;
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
      font-size: 1.25rem;
      font-weight: bold;
      color: #0f172a;
      transition: opacity 0.3s;
    }

    .project-card:hover h3 {
      opacity: 0.7;
    }

    .project-card .category {
      font-size: 0.875rem;
      color: #64748b;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      font-weight: 500;
      margin-top: 0.25rem;
    }

    /* Experience Section */
    .experience {
      padding: 5rem 1.5rem;
      background: #f8fafc;
    }

    .experience .container {
      max-width: 56rem;
      margin: 0 auto;
    }

    .timeline {
      position: relative;
      padding: 2rem 0;
    }

    .timeline::before {
      content: '';
      position: absolute;
      left: 2.5rem;
      top: 0;
      bottom: 0;
      width: 2px;
      background: linear-gradient(to bottom, transparent, #cbd5e1, transparent);
    }

    .timeline-item {
      position: relative;
      display: flex;
      align-items: center;
      margin-bottom: 2rem;
    }

    .timeline-marker {
      position: relative;
      z-index: 10;
      width: 2.5rem;
      height: 2.5rem;
      border-radius: 50%;
      border: 2px solid white;
      background: #e2e8f0;
      color: #64748b;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      transition: all 0.3s;
    }

    .timeline-item:hover .timeline-marker {
      background: ${style_config.primary};
      color: white;
    }

    .timeline-content {
      flex: 1;
      margin-left: 2rem;
      padding: 1.5rem;
      background: white;
      border-radius: 0.75rem;
      border: 1px solid #f1f5f9;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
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
    }

    .timeline-date {
      font-size: 0.75rem;
      font-family: monospace;
      padding: 0.25rem 0.5rem;
      border-radius: 0.25rem;
      color: ${style_config.primary};
      background: ${style_config.primary}15;
    }

    .timeline-content .company {
      font-size: 0.875rem;
      font-weight: 600;
      color: #334155;
      margin-bottom: 0.5rem;
    }

    .timeline-content .description {
      font-size: 0.875rem;
      color: #64748b;
    }

    /* Testimonials Section */
    .testimonials {
      padding: 5rem 1.5rem;
      background: #0f172a;
      color: white;
    }

    .testimonials .container {
      max-width: 72rem;
      margin: 0 auto;
    }

    .testimonials-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 2rem;
    }

    .testimonial-card {
      background: rgba(255, 255, 255, 0.05);
      padding: 2rem;
      border-radius: 1rem;
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      position: relative;
    }

    .testimonial-quote {
      position: absolute;
      top: 1.5rem;
      right: 1.5rem;
      font-size: 2.5rem;
      color: rgba(255, 255, 255, 0.2);
    }

    .testimonial-text {
      font-size: 1.125rem;
      color: #cbd5e1;
      font-style: italic;
      margin-bottom: 1.5rem;
    }

    .testimonial-author {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .testimonial-avatar {
      width: 3rem;
      height: 3rem;
      border-radius: 50%;
      border: 2px solid rgba(255, 255, 255, 0.2);
    }

    .testimonial-author h4 {
      font-weight: bold;
      color: white;
    }

    .testimonial-author p {
      font-size: 0.875rem;
      color: #94a3b8;
    }

    /* Blog Section */
    .blog {
      padding: 5rem 1.5rem;
      background: white;
    }

    .blog .container {
      max-width: 72rem;
      margin: 0 auto;
    }

    .blog-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 2rem;
    }

    .blog-card {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      padding: 1.5rem;
      border-radius: 0.75rem;
      transition: all 0.3s;
      border: 1px solid transparent;
      cursor: pointer;
    }

    .blog-card:hover {
      background: #f8fafc;
      border-color: #f1f5f9;
    }

    .blog-date {
      font-size: 0.75rem;
      font-weight: bold;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: ${style_config.primary};
    }

    .blog-card h3 {
      font-size: 1.5rem;
      font-weight: bold;
      color: #0f172a;
    }

    .blog-card p {
      color: #64748b;
    }

    .blog-link {
      font-size: 0.875rem;
      font-weight: bold;
      text-decoration: underline;
      text-decoration-color: #cbd5e1;
      text-underline-offset: 4px;
      margin-top: 0.5rem;
    }

    /* Footer */
    footer {
      background: #f8fafc;
      padding: 5rem 1.5rem 2.5rem;
      border-top: 1px solid #e2e8f0;
    }

    footer .container {
      max-width: 72rem;
      margin: 0 auto;
    }

    .footer-content {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 3rem;
      margin-bottom: 4rem;
    }

    .footer-contact h2 {
      font-size: clamp(2rem, 5vw, 2.5rem);
      font-weight: bold;
      color: #0f172a;
      margin-bottom: 1.5rem;
    }

    .footer-contact p {
      font-size: 1.125rem;
      color: #64748b;
      margin-bottom: 2rem;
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
      gap: 0.75rem;
      font-size: 1.125rem;
      font-weight: 500;
      color: #0f172a;
      transition: opacity 0.3s;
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
      width: 2.5rem;
      height: 2.5rem;
      border-radius: 50%;
      background: #e2e8f0;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s;
    }

    .social-link:hover {
      background: ${style_config.primary};
      color: white;
    }

    .contact-form {
      background: white;
      padding: 2rem;
      border-radius: 1rem;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      border: 1px solid #f1f5f9;
    }

    .form-row {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
      margin-bottom: 1rem;
    }

    .form-group {
      margin-bottom: 1rem;
    }

    input, textarea {
      width: 100%;
      padding: 0.75rem 1rem;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 0.5rem;
      font-family: inherit;
      font-size: 1rem;
      outline: none;
      transition: border 0.3s;
    }

    input:focus, textarea:focus {
      border-color: ${style_config.primary};
    }

    textarea {
      resize: vertical;
      min-height: 100px;
    }

    .submit-btn {
      width: 100%;
      padding: 1rem;
      background: ${style_config.primary};
      color: white;
      font-weight: bold;
      border: none;
      border-radius: 0.5rem;
      cursor: pointer;
      transition: opacity 0.3s;
    }

    .submit-btn:hover {
      opacity: 0.9;
    }

    .footer-bottom {
      text-align: center;
      color: #94a3b8;
      font-size: 0.875rem;
    }

    /* Responsive */
    @media (max-width: 768px) {
      nav .nav-links {
        display: none;
      }

      .form-row {
        grid-template-columns: 1fr;
      }

      .timeline::before {
        left: 1.25rem;
      }

      .timeline-marker {
        width: 2rem;
        height: 2rem;
      }
    }

    /* Smooth Scroll */
    html {
      scroll-behavior: smooth;
    }
  </style>
</head>
<body>
  <!-- Navigation -->
  <nav>
    <div class="logo">${profile_data.name}</div>
    <div class="nav-links">
      <a href="#services">Services</a>
      <a href="#projects">Travaux</a>
      <a href="#contact" class="cta-btn">Contact</a>
    </div>
  </nav>

  <!-- Hero Section -->
  <section class="hero">
    <div class="hero-bg"></div>
    <div class="hero-gradient"></div>
    <div class="hero-content">
      <span class="hero-badge">Bienvenue sur mon portfolio</span>
      <h1>${hero_data.title}</h1>
      <p>${hero_data.subtitle}</p>
      <div class="hero-buttons">
        <a href="#projects" class="btn-primary">${hero_data.ctaPrimary}</a>
        <a href="#contact" class="btn-secondary">${hero_data.ctaSecondary}</a>
      </div>
    </div>
  </section>

  <!-- Services Section -->
  <section id="services" class="services">
    <div class="container">
      <div class="section-header">
        <h2>Mes Expertises</h2>
        <p>Voici comment je peux vous aider à atteindre vos objectifs.</p>
      </div>
      <div class="services-grid">
        ${services.map(service => `
        <div class="service-card">
          <div class="service-icon">
            <i class="ph ${service.icon}"></i>
          </div>
          <h3>${service.title}</h3>
          <p>${service.desc}</p>
        </div>
        `).join('')}
      </div>
      ${skills.length > 0 ? `
      <div class="skills">
        ${skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
      </div>
      ` : ''}
    </div>
  </section>

  <!-- Projects Section -->
  <section id="projects" class="projects">
    <div class="container">
      <div class="projects-header">
        <div>
          <h2>Portfolio</h2>
          <p>Dernières réalisations</p>
        </div>
        <a href="#" style="color: ${style_config.primary}; font-weight: bold;">Voir tout →</a>
      </div>
      <div class="projects-grid">
        ${projects.map(project => `
        <div class="project-card">
          <div class="project-image">
            <img src="${project.img}" alt="${project.title}">
            <div class="project-overlay">
              <span>Voir le projet</span>
            </div>
          </div>
          <h3>${project.title}</h3>
          <p class="category">${project.category}</p>
        </div>
        `).join('')}
      </div>
    </div>
  </section>

  ${experience.length > 0 ? `
  <!-- Experience Section -->
  <section class="experience">
    <div class="container">
      <div class="section-header">
        <h2>Mon Parcours</h2>
      </div>
      <div class="timeline">
        ${experience.map(exp => `
        <div class="timeline-item">
          <div class="timeline-marker">
            <i class="ph ph-briefcase"></i>
          </div>
          <div class="timeline-content">
            <div class="timeline-header">
              <h3>${exp.role}</h3>
              <span class="timeline-date">${exp.date}</span>
            </div>
            <p class="company">${exp.company}</p>
            <p class="description">${exp.desc}</p>
          </div>
        </div>
        `).join('')}
      </div>
    </div>
  </section>
  ` : ''}

  ${testimonials.length > 0 ? `
  <!-- Testimonials Section -->
  <section class="testimonials">
    <div class="container">
      <div class="section-header">
        <h2>Ce qu'ils disent de moi</h2>
      </div>
      <div class="testimonials-grid">
        ${testimonials.map(testimonial => `
        <div class="testimonial-card">
          <i class="ph ph-quotes-fill testimonial-quote"></i>
          <p class="testimonial-text">"${testimonial.text}"</p>
          <div class="testimonial-author">
            <img src="${testimonial.avatar}" alt="${testimonial.name}" class="testimonial-avatar">
            <div>
              <h4>${testimonial.name}</h4>
              <p>${testimonial.role}</p>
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
  <section class="blog">
    <div class="container">
      <div class="section-header">
        <h2>Articles Récents</h2>
      </div>
      <div class="blog-grid">
        ${blog_posts.map(post => `
        <article class="blog-card">
          <span class="blog-date">${post.date}</span>
          <h3>${post.title}</h3>
          <p>${post.excerpt}</p>
          <span class="blog-link">Lire l'article</span>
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
          <p>Vous avez un projet en tête ? Parlons-en.</p>
          <div class="contact-info">
            <a href="mailto:${profile_data.email}" class="contact-link">
              <i class="ph ph-envelope"></i>
              ${profile_data.email}
            </a>
            <a href="tel:${profile_data.phone}" class="contact-link">
              <i class="ph ph-phone"></i>
              ${profile_data.phone}
            </a>
          </div>
          <div class="social-links">
            <a href="${profile_data.socials.linkedin}" class="social-link" aria-label="LinkedIn">
              <i class="ph ph-linkedin-logo"></i>
            </a>
            <a href="${profile_data.socials.twitter}" class="social-link" aria-label="Twitter">
              <i class="ph ph-twitter-logo"></i>
            </a>
            <a href="${profile_data.socials.instagram}" class="social-link" aria-label="Instagram">
              <i class="ph ph-instagram-logo"></i>
            </a>
          </div>
        </div>
        <form class="contact-form" onsubmit="event.preventDefault(); alert('Message envoyé!');">
          <div class="form-row">
            <input type="text" placeholder="Nom" required>
            <input type="text" placeholder="Prénom" required>
          </div>
          <div class="form-group">
            <input type="email" placeholder="Email" required>
          </div>
          <div class="form-group">
            <textarea placeholder="Votre message..." required></textarea>
          </div>
          <button type="submit" class="submit-btn">Envoyer le message</button>
        </form>
      </div>
      <div class="footer-bottom">
        &copy; ${new Date().getFullYear()} ${profile_data.name}. Tous droits réservés.
      </div>
    </div>
  </footer>
</body>
</html>`;
}

export function downloadHTML(portfolio: Portfolio): void {
  const html = generateStaticHTML(portfolio);
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${portfolio.slug || 'portfolio'}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
