/**
 * Карта файла:
 * - StatsTicker — бегущая строка с метриками фабрики
 * - AnimatedCounter — анимированный счётчик числа
 */

import { useEffect, useRef, useState } from 'react';
import { factoryStats } from '../data/mockData';

interface AnimatedCounterProps {
  value: number;
  suffix: string;
  prefix: string;
  inView: boolean;
}

/** Анимированный счётчик с плавным нарастанием значения */
function AnimatedCounter({ value, suffix, prefix, inView }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      setCount(Math.min(Math.round(increment * step), value));
      if (step >= steps) clearInterval(timer);
    }, duration / steps);
    return () => clearInterval(timer);
  }, [value, inView]);

  return <span className="tabular-nums">{prefix}{count.toLocaleString('ru-RU')}{suffix}</span>;
}

/** Интерактивный тикер с ключевыми метриками фабрики */
export default function StatsTicker() {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.3 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const doubled = [...factoryStats, ...factoryStats];

  return (
    <section ref={ref} className="py-8 border-y border-sage/10 dark:border-jade/10 overflow-hidden">
      <div className="relative">
        <div className="flex animate-ticker hover:[animation-play-state:paused]">
          {doubled.map((stat, i) => (
            <div key={i} className="flex-shrink-0 flex items-center gap-4 px-8 md:px-12">
              <span className="font-serif text-2xl md:text-3xl font-semibold text-graphite dark:text-offwhite">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} prefix={stat.prefix} inView={inView} />
              </span>
              <span className="text-sm text-graphite/50 dark:text-offwhite/50 uppercase tracking-wider whitespace-nowrap">{stat.label}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-rose/60 dark:bg-lavender/60" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
