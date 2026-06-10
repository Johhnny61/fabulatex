/**
 * Карта файла:
 * - OrderMatrix — матрица оптового заказа (цвет × размер)
 */

import { colors as colorPalette } from '../data/mockData';
import type { OrderMatrix as OrderMatrixType, Product } from '../types';

interface OrderMatrixProps {
  product: Product;
  matrix: OrderMatrixType;
  onMatrixChange: (matrix: OrderMatrixType) => void;
}

/** Матрица ввода количества по цветам и размерам */
export default function OrderMatrix({ product, matrix, onMatrixChange }: OrderMatrixProps) {
  /** Возвращает русское название цвета */
  const getColorLabel = (id: string) => colorPalette.find((c) => c.id === id)?.label ?? id;
  /** Возвращает hex цвета для индикатора */
  const getColorHex = (id: string) => colorPalette.find((c) => c.id === id)?.hex ?? '#ccc';

  /** Обновляет ячейку матрицы */
  const handleChange = (colorId: string, size: string, value: string) => {
    onMatrixChange({ ...matrix, [`${colorId}-${size}`]: value });
  };

  /** Считает общее количество в матрице */
  const totalQty = Object.values(matrix).reduce((sum, val) => sum + (parseInt(val, 10) || 0), 0);
  const estimatedTotal = totalQty * product.wholesalePrice;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="font-serif text-lg font-medium">Матрица заказа</h4>
        <span className="text-sm text-graphite/50 dark:text-offwhite/50">MOQ: {product.moq} шт</span>
      </div>
      <div className="overflow-x-auto -mx-2 px-2">
        <table className="w-full min-w-[480px] text-sm">
          <thead>
            <tr>
              <th className="text-left py-2 pr-4 font-medium text-graphite/50 dark:text-offwhite/50">Цвет</th>
              {product.sizes.map((size) => (
                <th key={size} className="py-2 px-1 font-medium text-center text-graphite/50 dark:text-offwhite/50 w-16">{size}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {product.colors.map((colorId) => (
              <tr key={colorId} className="border-t border-sage/10 dark:border-jade/10">
                <td className="py-3 pr-4">
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full flex-shrink-0 border border-white/20" style={{ backgroundColor: getColorHex(colorId) }} />
                    <span className="text-xs font-medium whitespace-nowrap">{getColorLabel(colorId)}</span>
                  </div>
                </td>
                {product.sizes.map((size) => {
                  const key = `${colorId}-${size}`;
                  return (
                    <td key={size} className="py-2 px-1">
                      <input type="number" min="0" placeholder="0" value={matrix[key] || ''} onChange={(e) => handleChange(colorId, size, e.target.value)} className="w-full h-10 text-center rounded-xl glass border-0 text-sm font-medium focus:ring-2 focus:ring-sage/40 dark:focus:ring-jade/40 outline-none transition-shadow" />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl glass">
        <div>
          <p className="text-sm text-graphite/50 dark:text-offwhite/50">Итого</p>
          <p className="font-semibold text-lg">
            {totalQty} шт
            {totalQty > 0 && <span className="text-sm font-normal text-graphite/50 dark:text-offwhite/50 ml-2">≈ {estimatedTotal.toLocaleString('ru-RU')} {product.currency}</span>}
          </p>
        </div>
        {totalQty > 0 && totalQty < product.moq && <p className="text-xs text-rose dark:text-lavender font-medium">Минимум {product.moq} шт</p>}
      </div>
    </div>
  );
}
