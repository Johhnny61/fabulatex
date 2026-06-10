/**
 * Карта файла:
 * - ThemeToggle — анимированный переключатель светлой/тёмной темы
 */

import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

/** Анимированный переключатель темы */
export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label={isDark ? 'Включить светлую тему' : 'Включить тёмную тему'}
      className="relative w-14 h-8 rounded-full glass transition-all duration-500 hover:shadow-lg group"
    >
      <span
        className={`absolute top-1 left-1 w-6 h-6 rounded-full bg-sage dark:bg-jade shadow-md flex items-center justify-center transition-all duration-500 ease-out ${
          isDark ? 'translate-x-6' : 'translate-x-0'
        }`}
      >
        {isDark ? <Moon className="w-3.5 h-3.5 text-offwhite" /> : <Sun className="w-3.5 h-3.5 text-milk" />}
      </span>
      <span className="sr-only">Переключить тему</span>
    </button>
  );
}
