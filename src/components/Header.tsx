/**
 * Карта файла:
 * - Header — навигация сайта с логотипом и переключателем темы
 */

import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

const navLinks = [
  { href: '/', label: 'Главная', isPage: true },
  { href: '#catalog', label: 'Каталог', isPage: false },
  { href: '#custom', label: 'Пошив', isPage: false },
  { href: '/about', label: 'О нас', isPage: true },
];

/** Шапка сайта с адаптивным меню */
export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  /** Обрабатывает навигацию по якорям и страницам */
  const handleNav = (href: string, isPage: boolean) => {
    setMobileOpen(false);
    if (isPage) {
      navigate(href);
      return;
    }
    if (location.pathname !== '/') {
      navigate({ pathname: '/', hash: href.replace('#', '') });
      return;
    }
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-2 group" onClick={() => setMobileOpen(false)}>
            <span className="w-8 h-8 rounded-xl bg-sage/20 dark:bg-jade/20 flex items-center justify-center">
              <span className="font-serif text-sm font-bold text-sage dark:text-jade">FT</span>
            </span>
            <span className="font-serif text-xl font-semibold text-graphite dark:text-offwhite tracking-tight">Fabula Tex</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href, link.isPage)}
                className="text-sm font-medium text-graphite/70 dark:text-offwhite/70 hover:text-sage dark:hover:text-jade transition-colors"
              >
                {link.label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button className="md:hidden p-2 rounded-xl hover:bg-sage/10 transition-colors" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Меню">
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
      {mobileOpen && (
        <nav className="md:hidden glass border-t border-white/10 animate-fade-in">
          <div className="px-4 py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <button key={link.href} onClick={() => handleNav(link.href, link.isPage)} className="px-4 py-3 rounded-2xl text-sm font-medium hover:bg-sage/10 transition-colors text-left">
                {link.label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
