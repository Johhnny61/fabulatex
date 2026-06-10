/**
 * Карта файла:
 * - Catalog — секция оптового каталога с фильтрами
 */

import { useMemo, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { products, categories, seasons, gsmOptions, moqOptions } from '../data/mockData';
import type { CatalogFilters, Product } from '../types';
import FilterSidebar from './FilterSidebar';
import ProductCard from './ProductCard';
import ProductModal from './ProductModal';
import BottomSheet from './BottomSheet';

const defaultFilters: CatalogFilters = {
  category: 'all',
  season: 'all',
  gsm: 'all',
  moq: 'all',
  colors: [],
};

/** Секция оптового каталога с фильтрацией и модальным окном */
export default function Catalog() {
  const [filters, setFilters] = useState<CatalogFilters>(defaultFilters);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);

  /** Фильтрует товары по выбранным критериям */
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (filters.category !== 'all' && p.category !== filters.category) return false;
      if (filters.season !== 'all' && p.season !== filters.season && p.season !== 'all-season') return false;
      if (filters.gsm !== 'all') {
        const gsmOpt = gsmOptions.find((g) => g.id === filters.gsm);
        if (gsmOpt && (p.gsm < gsmOpt.range[0] || p.gsm > gsmOpt.range[1])) return false;
      }
      if (filters.moq !== 'all') {
        const moqOpt = moqOptions.find((m) => m.id === filters.moq);
        if (moqOpt && p.moq > moqOpt.max) return false;
      }
      if (filters.colors.length > 0 && !filters.colors.some((c) => p.colors.includes(c))) return false;
      return true;
    });
  }, [filters]);

  const hasActiveFilters = JSON.stringify(filters) !== JSON.stringify(defaultFilters);

  return (
    <section id="catalog" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="space-y-4">
            <p className="text-sm font-medium uppercase tracking-widest text-sage dark:text-jade">Оптовый каталог</p>
            <h2 className="font-serif text-3xl md:text-5xl font-medium text-graphite dark:text-offwhite">Готовые модели для вашего бренда</h2>
            <p className="text-graphite/60 dark:text-offwhite/60 max-w-xl">Выберите модель, укажите количество по размерам и цветам — мы сформируем заявку.</p>
          </div>
          <button onClick={() => setFilterSheetOpen(true)} className="lg:hidden inline-flex items-center gap-2 px-5 py-3 rounded-2xl glass font-medium text-sm hover:shadow-md transition-all self-start">
            <SlidersHorizontal className="w-4 h-4" />
            Фильтры
            {hasActiveFilters && <span className="w-2 h-2 rounded-full bg-sage dark:bg-jade" />}
          </button>
        </div>
        <div className="flex gap-8">
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-28 glass rounded-3xl p-6">
              <FilterSidebar filters={filters} onFilterChange={setFilters} categories={categories} seasons={seasons} gsmOptions={gsmOptions} moqOptions={moqOptions} />
            </div>
          </aside>
          <div className="flex-1">
            <p className="text-sm text-graphite/50 dark:text-offwhite/50 mb-6">{filteredProducts.length} {filteredProducts.length === 1 ? 'модель' : 'моделей'}</p>
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20 glass rounded-3xl">
                <p className="font-serif text-xl text-graphite/50 dark:text-offwhite/50">Нет моделей по выбранным фильтрам</p>
                <button onClick={() => setFilters(defaultFilters)} className="mt-4 text-sm text-sage dark:text-jade font-medium hover:underline">Сбросить фильтры</button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => <ProductCard key={product.id} product={product} onClick={setSelectedProduct} />)}
              </div>
            )}
          </div>
        </div>
      </div>
      <BottomSheet isOpen={filterSheetOpen} onClose={() => setFilterSheetOpen(false)} title="Фильтры каталога">
        <FilterSidebar filters={filters} onFilterChange={setFilters} categories={categories} seasons={seasons} gsmOptions={gsmOptions} moqOptions={moqOptions} />
        <button onClick={() => setFilterSheetOpen(false)} className="w-full mt-6 py-4 rounded-2xl bg-graphite dark:bg-jade text-milk dark:text-night font-semibold text-sm">Показать {filteredProducts.length} моделей</button>
      </BottomSheet>
      <ProductModal product={selectedProduct} isOpen={!!selectedProduct} onClose={() => setSelectedProduct(null)} />
    </section>
  );
}
