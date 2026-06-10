/**
 * Карта файла:
 * - BottomSheet — мобильная нижняя панель (drawer)
 */

import { X } from 'lucide-react';
import { useEffect, type ReactNode } from 'react';

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

/** Мобильная нижняя панель с анимацией появления */
export default function BottomSheet({ isOpen, onClose, title, children }: BottomSheetProps) {
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] lg:hidden">
      <div className="absolute inset-0 bg-graphite/40 dark:bg-night/60 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute bottom-0 left-0 right-0 max-h-[85vh] glass rounded-t-3xl shadow-2xl animate-slide-up flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div className="w-12 h-1 rounded-full bg-sage/30 dark:bg-jade/30 absolute top-3 left-1/2 -translate-x-1/2" />
          <h3 className="font-serif text-lg font-medium mt-2">{title}</h3>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-sage/10 transition-colors mt-2" aria-label="Закрыть">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="overflow-y-auto flex-1 px-6 py-4 pb-8">{children}</div>
      </div>
    </div>
  );
}
