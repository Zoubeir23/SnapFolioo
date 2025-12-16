import { memo } from 'react';
import { Portfolio } from '../lib/supabase';
import {
  Briefcase,
  Quotes,
  EnvelopeSimple,
  Phone,
  LinkedinLogo,
  TwitterLogo,
  InstagramLogo
} from '@phosphor-icons/react';
import { DynamicIcon } from './DynamicIcon';

interface PortfolioPreviewProps {
  portfolio: Portfolio;
}

function PortfolioPreviewComponent({ portfolio }: PortfolioPreviewProps) {
  const { hero_data, profile_data, services, skills, projects, experience, testimonials, blog_posts, style_config } =
    portfolio;

  return (
    <div className="w-full min-h-full bg-white">
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4 flex justify-between items-center">
        <div className="font-bold text-xl" style={{ fontFamily: style_config.fontHead }}>
          {profile_data.name}
        </div>
        <div className="hidden md:flex gap-6 text-sm font-medium">
          <a href="#services" className="hover:opacity-70 transition" style={{ color: style_config.primary }}>
            Services
          </a>
          <a href="#projects" className="hover:opacity-70 transition" style={{ color: style_config.primary }}>
            Travaux
          </a>
          <a
            href="#contact"
            className="px-4 py-2 text-white rounded-lg hover:opacity-90 transition"
            style={{ backgroundColor: style_config.primary }}
          >
            Contact
          </a>
        </div>
      </nav>

      <section className="relative min-h-[80vh] flex items-center justify-center text-center px-6 py-20 bg-slate-900 text-white overflow-hidden">
        {hero_data.bgImage && (
          <>
            <div
              className="absolute inset-0 opacity-40 bg-cover bg-center"
              style={{ backgroundImage: `url('${hero_data.bgImage}')` }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent"></div>
          </>
        )}
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <span className="inline-block px-3 py-1 rounded-full bg-white/10 border border-white/20 text-sm font-medium backdrop-blur-sm">
            Bienvenue sur mon portfolio
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight" style={{ fontFamily: style_config.fontHead }}>
            {hero_data.title}
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">{hero_data.subtitle}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <a
              href="#projects"
              className="px-8 py-3 rounded text-white font-bold hover:opacity-90 transition"
              style={{ backgroundColor: style_config.primary, borderRadius: style_config.radius }}
            >
              {hero_data.ctaPrimary}
            </a>
            <a
              href="#contact"
              className="px-8 py-3 rounded bg-white text-slate-900 font-bold hover:bg-slate-200 transition"
              style={{ borderRadius: style_config.radius }}
            >
              {hero_data.ctaSecondary}
            </a>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4" style={{ fontFamily: style_config.fontHead }}>
              Mes Expertises
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Voici comment je peux vous aider à atteindre vos objectifs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition duration-300"
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-6"
                  style={{ backgroundColor: `${style_config.primary}15`, color: style_config.primary }}
                >
                  <DynamicIcon iconName={service.icon} size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-slate-500 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
          {skills.length > 0 && (
            <div className="mt-16 flex flex-wrap justify-center gap-3">
              {skills.map((skill, i) => (
                <span
                  key={i}
                  className="px-4 py-2 bg-white border border-slate-200 rounded-full text-sm font-semibold text-slate-600"
                >
                  {skill}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      <section id="projects" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2" style={{ fontFamily: style_config.fontHead }}>
                Portfolio
              </h2>
              <p className="text-slate-500">Dernières réalisations</p>
            </div>
            <button className="font-bold hover:underline" style={{ color: style_config.primary }}>
              Voir tout →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-xl aspect-[4/3] mb-4 bg-slate-100">
                  <img src={project.img} alt={project.title} className="object-cover w-full h-full transform group-hover:scale-105 transition duration-500" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                    <span className="px-6 py-2 bg-white text-black font-bold rounded-full text-sm">
                      Voir le projet
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:opacity-70 transition">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-500 mt-1 uppercase tracking-wide font-medium">
                  {project.category}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {experience.length > 0 && (
        <section className="py-20 px-6 bg-slate-50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12 text-center" style={{ fontFamily: style_config.fontHead }}>
              Mon Parcours
            </h2>
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
              {experience.map((exp, i) => (
                <div
                  key={i}
                  className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
                >
                  <div
                    className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-200 group-hover:text-white transition shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 text-slate-500"
                    style={{ '--hover-bg': style_config.primary } as any}
                  >
                    <Briefcase size={18} />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-xl bg-white border border-slate-100 shadow-sm">
                    <div className="flex justify-between items-center mb-1">
                      <h3 className="font-bold text-slate-900">{exp.role}</h3>
                      <span
                        className="text-xs font-mono px-2 py-1 rounded"
                        style={{ color: style_config.primary, backgroundColor: `${style_config.primary}15` }}
                      >
                        {exp.date}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-slate-700 mb-2">{exp.company}</p>
                    <p className="text-sm text-slate-500">{exp.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {testimonials.length > 0 && (
        <section className="py-20 px-6 bg-slate-900 text-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center" style={{ fontFamily: style_config.fontHead }}>
              Ce qu'ils disent de moi
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {testimonials.map((testimonial, i) => (
                <div
                  key={i}
                  className="bg-white/5 p-8 rounded-2xl backdrop-blur-sm border border-white/10 relative"
                >
                  <Quotes size={48} weight="fill" className="text-white/20 absolute top-6 right-6" />
                  <p className="text-lg text-slate-300 italic mb-6">"{testimonial.text}"</p>
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full border border-white/20"
                    />
                    <div>
                      <h4 className="font-bold text-white">{testimonial.name}</h4>
                      <p className="text-sm text-slate-400">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {blog_posts.length > 0 && (
        <section className="py-20 px-6 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12 text-center" style={{ fontFamily: style_config.fontHead }}>
              Articles Récents
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {blog_posts.map((post, i) => (
                <article
                  key={i}
                  className="flex flex-col gap-2 p-6 rounded-xl hover:bg-slate-50 transition border border-transparent hover:border-slate-100 cursor-pointer"
                >
                  <span
                    className="text-xs font-bold uppercase tracking-wider"
                    style={{ color: style_config.primary }}
                  >
                    {post.date}
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900" style={{ fontFamily: style_config.fontHead }}>
                    {post.title}
                  </h3>
                  <p className="text-slate-500 line-clamp-2">{post.excerpt}</p>
                  <span className="text-sm font-bold mt-2 underline decoration-slate-300 underline-offset-4">
                    Lire l'article
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <footer id="contact" className="bg-slate-50 pt-20 pb-10 px-6 border-t border-slate-200">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6" style={{ fontFamily: style_config.fontHead }}>
              Travaillons ensemble
            </h2>
            <p className="text-slate-500 text-lg mb-8">Vous avez un projet en tête ? Parlons-en.</p>
            <div className="space-y-4">
              <a
                href={`mailto:${profile_data.email}`}
                className="flex items-center gap-3 text-lg font-medium text-slate-900 hover:opacity-70 transition"
              >
                <EnvelopeSimple size={24} /> {profile_data.email}
              </a>
              <a href="#" className="flex items-center gap-3 text-lg font-medium text-slate-900 hover:opacity-70 transition">
                <Phone size={24} /> {profile_data.phone}
              </a>
              <div className="flex gap-4 mt-6">
                <a
                  href={profile_data.socials.linkedin}
                  className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center hover:text-white transition"
                  style={{ '--hover-bg': style_config.primary } as any}
                >
                  <LinkedinLogo size={20} />
                </a>
                <a
                  href={profile_data.socials.twitter}
                  className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center hover:text-white transition"
                >
                  <TwitterLogo size={20} />
                </a>
                <a
                  href={profile_data.socials.instagram}
                  className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center hover:text-white transition"
                >
                  <InstagramLogo size={20} />
                </a>
              </div>
            </div>
          </div>
          <form
            className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100"
            onSubmit={(e) => {
              e.preventDefault();
              alert('Message envoyé (Simulation)!');
            }}
          >
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Nom"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 outline-none focus:ring-2"
                  style={{ '--focus-ring-color': style_config.primary } as any}
                />
                <input
                  type="text"
                  placeholder="Prénom"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 outline-none focus:ring-2"
                />
              </div>
              <input
                type="email"
                placeholder="Email"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 outline-none focus:ring-2"
              />
              <textarea
                rows={4}
                placeholder="Votre message..."
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 outline-none focus:ring-2"
              ></textarea>
              <button
                type="submit"
                className="w-full text-white font-bold py-4 rounded-lg hover:opacity-90 transition"
                style={{ backgroundColor: style_config.primary }}
              >
                Envoyer le message
              </button>
            </div>
          </form>
        </div>
        <div className="text-center text-slate-400 text-sm">&copy; 2024 {profile_data.name}. Tous droits réservés.</div>
      </footer>

    </div>
  );
}

// Mémorisation du composant pour éviter les re-rendus inutiles
export const PortfolioPreview = memo(PortfolioPreviewComponent, (prevProps, nextProps) => {
  // Comparaison personnalisée pour optimiser les performances
  return JSON.stringify(prevProps.portfolio) === JSON.stringify(nextProps.portfolio);
});
