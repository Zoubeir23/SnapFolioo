import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useDarkMode } from '../../hooks/useDarkMode';
import { useAuth } from '../../contexts/AuthContext';
import { getLogoPath } from '../../utils/logo';
import { Sun, Moon, Menu, X, LayoutDashboard } from 'lucide-react';
import { useState } from 'react';

export function PublicLayout() {
  const { isDark, toggle: toggleDarkMode } = useDarkMode();
  const { user } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { name: 'CVs', path: '/resumes' },
    { name: 'Bannières LinkedIn', path: '/banners' },
    { name: 'Portfolios', path: '/portfolio/create' },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-white font-sans transition-colors duration-200">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 w-full bg-white/80 dark:bg-neutral-950/80 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <img
                src={getLogoPath(isDark)}
                alt="SnapFolioo"
                className="w-8 h-8 sm:w-10 sm:h-10 object-contain transition-transform duration-300 group-hover:scale-110"
              />
              <span className="text-xl font-bold tracking-tight">SnapFolioo</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-brand-600 dark:hover:text-brand-400 ${
                    isActive(link.path)
                      ? 'text-brand-600 dark:text-brand-400'
                      : 'text-neutral-600 dark:text-neutral-300'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="hidden md:flex items-center gap-4">
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-lg text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                aria-label="Toggle dark mode"
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              {user ? (
                <Link
                  to="/dashboard"
                  className="px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-sm hover:shadow-md transition-all transform hover:scale-105 flex items-center gap-2"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Tableau de bord
                </Link>
              ) : (
                <>
                  <Link
                    to="/auth"
                    className="text-sm font-medium text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors"
                  >
                    Se connecter
                  </Link>
                  <Link
                    to="/auth"
                    className="px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-sm hover:shadow-md transition-all transform hover:scale-105"
                  >
                    Commencer gratuitement
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden items-center gap-4">
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-lg text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-lg text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950">
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-3 py-2 rounded-lg text-base font-medium transition-colors ${
                    isActive(link.path)
                      ? 'bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400'
                      : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-900'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 flex flex-col gap-3">
                {user ? (
                  <Link
                    to="/dashboard"
                    onClick={() => setIsMenuOpen(false)}
                    className="block w-full text-center px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 text-white font-semibold shadow-md transition-colors flex items-center justify-center gap-2"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    Accéder au tableau de bord
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/auth"
                      onClick={() => setIsMenuOpen(false)}
                      className="block w-full text-center px-4 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 font-medium hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
                    >
                      Se connecter
                    </Link>
                    <Link
                      to="/auth"
                      onClick={() => setIsMenuOpen(false)}
                      className="block w-full text-center px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 text-white font-semibold shadow-md transition-colors"
                    >
                      Commencer gratuitement
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="animate-fade-in">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-neutral-50 dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <Link to="/" className="flex items-center gap-2 mb-4">
                <img
                  src={getLogoPath(isDark)}
                  alt="SnapFolioo"
                  className="w-8 h-8 object-contain"
                />
                <span className="text-xl font-bold">SnapFolioo</span>
              </Link>
              <p className="text-neutral-600 dark:text-neutral-400 max-w-sm mb-6">
                La plateforme tout-en-un pour créer votre identité professionnelle en ligne.
                CVs, Portfolios et Bannières LinkedIn en quelques clics.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-neutral-900 dark:text-white">Produit</h3>
              <ul className="space-y-3 text-sm text-neutral-600 dark:text-neutral-400">
                <li><Link to="/resumes" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Créateur de CV</Link></li>
                <li><Link to="/portfolio/create" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Portfolio en ligne</Link></li>
                <li><Link to="/banners" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Bannières LinkedIn</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-neutral-900 dark:text-white">Légal</h3>
              <ul className="space-y-3 text-sm text-neutral-600 dark:text-neutral-400">
                <li><Link to="#" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Mentions légales</Link></li>
                <li><Link to="/privacy" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Confidentialité</Link></li>
                <li><Link to="/terms" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">CGU</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-neutral-200 dark:border-neutral-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-neutral-500 dark:text-neutral-500">
            <p>© {new Date().getFullYear()} SnapFolioo. Tous droits réservés.</p>
            <p>Fait avec ❤️ pour les créatifs.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
