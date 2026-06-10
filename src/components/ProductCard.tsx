/**
 * Карта файла:
 * - ProductCard — карточка товара в каталоге
 */

import { colors as colorPalette } from '../data/mockData';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

/** Карточка товара с hover-эффектом и оптовой ценой */
export default function ProductCard({ product, onClick }: ProductCardProps) {
  /** Возвращает hex-цвет по id */
  const getColorHex = (id: string) => colorPalette.find((c) => c.id === id)?.hex ?? '#ccc';

  return (
    <button onClick={() => onClick(product)} className="group text-left w-full rounded-3xl overflow-hidden glass hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="relative aspect-[3/4] overflow-hidden">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0" />
        <img src={product.hoverImage} alt={`${product.name} — деталь ткани`} className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-105" />
        {product.badge && <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-rose/90 dark:bg-lavender/90 text-milk backdrop-blur-sm">{product.badge}</span>}
        <div className="absolute bottom-3 right-3 glass rounded-xl px-3 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="text-xs font-medium">Деталь шва →</span>
        </div>
      </div>
      <div className="p-5 space-y-3">
        <div>
          <h3 className="font-serif text-lg font-medium leading-tight">{product.name}</h3>
          <p className="text-xs text-graphite/50 dark:text-offwhite/50 mt-1">{product.gsm} г/м² · MOQ {product.moq} шт</p>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-graphite/50 dark:text-offwhite/50">Опт</p>
            <p className="font-semibold text-lg">{product.wholesalePrice.toLocaleString('ru-RU')} {product.currency}<span className="text-xs font-normal text-graphite/50">/шт</span></p>
          </div>
          <div className="flex -space-x-1">
            {product.colors.slice(0, 4).map((colorId) => (
              <span key={colorId} className="w-5 h-5 rounded-full border-2 border-milk dark:border-night" style={{ backgroundColor: getColorHex(colorId) }} />
            ))}
            {product.colors.length > 4 && <span className="w-5 h-5 rounded-full glass text-[9px] flex items-center justify-center font-bold">+{product.colors.length - 4}</span>}
          </div>
        </div>
      </div>
    </button>
  );
}
