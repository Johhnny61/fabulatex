/**
 * Карта файла:
 * - Hero — главный экран с Bento-сеткой и CTA-кнопками
 */

import { ArrowRight, Sparkles } from 'lucide-react';
import { env } from '../config/env';
import FactoryVideo from './FactoryVideo';

/** Главный hero-блок с разделённой Bento-компоновкой */
export default function Hero() {
  /** Плавная прокрутка к указанной секции */
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="pt-24 md:pt-32 pb-16 md:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          <div className="flex flex-col justify-center space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 self-start px-4 py-2 rounded-full glass text-sm font-medium text-sage dark:text-jade">
              <Sparkles className="w-4 h-4" />
              {env.city}, {env.country} · с 2015
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-medium text-graphite dark:text-offwhite leading-[1.1] text-balance">
              Fabula Tex.<br />
              <span className="italic text-sage dark:text-jade">We manufacture</span><br />
              the story of your brand.
            </h1>
            <p className="text-lg text-graphite/70 dark:text-offwhite/70 max-w-lg leading-relaxed">
              Премиальное производство одежды для селлеров Ozon, Wildberries и fashion-брендов.
              От лекал до отгрузки на склады СНГ — под ключ.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={() => scrollTo('#catalog')} className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-graphite dark:bg-jade text-milk dark:text-night font-semibold text-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
                Смотреть каталог
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button onClick={() => scrollTo('#custom')} className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl glass font-semibold text-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
                Индивидуальный пошив
              </button>
            </div>
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '0.15s' }}>
            <FactoryVideo />
          </div>
        </div>
      </div>
    </section>
  );
}
