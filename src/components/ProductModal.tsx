/**
 * Карта файла:
 * - ProductModal — модальное окно деталей товара
 */

import { X, Send, Clock, Layers } from 'lucide-react';
import { useEffect, useState } from 'react';
import { sizeCharts } from '../data/mockData';
import type { OrderMatrix as OrderMatrixType, Product } from '../types';
import { buildWhatsAppOrderMessage } from '../utils/messaging';
import OrderMatrix from './OrderMatrix';
import BottomSheet from './BottomSheet';
import ContactRequestModal from './ContactRequestModal';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

/** Модальное окно с деталями товара и матрицей заказа */
export default function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  const [matrix, setMatrix] = useState<OrderMatrixType>({});
  const [showMatrixSheet, setShowMatrixSheet] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setMatrix({});
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen || !product) return null;

  const chart = sizeCharts[product.category] ?? sizeCharts.tshirts;
  const orderMessage = buildWhatsAppOrderMessage(product, matrix);

  const orderBlock = (
    <div className="space-y-6">
      <OrderMatrix product={product} matrix={matrix} onMatrixChange={setMatrix} />
      <button onClick={() => setContactOpen(true)} className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-graphite dark:bg-jade text-milk dark:text-night font-semibold text-sm hover:shadow-xl transition-all">
        <Send className="w-5 h-5" />
        Заказать партию
      </button>
    </div>
  );

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4">
        <div className="absolute inset-0 bg-graphite/50 dark:bg-night/70 backdrop-blur-sm" onClick={onClose} />
        <div className="relative w-full md:max-w-5xl max-h-[95vh] md:max-h-[90vh] glass rounded-t-3xl md:rounded-3xl shadow-2xl overflow-hidden animate-fade-in flex flex-col">
          <button onClick={onClose} className="absolute top-4 right-4 z-10 p-2 rounded-xl glass hover:shadow-md transition-all" aria-label="Закрыть">
            <X className="w-5 h-5" />
          </button>
          <div className="overflow-y-auto flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="relative aspect-square md:aspect-auto md:min-h-[400px]">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                {product.badge && <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold bg-rose/90 dark:bg-lavender/90 text-milk">{product.badge}</span>}
              </div>
              <div className="p-6 md:p-8 space-y-6">
                <div>
                  <h2 className="font-serif text-2xl md:text-3xl font-medium pr-8">{product.name}</h2>
                  <p className="text-graphite/60 dark:text-offwhite/60 mt-2 text-sm leading-relaxed">{product.description}</p>
                </div>
                <div className="flex flex-wrap gap-4">
                  <div className="glass rounded-2xl px-4 py-3">
                    <p className="text-xs text-graphite/50 dark:text-offwhite/50">Оптовая цена</p>
                    <p className="font-semibold text-xl">{product.wholesalePrice.toLocaleString('ru-RU')} {product.currency}<span className="text-sm font-normal">/шт</span></p>
                  </div>
                  <div className="glass rounded-2xl px-4 py-3">
                    <p className="text-xs text-graphite/50 dark:text-offwhite/50 flex items-center gap-1"><Layers className="w-3 h-3" /> Состав</p>
                    <p className="text-sm font-medium">{product.composition}</p>
                  </div>
                  <div className="glass rounded-2xl px-4 py-3">
                    <p className="text-xs text-graphite/50 dark:text-offwhite/50 flex items-center gap-1"><Clock className="w-3 h-3" /> Срок</p>
                    <p className="text-sm font-medium">{product.leadTime}</p>
                  </div>
                </div>
                <div>
                  <h4 className="font-serif text-lg font-medium mb-3">Размерная сетка</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-sage/10 dark:border-jade/10">
                          {chart.headers.map((h) => <th key={h} className="py-2 px-3 text-left font-medium text-graphite/50 dark:text-offwhite/50">{h}</th>)}
                        </tr>
                      </thead>
                      <tbody>
                        {chart.rows.filter((row) => product.sizes.includes(row[0])).map((row) => (
                          <tr key={row[0]} className="border-b border-sage/5 dark:border-jade/5">
                            {row.map((cell, i) => <td key={i} className={`py-2 px-3 ${i === 0 ? 'font-medium' : ''}`}>{cell}</td>)}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div className="hidden lg:block">{orderBlock}</div>
                <div className="lg:hidden">
                  <button onClick={() => setShowMatrixSheet(true)} className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-sage dark:bg-jade text-milk dark:text-night font-semibold text-sm">
                    <Send className="w-5 h-5" />
                    Сформировать заказ
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <BottomSheet isOpen={showMatrixSheet} onClose={() => setShowMatrixSheet(false)} title="Матрица заказа">{orderBlock}</BottomSheet>
      <ContactRequestModal isOpen={contactOpen} onClose={() => setContactOpen(false)} message={orderMessage} title="Оформить оптовый заказ" submitLabel="Отправить заказ" />
    </>
  );
}
