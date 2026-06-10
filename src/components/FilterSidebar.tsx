/**
 * Карта файла:
 * - FilterSidebar — боковая панель фильтров каталога
 */

import { colors as colorPalette } from '../data/mockData';
import type { CatalogFilters, Category, GsmOption, MoqOption, SeasonOption } from '../types';

interface FilterSidebarProps {
  filters: CatalogFilters;
  onFilterChange: (filters: CatalogFilters) => void;
  categories: Category[];
  seasons: SeasonOption[];
  gsmOptions: GsmOption[];
  moqOptions: MoqOption[];
}

/** Боковая панель фильтров для десктопа и мобильного drawer */
export default function FilterSidebar({ filters, onFilterChange, categories, seasons, gsmOptions, moqOptions }: FilterSidebarProps) {
  /** Обновляет одно поле фильтра */
  const update = <K extends keyof CatalogFilters>(key: K, value: CatalogFilters[K]) => {
    onFilterChange({ ...filters, [key]: value });
  };

  /** Переключает цвет в списке выбранных */
  const toggleColor = (colorId: string) => {
    const next = filters.colors.includes(colorId)
      ? filters.colors.filter((c) => c !== colorId)
      : [...filters.colors, colorId];
    update('colors', next);
  };

  return (
    <div className="space-y-8">
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-widest text-graphite/50 dark:text-offwhite/50 mb-4">Категория</h4>
        <div className="space-y-2">
          <button onClick={() => update('category', 'all')} className={`w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all ${filters.category === 'all' ? 'bg-sage/15 dark:bg-jade/15 text-sage dark:text-jade font-medium' : 'hover:bg-sage/5 dark:hover:bg-jade/5'}`}>Все категории</button>
          {categories.map((cat) => (
            <button key={cat.id} onClick={() => update('category', cat.id)} className={`w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all ${filters.category === cat.id ? 'bg-sage/15 dark:bg-jade/15 text-sage dark:text-jade font-medium' : 'hover:bg-sage/5 dark:hover:bg-jade/5'}`}>{cat.label}</button>
          ))}
        </div>
      </div>
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-widest text-graphite/50 dark:text-offwhite/50 mb-4">Сезон</h4>
        <div className="flex flex-wrap gap-2">
          {seasons.map((s) => (
            <button key={s.id} onClick={() => update('season', s.id)} className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${filters.season === s.id ? 'bg-rose/20 dark:bg-lavender/20 text-graphite dark:text-offwhite' : 'glass hover:shadow-sm'}`}>{s.label}</button>
          ))}
        </div>
      </div>
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-widest text-graphite/50 dark:text-offwhite/50 mb-4">Плотность (GSM)</h4>
        <div className="space-y-2">
          {gsmOptions.map((g) => (
            <button key={g.id} onClick={() => update('gsm', g.id)} className={`w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all ${filters.gsm === g.id ? 'bg-sage/15 dark:bg-jade/15 text-sage dark:text-jade font-medium' : 'hover:bg-sage/5 dark:hover:bg-jade/5'}`}>{g.label}</button>
          ))}
        </div>
      </div>
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-widest text-graphite/50 dark:text-offwhite/50 mb-4">MOQ</h4>
        <div className="space-y-2">
          {moqOptions.map((m) => (
            <button key={m.id} onClick={() => update('moq', m.id)} className={`w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all ${filters.moq === m.id ? 'bg-sage/15 dark:bg-jade/15 text-sage dark:text-jade font-medium' : 'hover:bg-sage/5 dark:hover:bg-jade/5'}`}>{m.label}</button>
          ))}
        </div>
      </div>
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-widest text-graphite/50 dark:text-offwhite/50 mb-4">Цвет</h4>
        <div className="flex flex-wrap gap-2">
          {colorPalette.map((color) => (
            <button key={color.id} onClick={() => toggleColor(color.id)} title={color.label} className={`w-8 h-8 rounded-full border-2 transition-all hover:scale-110 ${filters.colors.includes(color.id) ? 'border-sage dark:border-jade scale-110 shadow-md' : 'border-transparent'}`} style={{ backgroundColor: color.hex }} />
          ))}
        </div>
      </div>
      <button onClick={() => onFilterChange({ category: 'all', season: 'all', gsm: 'all', moq: 'all', colors: [] })} className="w-full py-3 rounded-2xl text-sm font-medium glass hover:shadow-md transition-all">Сбросить фильтры</button>
    </div>
  );
}
