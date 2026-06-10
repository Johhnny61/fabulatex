/**
 * Карта файла:
 * - FactoryVideo — кинематографичный блок имитации видео с фабрики
 */

import { Cpu, Scissors, Zap } from 'lucide-react';

/** Стилизованный контейнер «видео с фабрики» с анимацией */
export default function FactoryVideo() {
  return (
    <div className="relative w-full h-full min-h-[320px] md:min-h-[480px] rounded-3xl overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-br from-sage/30 via-lavender/20 to-rose/20 dark:from-jade/20 dark:via-indigo/15 dark:to-sage/10" />
      <div
        className="absolute inset-0 opacity-30 dark:opacity-20"
        style={{
          backgroundImage: 'linear-gradient(rgba(139,154,125,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(139,154,125,0.15) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-4/5 h-3/5 rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1586105251261-72a756497a11?w=800&h=600&fit=crop"
            alt="Автоматизированный раскрой ткани"
            className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-graphite/60 via-transparent to-transparent" />
          <div className="absolute left-0 right-0 h-px bg-jade/60 factory-scan-line shadow-[0_0_20px_rgba(90,154,143,0.6)]" />
        </div>
      </div>
      <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-medium">
        <span className="w-2 h-2 rounded-full bg-jade animate-pulse" />
        LIVE · Производство
      </div>
      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
        <div className="glass rounded-2xl px-4 py-3 space-y-1">
          <p className="text-xs text-graphite/60 dark:text-offwhite/60 uppercase tracking-wider">Смена #247</p>
          <p className="text-sm font-semibold">Раскрой · 2 400 ед/смена</p>
        </div>
        <div className="flex gap-2">
          {[{ icon: Scissors, label: 'Раскрой' }, { icon: Cpu, label: 'CNC' }, { icon: Zap, label: 'Конвейер' }].map(({ icon: Icon, label }) => (
            <div key={label} className="glass rounded-xl p-2.5 flex flex-col items-center gap-1 opacity-80 hover:opacity-100 transition-opacity">
              <Icon className="w-4 h-4 text-sage dark:text-jade" />
              <span className="text-[10px] font-medium">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
