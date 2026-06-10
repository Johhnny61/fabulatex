/**
 * Карта файла:
 * - Footer — подвал сайта
 */

import { Link } from 'react-router-dom';
import { env } from '../config/env';

/** Подвал с копирайтом и навигацией */
export default function Footer() {
  return (
    <footer className="border-t border-sage/10 dark:border-jade/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-sage/20 dark:bg-jade/20 flex items-center justify-center">
              <span className="font-serif text-sm font-bold text-sage dark:text-jade">FT</span>
            </span>
            <span className="font-serif text-lg font-semibold">{env.companyName}</span>
          </div>
          <p className="text-sm text-graphite/50 dark:text-offwhite/50 text-center">
            © {new Date().getFullYear()} {env.companyName} · {env.city}, {env.country}
          </p>
          <div className="flex gap-6 text-sm text-graphite/50 dark:text-offwhite/50">
            <Link to="/#catalog" className="hover:text-sage dark:hover:text-jade transition-colors">Каталог</Link>
            <Link to="/#custom" className="hover:text-sage dark:hover:text-jade transition-colors">Пошив</Link>
            <Link to="/about" className="hover:text-sage dark:hover:text-jade transition-colors">О нас</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
